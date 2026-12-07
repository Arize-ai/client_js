import {
  copyFileSync,
  chmodSync,
  mkdtempSync,
  readFileSync,
  rmSync,
} from "node:fs";
import { createServer, type Server } from "node:https";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { TLSSocket } from "node:tls";
import {
  afterAll,
  afterEach,
  beforeAll,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import { createClient } from "../../client";
import { createClientCertificateFetch } from "../clientCertificateFetch";
import { createClientCertificateFetch as createBrowserFetch } from "../clientCertificateFetch.browser";

const fixture = (name: string) => join(__dirname, "fixtures", name);

describe("client certificates", () => {
  let server: Server;
  let baseUrl: string;
  let dir: string;
  let certPath: string;
  let keyPath: string;
  let previousRejectUnauthorized: string | undefined;
  let releaseStream: () => void = () => undefined;

  const privateCopy = (name: string, mode = 0o600) => {
    const path = join(dir, name);
    copyFileSync(fixture(name), path);
    chmodSync(path, mode);
    return path;
  };

  beforeAll(async () => {
    dir = mkdtempSync(join(tmpdir(), "ax-client-mtls-"));
    certPath = fixture("test-only-client.crt");
    keyPath = privateCopy("test-only-client.key");

    previousRejectUnauthorized = process.env.NODE_TLS_REJECT_UNAUTHORIZED;
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

    server = createServer(
      {
        cert: readFileSync(fixture("test-only-server.crt")),
        key: readFileSync(fixture("test-only-server.key")),
        ca: readFileSync(fixture("test-only-ca.crt")),
        requestCert: true,
        rejectUnauthorized: true,
      },
      (req, res) => {
        if (req.url === "/echo") {
          const chunks: Buffer[] = [];
          req.on("data", (chunk: Buffer) => chunks.push(chunk));
          req.on("end", () => {
            res.writeHead(200, { "content-type": "application/json" });
            res.end(
              JSON.stringify({
                method: req.method,
                contentLength: req.headers["content-length"] ?? null,
                transferEncoding: req.headers["transfer-encoding"] ?? null,
                body: Buffer.concat(chunks).toString("utf8"),
              }),
            );
          });
          return;
        }
        if (req.url === "/stream") {
          res.writeHead(200, { "content-type": "text/plain" });
          res.write("first");
          releaseStream = () => res.end("second");
          return;
        }
        if (req.url === "/no-content") {
          res.writeHead(204);
          res.end();
          return;
        }
        const peer = (req.socket as TLSSocket).getPeerCertificate();
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ clientCN: peer.subject?.CN ?? null }));
      },
    );
    await new Promise<void>((resolve) =>
      server.listen(0, "127.0.0.1", resolve),
    );
    baseUrl = `https://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  afterAll(async () => {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    if (previousRejectUnauthorized === undefined) {
      delete process.env.NODE_TLS_REJECT_UNAUTHORIZED;
    } else {
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = previousRejectUnauthorized;
    }
    rmSync(dir, { recursive: true, force: true });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  const listOrganizations = (client: ReturnType<typeof createClient>) =>
    client.GET("/v2/organizations", { params: { query: {} } });

  it("presents the client certificate to a server that requires one", async () => {
    const client = createClient({
      apiKey: "test-key",
      baseUrl,
      clientCert: certPath,
      clientKey: keyPath,
    });
    const { data, response } = await listOrganizations(client);
    expect(response.status).toBe(200);
    expect(data).toEqual({ clientCN: "test-only-client" });
  });

  it("reads ARIZE_CLIENT_CERT and ARIZE_CLIENT_KEY", async () => {
    vi.stubEnv("ARIZE_CLIENT_CERT", certPath);
    vi.stubEnv("ARIZE_CLIENT_KEY", keyPath);
    const client = createClient({ apiKey: "test-key", baseUrl });
    const { response } = await listOrganizations(client);
    expect(response.status).toBe(200);
  });

  it("fails the TLS handshake without a client certificate", async () => {
    vi.stubEnv("ARIZE_CLIENT_CERT", "");
    vi.stubEnv("ARIZE_CLIENT_KEY", "");
    const client = createClient({ apiKey: "test-key", baseUrl });
    await expect(listOrganizations(client)).rejects.toThrow();
  });

  it("returns a global Response with the server's status, headers and body", async () => {
    const certFetch = createClientCertificateFetch({
      clientCert: certPath,
      clientKey: keyPath,
    });
    const response = await certFetch(
      new Request(`${baseUrl}/v2/organizations`),
    );
    expect(response).toBeInstanceOf(Response);
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("application/json");
    await expect(response.json()).resolves.toEqual({
      clientCN: "test-only-client",
    });
  });

  it("returns a bodiless Response for a 204", async () => {
    const certFetch = createClientCertificateFetch({
      clientCert: certPath,
      clientKey: keyPath,
    });
    const response = await certFetch(new Request(`${baseUrl}/no-content`));
    expect(response).toBeInstanceOf(Response);
    expect(response.status).toBe(204);
    expect(response.body).toBeNull();
  });

  it("sends a buffered request body with an exact Content-Length", async () => {
    const certFetch = createClientCertificateFetch({
      clientCert: certPath,
      clientKey: keyPath,
    });
    const response = await certFetch(
      new Request(`${baseUrl}/echo`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: "dataset" }),
      }),
    );
    await expect(response.json()).resolves.toEqual({
      method: "POST",
      contentLength: "18",
      transferEncoding: null,
      body: '{"name":"dataset"}',
    });
  });

  it("streams the response body instead of buffering it", async () => {
    const certFetch = createClientCertificateFetch({
      clientCert: certPath,
      clientKey: keyPath,
    });
    const response = await certFetch(new Request(`${baseUrl}/stream`));
    const reader = response.body!.getReader();
    const first = await reader.read();
    expect(new TextDecoder().decode(first.value)).toBe("first");
    releaseStream();
    let rest = "";
    for (
      let chunk = await reader.read();
      !chunk.done;
      chunk = await reader.read()
    ) {
      rest += new TextDecoder().decode(chunk.value);
    }
    expect(rest).toBe("second");
  });

  it("rejects an http:// base URL when a client certificate is set", () => {
    expect(() =>
      createClient({
        apiKey: "test-key",
        baseUrl: "http://localhost:8080",
        clientCert: certPath,
        clientKey: keyPath,
      }),
    ).toThrow("need an https:// URL; got http://localhost:8080");
  });

  it("refuses to send an http:// request without the certificate", async () => {
    const globalFetch = vi.spyOn(globalThis, "fetch");
    const certFetch = createClientCertificateFetch({
      clientCert: certPath,
      clientKey: keyPath,
    });
    await expect(
      certFetch(new Request("http://localhost:8080/v2/organizations")),
    ).rejects.toThrow("need an https:// URL");
    expect(globalFetch).not.toHaveBeenCalled();
  });

  it("warns when the key file is accessible by group or others", () => {
    const sharedKey = privateCopy("test-only-client.key", 0o644);
    const emitWarning = vi
      .spyOn(process, "emitWarning")
      .mockImplementation(() => undefined);
    createClient({
      apiKey: "test-key",
      clientCert: certPath,
      clientKey: sharedKey,
    });
    if (process.platform === "win32") {
      expect(emitWarning).not.toHaveBeenCalled();
    } else {
      expect(emitWarning).toHaveBeenCalledWith(
        expect.stringContaining("accessible by group or others"),
        expect.objectContaining({ code: "ARIZE_CLIENT_KEY_PERMISSIONS" }),
      );
    }
  });

  it.each([
    {
      name: "missing certificate file",
      cert: () => join(dir, "missing.crt"),
      key: () => keyPath,
      message: 'missing.crt" (ENOENT)',
    },
    {
      name: "missing key file",
      cert: () => certPath,
      key: () => join(dir, "missing.key"),
      message: "clientKey: cannot read",
    },
    {
      name: "encrypted key",
      cert: () => certPath,
      key: () => privateCopy("test-only-client-encrypted.key"),
      message: "encrypted private key",
    },
    {
      name: "key that does not match the certificate",
      cert: () => certPath,
      key: () => privateCopy("test-only-server.key"),
      message: "does not match",
    },
    {
      name: "certificate file without PEM data",
      cert: () => fixture("generate.sh"),
      key: () => keyPath,
      message: "clientCert: no PEM data",
    },
  ])(
    "rejects a $name without echoing PEM content",
    ({ cert, key, message }) => {
      let error: unknown;
      try {
        createClient({
          apiKey: "test-key",
          clientCert: cert(),
          clientKey: key(),
        });
      } catch (caught) {
        error = caught;
      }
      expect(error).toBeInstanceOf(Error);
      expect((error as Error).message).toContain(message);
      expect((error as Error).message).not.toContain("-----BEGIN");
    },
  );

  it("is unavailable in the browser build", () => {
    expect(() =>
      createBrowserFetch({ clientCert: certPath, clientKey: keyPath }),
    ).toThrow("supported only in Node.js");
  });
});
