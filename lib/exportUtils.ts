import type { ScanResult } from "@/types/scan";

export interface CsvRow {
  Category: string;
  Check: string;
  Status: string;
  Value: string;
  Details: string;
}

export function safeFilename(domain: string): string {
  const sanitized = domain.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return sanitized || "scan";
}

export function scanResultToCsvRows(result: ScanResult): CsvRow[] {
  const sections = [
    { category: "DNS", checks: result.dns.checks },
    { category: "SSL", checks: result.ssl.checks },
    { category: "HTTP", checks: result.http.checks },
    { category: "SEO", checks: result.seo.checks },
    { category: "Security Headers", checks: result.securityHeaders.checks }
  ];

  return sections.flatMap((section) =>
    section.checks.map((check) => ({
      Category: section.category,
      Check: check.label,
      Status: check.status,
      Value: check.value,
      Details: ""
    }))
  );
}

function csvEscape(value: string): string {
  const normalized = value.replace(/"/g, '""');
  return /[",\n]/.test(normalized) ? `"${normalized}"` : normalized;
}

function triggerDownload(content: BlobPart, filename: string, mimeType: string): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    throw new Error("Download is only available in the browser.");
  }

  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function downloadJson(data: unknown, filename: string): void {
  const json = JSON.stringify(data, null, 2);
  triggerDownload(json, filename, "application/json;charset=utf-8");
}

export function downloadCsv(rows: CsvRow[], filename: string): void {
  const headers: Array<keyof CsvRow> = ["Category", "Check", "Status", "Value", "Details"];
  const csvContent = [
    headers.join(","),
    ...rows.map((row) => headers.map((header) => csvEscape(String(row[header]))).join(","))
  ].join("\n");

  triggerDownload(csvContent, filename, "text/csv;charset=utf-8");
}
