import type { ScanResult } from "@/types/scan";

interface ScanHistoryProps {
  items: ScanResult[];
  onLoad: (scan: ScanResult) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

function statusSummary(scan: ScanResult): string {
  const allChecks = [
    ...scan.dns.checks,
    ...scan.ssl.checks,
    ...scan.http.checks,
    ...scan.seo.checks,
    ...scan.securityHeaders.checks
  ];
  const passed = allChecks.filter((check) => check.status === "passed").length;
  const warning = allChecks.filter((check) => check.status === "warning").length;
  const failed = allChecks.filter((check) => check.status === "failed").length;

  return `Passed ${passed} · Warning ${warning} · Failed ${failed}`;
}

export default function ScanHistory({ items, onLoad, onRemove, onClear }: ScanHistoryProps) {
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Recent Scans</h2>
          <p className="text-sm text-slate-600">Local scan logs stored in your browser (up to 10 entries).</p>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          disabled={items.length === 0}
        >
          Clear History
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-slate-500">No scan history yet. Run a scan to build local logs.</p>
      ) : (
        <div className="space-y-3">
          {items.map((scan) => (
            <div key={scan.id} className="rounded-xl border border-slate-200 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{scan.hostname}</p>
                  <p className="text-xs text-slate-500">
                    Score {scan.score}/100 · {new Date(scan.scannedAt).toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500">{statusSummary(scan)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onLoad(scan)}
                    className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Load Result
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(scan.id)}
                    className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
