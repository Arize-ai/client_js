#!/usr/bin/env bash
# Regenerates the throwaway PKI used only by the client certificate tests.
set -euo pipefail
cd "$(dirname "$0")"
days=36500
ext=$(mktemp)
trap 'rm -f "$ext" ./*.csr ./*.srl' EXIT

openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:P-256 -nodes -days "$days" \
  -subj "/CN=test-only-ca" -keyout test-only-ca.key -out test-only-ca.crt

openssl req -newkey ec -pkeyopt ec_paramgen_curve:P-256 -nodes \
  -subj "/CN=localhost" -keyout test-only-server.key -out server.csr
printf 'subjectAltName=DNS:localhost,IP:127.0.0.1\nextendedKeyUsage=serverAuth\n' > "$ext"
openssl x509 -req -in server.csr -CA test-only-ca.crt -CAkey test-only-ca.key -CAcreateserial \
  -days "$days" -extfile "$ext" -out test-only-server.crt

openssl req -newkey ec -pkeyopt ec_paramgen_curve:P-256 -nodes \
  -subj "/CN=test-only-client" -keyout test-only-client.key -out client.csr
printf 'extendedKeyUsage=clientAuth\n' > "$ext"
openssl x509 -req -in client.csr -CA test-only-ca.crt -CAkey test-only-ca.key -CAcreateserial \
  -days "$days" -extfile "$ext" -out test-only-client.crt

openssl pkcs8 -topk8 -in test-only-client.key -passout pass:test-only -v2 aes-256-cbc \
  -out test-only-client-encrypted.key

rm -f test-only-ca.key
