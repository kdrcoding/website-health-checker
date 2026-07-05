import type { ScanResult } from "@/types/scan";

const SCAN_HISTORY_KEY = "website-health-checker.scan-history";
const MAX_HISTORY = 10;

function hasStorage(): boolean {
  try {
    return typeof window !== "undefined" && !!window.localStorage;
  } catch {
    return false;
  }
}

export function getScanHistory(): ScanResult[] {
  if (!hasStorage()) return [];

  try {
    const raw = window.localStorage.getItem(SCAN_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ScanResult[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function persist(items: ScanResult[]): void {
  if (!hasStorage()) return;
  window.localStorage.setItem(SCAN_HISTORY_KEY, JSON.stringify(items));
}

export function saveScanToHistory(scan: ScanResult): ScanResult[] {
  const current = getScanHistory();
  const withoutDuplicate = current.filter((item) => item.id !== scan.id);
  const next = [scan, ...withoutDuplicate].slice(0, MAX_HISTORY);
  persist(next);
  return next;
}

export function removeScanFromHistory(id: string): ScanResult[] {
  const next = getScanHistory().filter((scan) => scan.id !== id);
  persist(next);
  return next;
}

export function clearScanHistory(): ScanResult[] {
  if (!hasStorage()) return [];
  window.localStorage.removeItem(SCAN_HISTORY_KEY);
  return [];
}
