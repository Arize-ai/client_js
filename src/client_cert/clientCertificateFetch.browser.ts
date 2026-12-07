import type { ClientCertificateFetch, ClientCertificatePaths } from "./types";

export function createClientCertificateFetch(
  _paths: ClientCertificatePaths,
): ClientCertificateFetch {
  throw new Error(
    "clientCert and clientKey are supported only in Node.js. Browsers manage client certificates themselves.",
  );
}
