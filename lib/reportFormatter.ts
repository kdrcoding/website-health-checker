import type { CheckItem, ScanResult } from "@/types/scan";

function statusSummary(result: ScanResult): Record<"passed" | "warning" | "failed" | "info", number> {
  const allChecks = [
    ...result.dns.checks,
    ...result.ssl.checks,
    ...result.http.checks,
    ...result.seo.checks,
    ...result.securityHeaders.checks
  ];

  return allChecks.reduce(
    (acc, check) => {
      acc[check.status] += 1;
      return acc;
    },
    { passed: 0, warning: 0, failed: 0, info: 0 }
  );
}

function formatSection(title: string, checks: CheckItem[]): string {
  const lines = checks.map((check) => `- **${check.label}**: ${check.value} _(${check.status})_`);
  return `## ${title}\n${lines.join("\n")}`;
}

export function formatMarkdownReport(result: ScanResult): string {
  const summary = statusSummary(result);

  return [
    `# Website Health Report`,
    ``,
    `- **Scanned Domain**: ${result.hostname}`,
    `- **Scan Date/Time**: ${new Date(result.scannedAt).toLocaleString()}`,
    `- **Overall Score**: ${result.score}/100`,
    ``,
    `## Status Summary`,
    `- Passed: ${summary.passed}`,
    `- Warning: ${summary.warning}`,
    `- Failed: ${summary.failed}`,
    `- Info: ${summary.info}`,
    ``,
    formatSection("DNS Results", result.dns.checks),
    ``,
    formatSection("SSL Results", result.ssl.checks),
    ``,
    formatSection("HTTP Results", result.http.checks),
    ``,
    formatSection("SEO Results", result.seo.checks),
    ``,
    formatSection("Security Header Results", result.securityHeaders.checks)
  ].join("\n");
}

export function formatQuickSummary(result: ScanResult): string {
  const cspCheck = result.securityHeaders.checks.find((check) => check.label === "Content-Security-Policy");
  const sitemapStatus = result.seo.sitemapXmlExists ? "sitemap found" : "sitemap missing";
  const sslStatus = result.ssl.isValidCertificate ? "SSL is valid" : "SSL needs attention";
  const httpsRedirect = result.http.redirectedToHttps
    ? "HTTPS redirect is working"
    : "HTTPS redirect is not detected";
  const cspStatus = cspCheck?.status === "passed" ? "Content-Security-Policy is present" : "Content-Security-Policy header is missing";

  return `Website scan for ${result.hostname} completed. Health score: ${result.score}/100. ${sslStatus}, ${httpsRedirect}, ${sitemapStatus}, and ${cspStatus}.`;
}
