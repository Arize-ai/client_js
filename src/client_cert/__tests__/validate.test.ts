import { describe, expect, it } from "vitest";

import { resolveClientCertificatePaths } from "../validate";

const PEM_VALUE =
  "-----BEGIN PRIVATE KEY-----\nMIIEsecret\n-----END PRIVATE KEY-----";

describe("resolveClientCertificatePaths", () => {
  it.each([
    { name: "neither set", cert: undefined, key: undefined },
    { name: "both empty strings", cert: "", key: "  " },
  ])("returns undefined when $name", ({ cert, key }) => {
    expect(resolveClientCertificatePaths(cert, key)).toBeUndefined();
  });

  it("returns trimmed paths when both are set", () => {
    expect(
      resolveClientCertificatePaths(" /certs/client.crt ", "/certs/client.key"),
    ).toEqual({
      clientCert: "/certs/client.crt",
      clientKey: "/certs/client.key",
    });
  });

  it.each([
    { name: "cert without key", cert: "/certs/client.crt", key: undefined },
    { name: "key without cert", cert: undefined, key: "/certs/client.key" },
  ])("rejects $name", ({ cert, key }) => {
    expect(() => resolveClientCertificatePaths(cert, key)).toThrow(
      "clientCert and clientKey must be set together",
    );
  });

  it.each([
    {
      name: "PEM content as clientCert",
      cert: PEM_VALUE,
      key: "/certs/client.key",
      message: "clientCert must be a path",
    },
    {
      name: "PEM content as clientKey",
      cert: "/certs/client.crt",
      key: PEM_VALUE,
      message: "clientKey must be a path",
    },
  ])("rejects $name without echoing it", ({ cert, key, message }) => {
    let error: unknown;
    try {
      resolveClientCertificatePaths(cert, key);
    } catch (caught) {
      error = caught;
    }
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toContain(message);
    expect((error as Error).message).not.toContain("-----BEGIN");
  });
});
