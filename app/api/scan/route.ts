import { NextResponse } from "next/server";
import { normalizeUrl } from "@/lib/normalizeUrl";
import { runDnsChecks } from "@/lib/dnsChecks";
import { runSslChecks } from "@/lib/sslChecks";
import { runHttpChecks } from "@/lib/httpChecks";
import { runSeoChecks } from "@/lib/seoChecks";
import { runSecurityHeaderChecks } from "@/lib/securityHeaders";
import { calculateScore } from "@/lib/scoring";
import type { ScanResult } from "@/types/scan";

interface ScanRequestBody {
  input?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ScanRequestBody;
    const rawInput = body?.input ?? "";
    const normalized = normalizeUrl(rawInput);

    const [dns, ssl] = await Promise.all([
      runDnsChecks(normalized.hostname),
      runSslChecks(normalized.hostname)
    ]);

    const http = await runHttpChecks(normalized.normalizedUrl, normalized.hostname);
    const seo = await runSeoChecks(http.finalUrl || normalized.normalizedUrl);
    const securityHeaders = await runSecurityHeaderChecks(http.finalUrl || normalized.normalizedUrl);

    const score = calculateScore({ dns, ssl, http, seo, securityHeaders });

    const result: ScanResult = {
      id: crypto.randomUUID(),
      input: normalized.input,
      normalizedUrl: normalized.normalizedUrl,
      hostname: normalized.hostname,
      score,
      dns,
      ssl,
      http,
      seo,
      securityHeaders,
      scannedAt: new Date().toISOString()
    };

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to complete scan. Please try another domain.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
