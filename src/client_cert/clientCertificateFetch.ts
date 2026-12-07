import { X509Certificate, createPrivateKey } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { Agent, request as httpsRequest } from "node:https";
import { Readable } from "node:stream";

import type { ClientCertificateFetch, ClientCertificatePaths } from "./types";
import { assertHttpsForClientCertificate } from "./validate";

const PEM_MARKER = "-----BEGIN";

// The Fetch spec forbids a body on these statuses, so `new Response` throws
// if given one.
const NULL_BODY_STATUSES = new Set([204, 205, 304]);

const assertNodeRuntime = () => {
  const isNode =
    typeof process === "object" &&
    typeof process.versions?.node === "string" &&
    !("bun" in process.versions) &&
    !("Deno" in globalThis);
  if (!isNode) {
    throw new Error(
      "clientCert and clientKey are supported only in Node.js. This runtime would not present the certificate.",
    );
  }
};

const errorCode = (error: unknown): string =>
  typeof error === "object" &&
  error !== null &&
  "code" in error &&
  typeof error.code === "string"
    ? error.code
    : "unknown error";

const readPemFile = (option: string, path: string): string => {
  let contents: string;
  try {
    contents = readFileSync(path, "utf8");
  } catch (error) {
    throw new Error(`${option}: cannot read "${path}" (${errorCode(error)}).`);
  }
  if (!contents.includes(PEM_MARKER)) {
    throw new Error(`${option}: no PEM data found in "${path}".`);
  }
  return contents;
};

const isEncryptedKey = (keyPem: string) =>
  keyPem.includes("-----BEGIN ENCRYPTED PRIVATE KEY-----") ||
  /Proc-Type:\s*4,ENCRYPTED/.test(keyPem);

const warnIfKeyFileShared = (keyPath: string) => {
  if (process.platform === "win32") {
    return;
  }
  let mode: number;
  try {
    mode = statSync(keyPath).mode & 0o777;
  } catch {
    return;
  }
  if ((mode & 0o077) !== 0) {
    process.emitWarning(
      `clientKey file "${keyPath}" is accessible by group or others (mode ${mode.toString(8).padStart(4, "0")}); restrict it with chmod 600.`,
      { code: "ARIZE_CLIENT_KEY_PERMISSIONS" },
    );
  }
};

const loadClientCertificate = ({
  clientCert,
  clientKey,
}: ClientCertificatePaths) => {
  const cert = readPemFile("clientCert", clientCert);
  const key = readPemFile("clientKey", clientKey);
  if (isEncryptedKey(key)) {
    throw new Error(
      `clientKey: "${clientKey}" is an encrypted private key; only unencrypted keys are supported.`,
    );
  }
  warnIfKeyFileShared(clientKey);

  let certificate: X509Certificate;
  try {
    certificate = new X509Certificate(cert);
  } catch {
    throw new Error(
      `clientCert: cannot parse the certificate in "${clientCert}".`,
    );
  }
  let matches: boolean;
  try {
    matches = certificate.checkPrivateKey(createPrivateKey(key));
  } catch {
    throw new Error(
      `clientKey: cannot parse the private key in "${clientKey}".`,
    );
  }
  if (!matches) {
    throw new Error(
      `clientKey: the private key in "${clientKey}" does not match the certificate in "${clientCert}".`,
    );
  }
  return { cert, key };
};

/**
 * Builds a fetch function that presents the client certificate on every TLS
 * connection. Node.js only.
 */
export function createClientCertificateFetch(
  paths: ClientCertificatePaths,
): ClientCertificateFetch {
  assertNodeRuntime();
  const agent = new Agent({ ...loadClientCertificate(paths), keepAlive: true });
  return async (request: Request) => {
    assertHttpsForClientCertificate(request.url);
    const url = new URL(request.url);
    // openapi-fetch has already serialized the body; buffering it keeps an
    // exact Content-Length instead of chunked transfer through the ingress.
    const body =
      request.body === null
        ? undefined
        : Buffer.from(await request.arrayBuffer());
    const headers = Object.fromEntries(request.headers.entries());
    if (body !== undefined) {
      headers["content-length"] = String(body.byteLength);
    }
    return new Promise<Response>((resolve, reject) => {
      const outgoing = httpsRequest(
        url,
        { method: request.method, headers, agent, signal: request.signal },
        (incoming) => {
          const status = incoming.statusCode ?? 0;
          const responseHeaders = new Headers();
          const raw = incoming.rawHeaders;
          for (let i = 0; i + 1 < raw.length; i += 2) {
            responseHeaders.append(raw[i] ?? "", raw[i + 1] ?? "");
          }
          let responseBody: ReadableStream | null = null;
          if (NULL_BODY_STATUSES.has(status)) {
            incoming.resume();
          } else {
            // node:stream/web and the DOM lib type ReadableStream differently;
            // at runtime they are the same class.
            responseBody = Readable.toWeb(incoming) as ReadableStream;
          }
          resolve(
            new Response(responseBody, {
              status,
              statusText: incoming.statusMessage,
              headers: responseHeaders,
            }),
          );
        },
      );
      outgoing.on("error", reject);
      outgoing.end(body);
    });
  };
}
