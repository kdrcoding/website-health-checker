import dns from "node:dns/promises";
import type { CheckItem, DnsCheckResult } from "@/types/scan";

async function safeResolve<T>(resolver: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await resolver();
  } catch {
    return fallback;
  }
}

export async function runDnsChecks(hostname: string): Promise<DnsCheckResult> {
  const [a, aaaa, cname, mx, txt, ns] = await Promise.all([
    safeResolve(() => dns.resolve4(hostname), [] as string[]),
    safeResolve(() => dns.resolve6(hostname), [] as string[]),
    safeResolve(() => dns.resolveCname(hostname), [] as string[]),
    safeResolve(
      async () => (await dns.resolveMx(hostname)).map((m) => `${m.exchange} (priority ${m.priority})`),
      [] as string[]
    ),
    safeResolve(
      async () =>
        (await dns.resolveTxt(hostname)).map((entry) => entry.join("")).filter((v) => v.length > 0),
      [] as string[]
    ),
    safeResolve(() => dns.resolveNs(hostname), [] as string[])
  ]);

  const checks: CheckItem[] = [
    { label: "A Records", value: a.length ? a.join(", ") : "Not found", status: a.length ? "passed" : "failed" },
    {
      label: "AAAA Records",
      value: aaaa.length ? aaaa.join(", ") : "Not found",
      status: aaaa.length ? "info" : "warning"
    },
    {
      label: "CNAME Records",
      value: cname.length ? cname.join(", ") : "Not found",
      status: cname.length ? "info" : "warning"
    },
    { label: "MX Records", value: mx.length ? mx.join("; ") : "Not found", status: mx.length ? "passed" : "warning" },
    {
      label: "TXT Records",
      value: txt.length ? `${txt.length} record(s) found` : "Not found",
      status: txt.length ? "passed" : "warning"
    },
    { label: "NS Records", value: ns.length ? ns.join(", ") : "Not found", status: ns.length ? "passed" : "warning" }
  ];

  return {
    domain: hostname,
    records: { a, aaaa, cname, mx, txt, ns },
    checks
  };
}
