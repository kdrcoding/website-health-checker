"use client";

import { useMemo } from "react";
import type { CheckItem, ScanResult } from "@/types/scan";
import CheckCard from "@/components/CheckCard";
import ScoreBadge from "@/components/ScoreBadge";
import { formatMarkdownReport, formatQuickSummary } from "@/lib/reportFormatter";
import { downloadCsv, downloadJson, safeFilename, scanResultToCsvRows } from "@/lib/exportUtils";

interface ResultsDashboardProps {
  result: ScanResult;
  onMessage: (message: string, type: "success" | "error") => void;
}

function Section({ title, items }: { title: string; items: CheckItem[] }) {
  return (
    <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((item, index) => (
          <CheckCard key={`${item.label}-${index}`} item={item} />
        ))}
      </div>
    </section>
  );
}

export default function ResultsDashboard({ result, onMessage }: ResultsDashboardProps) {
  const reportBaseName = useMemo(() => `website-health-report-${safeFilename(result.hostname)}`, [result.hostname]);

  const handleCopyReport = async () => {
    try {
      const report = formatMarkdownReport(result);
      await navigator.clipboard.writeText(report);
      onMessage("Full Markdown report copied to clipboard.", "success");
    } catch {
      onMessage("Failed to copy report to clipboard.", "error");
    }
  };

  const handleCopySummary = async () => {
    try {
      const summary = formatQuickSummary(result);
      await navigator.clipboard.writeText(summary);
      onMessage("Quick summary copied to clipboard.", "success");
    } catch {
      onMessage("Failed to copy summary to clipboard.", "error");
    }
  };

  const handleExportJson = () => {
    try {
      downloadJson(result, `${reportBaseName}.json`);
      onMessage("JSON report exported successfully.", "success");
    } catch {
      onMessage("Failed to export JSON report.", "error");
    }
  };

  const handleExportCsv = () => {
    try {
      const rows = scanResultToCsvRows(result);
      downloadCsv(rows, `${reportBaseName}.csv`);
      onMessage("CSV report exported successfully.", "success");
    } catch {
      onMessage("Failed to export CSV report.", "error");
    }
  };

  const handlePrint = () => {
    try {
      window.print();
      onMessage("Print dialog opened.", "success");
    } catch {
      onMessage("Unable to open print dialog.", "error");
    }
  };

  return (
    <div className="mt-8 space-y-6 print-container">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm report-header">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Scan Results</h2>
            <p className="text-sm text-slate-600">Target: {result.normalizedUrl}</p>
            <p className="text-xs text-slate-500">Scanned at: {new Date(result.scannedAt).toLocaleString()}</p>
          </div>
          <ScoreBadge score={result.score} />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm no-print">
        <h3 className="mb-3 text-base font-semibold text-slate-900">Report Actions</h3>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          <button
            type="button"
            onClick={handleCopyReport}
            className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Copy Report
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Copy Summary
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Export JSON
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Print Report
          </button>
        </div>
      </section>

      <Section title="DNS" items={result.dns.checks} />
      <Section title="SSL" items={result.ssl.checks} />
      <Section title="HTTP" items={result.http.checks} />
      <Section title="SEO Basics" items={result.seo.checks} />
      <Section title="Security Headers" items={result.securityHeaders.checks} />
    </div>
  );
}
