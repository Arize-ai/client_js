export interface ClientCertificatePaths {
  clientCert: string;
  clientKey: string;
}

export type ClientCertificateFetch = (input: Request) => Promise<Response>;
