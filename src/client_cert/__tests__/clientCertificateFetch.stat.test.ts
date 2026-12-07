import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

import { createClientCertificateFetch } from "../clientCertificateFetch";

vi.mock("node:fs", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:fs")>();
  return {
    ...actual,
    statSync: () => {
      throw Object.assign(new Error("EACCES"), { code: "EACCES" });
    },
  };
});

const fixture = (name: string) => join(__dirname, "fixtures", name);

describe("key file permission check", () => {
  it("skips the warning instead of failing when stat throws", () => {
    const emitWarning = vi
      .spyOn(process, "emitWarning")
      .mockImplementation(() => undefined);
    expect(() =>
      createClientCertificateFetch({
        clientCert: fixture("test-only-client.crt"),
        clientKey: fixture("test-only-client.key"),
      }),
    ).not.toThrow();
    expect(emitWarning).not.toHaveBeenCalled();
  });
});
