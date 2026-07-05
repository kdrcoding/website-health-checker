import tls from "node:tls";
import type { CheckItem, SslCheckResult } from "@/types/scan";

function toIso(value?: string): string {
  if (!value) return "Unavailable";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toISOString();
}

function normalizeIssuerValue(value: string | string[] | undefined): string {
  if (!value) return "Unavailable";
  return Array.isArray(value) ? value.join(", ") : value;
}

export async function runSslChecks(hostname: string): Promise<SslCheckResult> {
  return await new Promise((resolve) => {
    const socket = tls.connect(
      {
        host: hostname,
        port: 443,
        servername: hostname,
        rejectUnauthorized: false,
        timeout: 8000
      },
      () => {
        const cert = socket.getPeerCertificate();
        const authorized = socket.authorized || !!cert?.subject;

        const validFrom = cert?.valid_from ? toIso(cert.valid_from) : "Unavailable";
        const validTo = cert?.valid_to ? toIso(cert.valid_to) : "Unavailable";
        const issuer = normalizeIssuerValue(cert?.issuer?.O) !== "Unavailable"
          ? normalizeIssuerValue(cert?.issuer?.O)
          : normalizeIssuerValue(cert?.issuer?.CN);

        let daysUntilExpiration: number | null = null;
        if (cert?.valid_to) {
          const expiresAt = new Date(cert.valid_to).getTime();
          if (!Number.isNaN(expiresAt)) {
            daysUntilExpiration = Math.floor((expiresAt - Date.now()) / (1000 * 60 * 60 * 24));
          }
        }

        const checks: CheckItem[] = [
          {
            label: "HTTPS Reachable",
            value: "Yes",
            status: "passed"
          },
          {
            label: "Certificate Validity",
            value: authorized ? "Certificate detected" : "Unable to verify certificate",
            status: authorized ? "passed" : "warning"
          },
          {
            label: "Certificate Issuer",
            value: issuer,
            status: issuer !== "Unavailable" ? "info" : "warning"
          },
          {
            label: "Certificate Expiration",
            value:
              daysUntilExpiration === null
                ? "Unavailable"
                : `${daysUntilExpiration} day(s) remaining`,
            status:
              daysUntilExpiration === null
                ? "warning"
                : daysUntilExpiration > 30
                ? "passed"
                : daysUntilExpiration >= 0
                ? "warning"
                : "failed"
          }
        ];

        socket.end();
        resolve({
          httpsReachable: true,
          isValidCertificate: authorized,
          issuer,
          validFrom,
          validTo,
          daysUntilExpiration,
          checks
        });
      }
    );

    socket.on("error", () => {
      resolve({
        httpsReachable: false,
        isValidCertificate: false,
        issuer: "Unavailable",
        validFrom: "Unavailable",
        validTo: "Unavailable",
        daysUntilExpiration: null,
        checks: [
          { label: "HTTPS Reachable", value: "No", status: "failed" },
          { label: "Certificate", value: "Unable to retrieve certificate details", status: "failed" }
        ]
      });
    });

    socket.on("timeout", () => {
      socket.destroy();
      resolve({
        httpsReachable: false,
        isValidCertificate: false,
        issuer: "Unavailable",
        validFrom: "Unavailable",
        validTo: "Unavailable",
        daysUntilExpiration: null,
        checks: [
          { label: "HTTPS Reachable", value: "Connection timed out", status: "failed" },
          { label: "Certificate", value: "Not available", status: "failed" }
        ]
      });
    });
  });
}
