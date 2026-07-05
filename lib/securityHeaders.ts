import type { CheckItem, SecurityHeadersResult } from "@/types/scan";

const requiredHeaders = [
  "strict-transport-security",
  "content-security-policy",
  "x-frame-options",
  "x-content-type-options",
  "referrer-policy",
  "permissions-policy"
] as const;

function toLabel(headerName: string): string {
  return headerName
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("-");
}

export async function runSecurityHeaderChecks(finalUrl: string): Promise<SecurityHeadersResult> {
  const headersFound: Record<string, string> = {};

  try {
    const response = await fetch(finalUrl, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": "WebsiteHealthChecker/1.0 (+Next.js API)" }
    });

    for (const header of requiredHeaders) {
      headersFound[header] = response.headers.get(header) ?? "";
    }
  } catch {
    for (const header of requiredHeaders) {
      headersFound[header] = "";
    }
  }

  const checks: CheckItem[] = requiredHeaders.map((header) => {
    const value = headersFound[header];
    return {
      label: toLabel(header),
      value: value || "Missing",
      status: value ? "passed" : "warning"
    };
  });

  return {
    headers: headersFound,
    checks
  };
}
