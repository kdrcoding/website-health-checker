"use client";

import { useEffect, useState } from "react";
import DomainForm from "@/components/DomainForm";
import LoadingState from "@/components/LoadingState";
import ResultsDashboard from "@/components/ResultsDashboard";
import ScanHistory from "@/components/ScanHistory";
import type { ScanErrorResponse, ScanResult } from "@/types/scan";
import {
  clearScanHistory,
  getScanHistory,
  removeScanFromHistory,
  saveScanToHistory
} from "@/lib/scanHistory";

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [history, setHistory] = useState<ScanResult[]>([]);

  useEffect(() => {
    setHistory(getScanHistory());
  }, []);

  const handleScan = async (input: string) => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input })
      });

      if (!response.ok) {
        const data = (await response.json()) as ScanErrorResponse;
        throw new Error(data.error || "Unable to complete scan.");
      }

      const data = (await response.json()) as ScanResult;
      setResult(data);
      setHistory(saveScanToHistory(data));
    } catch (scanError) {
      const message = scanError instanceof Error ? scanError.message : "Unable to complete scan.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleLoadHistory = (scan: ScanResult) => {
    setResult(scan);
    setNotice({ type: "success", text: `Loaded saved scan for ${scan.hostname}.` });
  };

  const handleRemoveHistory = (id: string) => {
    setHistory(removeScanFromHistory(id));
  };

  const handleClearHistory = () => {
    setHistory(clearScanHistory());
  };

  return (
    <main className="app-background min-h-screen px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Website Health Checker</h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-600 sm:text-base">
            Audit website configuration across DNS, SSL, redirects, SEO basics, favicon, robots.txt, sitemap.xml,
            response behavior, and common security headers.
          </p>
        </header>

        <div className="no-print">
          <DomainForm onScan={handleScan} loading={loading} />
        </div>

        {error ? (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}

        {notice ? (
          <div
            className={`mt-4 rounded-xl border px-4 py-3 text-sm ${
              notice.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {notice.text}
          </div>
        ) : null}

        {loading ? <LoadingState /> : null}
        {result ? <ResultsDashboard result={result} onMessage={(text, type) => setNotice({ text, type })} /> : null}

        <div className="no-print">
          <ScanHistory
            items={history}
            onLoad={handleLoadHistory}
            onRemove={handleRemoveHistory}
            onClear={handleClearHistory}
          />
        </div>
      </div>
    </main>
  );
}
