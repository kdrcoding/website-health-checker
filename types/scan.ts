export type CheckStatus = "passed" | "warning" | "failed" | "info";

export interface CheckItem {
  label: string;
  value: string;
  status: CheckStatus;
}

export interface DnsCheckResult {
  domain: string;
  records: {
    a: string[];
    aaaa: string[];
    cname: string[];
    mx: string[];
    txt: string[];
    ns: string[];
  };
  checks: CheckItem[];
}

export interface SslCheckResult {
  httpsReachable: boolean;
  isValidCertificate: boolean;
  issuer: string;
  validFrom: string;
  validTo: string;
  daysUntilExpiration: number | null;
  checks: CheckItem[];
}

export interface HttpCheckResult {
  statusCode: number | null;
  finalUrl: string;
  redirectedToHttps: boolean;
  wwwBehavior: string;
  responseTimeMs: number | null;
  serverHeader: string;
  checks: CheckItem[];
}

export interface SeoCheckResult {
  pageTitle: string;
  metaDescription: string;
  h1Count: number;
  canonicalUrl: string;
  robotsTxtExists: boolean;
  sitemapXmlExists: boolean;
  faviconExists: boolean;
  checks: CheckItem[];
}

export interface SecurityHeadersResult {
  headers: Record<string, string>;
  checks: CheckItem[];
}

export interface ScanResult {
  id: string;
  input: string;
  normalizedUrl: string;
  hostname: string;
  score: number;
  dns: DnsCheckResult;
  ssl: SslCheckResult;
  http: HttpCheckResult;
  seo: SeoCheckResult;
  securityHeaders: SecurityHeadersResult;
  scannedAt: string;
}

export interface ScanErrorResponse {
  error: string;
}
