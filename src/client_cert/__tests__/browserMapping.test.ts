import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import * as nodeModule from "../clientCertificateFetch";
import * as browserModule from "../clientCertificateFetch.browser";

const packageRoot = join(__dirname, "..", "..", "..");

const packageJson: unknown = JSON.parse(
  readFileSync(join(packageRoot, "package.json"), "utf8"),
);

const browserField = (): Record<string, string> => {
  if (
    typeof packageJson !== "object" ||
    packageJson === null ||
    !("browser" in packageJson) ||
    typeof packageJson.browser !== "object" ||
    packageJson.browser === null
  ) {
    throw new Error("package.json has no browser field");
  }
  return Object.fromEntries(
    Object.entries(packageJson.browser).map(([from, to]) => [from, String(to)]),
  );
};

// tsconfig.json emits src/** to dist/src/** and tsconfig.esm.json emits it to
// dist/esm/**, so a built path maps back to exactly one source file.
const sourceFor = (builtPath: string): string => {
  const match = /^\.\/dist\/(?:src|esm)\/(.+)\.js$/.exec(builtPath);
  if (match === null) {
    throw new Error(`unexpected browser mapping path: ${builtPath}`);
  }
  return join(packageRoot, "src", `${match[1]}.ts`);
};

describe("package.json browser mapping", () => {
  const mapping = browserField();

  it("swaps the Node loader for the stub in both the CJS and ESM builds", () => {
    expect(mapping).toEqual({
      "./dist/src/client_cert/clientCertificateFetch.js":
        "./dist/src/client_cert/clientCertificateFetch.browser.js",
      "./dist/esm/client_cert/clientCertificateFetch.js":
        "./dist/esm/client_cert/clientCertificateFetch.browser.js",
    });
  });

  it.each(Object.entries(browserField()))(
    "maps %s to a stub whose source file exists",
    (from, to) => {
      expect(existsSync(sourceFor(from))).toBe(true);
      expect(existsSync(sourceFor(to))).toBe(true);
    },
  );

  it("gives the stub the same exports as the Node loader", () => {
    expect(Object.keys(browserModule).sort()).toEqual(
      Object.keys(nodeModule).sort(),
    );
  });
});
