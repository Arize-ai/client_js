import type { ClientCertificatePaths } from "./types";

const PEM_MARKER = "-----BEGIN";

/**
 * Checks the client certificate options and returns the pair when both are set.
 * Returns undefined when neither is set. Error messages never include the
 * option values, which could hold key material if a caller passes PEM content.
 */
export function resolveClientCertificatePaths(
  clientCert: string | undefined,
  clientKey: string | undefined,
): ClientCertificatePaths | undefined {
  const cert = clientCert?.trim() || undefined;
  const key = clientKey?.trim() || undefined;
  if (cert === undefined && key === undefined) {
    return undefined;
  }
  if (cert === undefined || key === undefined) {
    throw new Error(
      "clientCert and clientKey must be set together; set both options (or ARIZE_CLIENT_CERT and ARIZE_CLIENT_KEY), or neither.",
    );
  }
  if (cert.includes(PEM_MARKER)) {
    throw new Error(
      "clientCert must be a path to a PEM file, not the PEM content itself.",
    );
  }
  if (key.includes(PEM_MARKER)) {
    throw new Error(
      "clientKey must be a path to a PEM file, not the PEM content itself.",
    );
  }
  return { clientCert: cert, clientKey: key };
}

/**
 * Throws unless the URL uses https. Over plain http the certificate would
 * never be presented, so a client configured for mTLS fails instead.
 */
export function assertHttpsForClientCertificate(url: string): void {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return;
  }
  if (parsed.protocol !== "https:") {
    throw new Error(
      `clientCert and clientKey need an https:// URL; got ${parsed.protocol}//${parsed.host}.`,
    );
  }
}
