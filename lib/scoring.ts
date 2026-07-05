import type {
  DnsCheckResult,
  HttpCheckResult,
  SeoCheckResult,
  SecurityHeadersResult,
  SslCheckResult
} from "@/types/scan";

function ratio(points: number, max: number): number {
  if (max <= 0) return 0;
  return Math.min(1, Math.max(0, points / max));
}

export function calculateScore(input: {
  dns: DnsCheckResult;
  ssl: SslCheckResult;
  http: HttpCheckResult;
  seo: SeoCheckResult;
  securityHeaders: SecurityHeadersResult;
}): number {
  let score = 0;

  if (input.ssl.httpsReachable) score += 12;
  if (input.ssl.isValidCertificate) score += 10;
  if (input.http.redirectedToHttps) score += 8;

  const dnsCount = [
    input.dns.records.a.length > 0,
    input.dns.records.aaaa.length > 0,
    input.dns.records.cname.length > 0,
    input.dns.records.mx.length > 0,
    input.dns.records.txt.length > 0,
    input.dns.records.ns.length > 0
  ].filter(Boolean).length;
  score += Math.round(ratio(dnsCount, 6) * 20);

  const seoSignals = [
    input.seo.pageTitle !== "Missing",
    input.seo.metaDescription !== "Missing",
    input.seo.h1Count > 0,
    input.seo.canonicalUrl !== "Missing",
    input.seo.robotsTxtExists,
    input.seo.sitemapXmlExists,
    input.seo.faviconExists
  ].filter(Boolean).length;
  score += Math.round(ratio(seoSignals, 7) * 25);

  const securityFound = input.securityHeaders.checks.filter((h) => h.status === "passed").length;
  score += Math.round(ratio(securityFound, input.securityHeaders.checks.length) * 20);

  if (input.http.statusCode && input.http.statusCode < 400) score += 5;

  return Math.max(0, Math.min(100, score));
}
