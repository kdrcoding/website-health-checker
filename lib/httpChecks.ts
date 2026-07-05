import type { CheckItem, HttpCheckResult } from "@/types/scan";

async function fetchWithTiming(url: string, redirect: RequestRedirect = "follow") {
  const started = performance.now();
  const response = await fetch(url, {
    method: "GET",
    redirect,
    headers: { "User-Agent": "WebsiteHealthChecker/1.0 (+Next.js API)" }
  });
  const ended = performance.now();
  return { response, timeMs: Math.round(ended - started) };
}

export async function runHttpChecks(normalizedUrl: string, hostname: string): Promise<HttpCheckResult> {
  let statusCode: number | null = null;
  let finalUrl = normalizedUrl;
  let serverHeader = "Unavailable";
  let responseTimeMs: number | null = null;
  let redirectedToHttps = false;
  let wwwBehavior = "Not evaluated";

  try {
    const main = await fetchWithTiming(normalizedUrl, "follow");
    statusCode = main.response.status;
    finalUrl = main.response.url || normalizedUrl;
    serverHeader = main.response.headers.get("server") ?? "Unavailable";
    responseTimeMs = main.timeMs;
  } catch {
    statusCode = null;
  }

  try {
    const httpUrl = `http://${hostname}`;
    const httpResult = await fetchWithTiming(httpUrl, "manual");
    const location = httpResult.response.headers.get("location") ?? "";
    redirectedToHttps = location.startsWith("https://");
  } catch {
    redirectedToHttps = false;
  }

  try {
    const isWwwHost = hostname.startsWith("www.");
    const altHost = isWwwHost ? hostname.replace(/^www\./, "") : `www.${hostname}`;
    const altUrl = `https://${altHost}`;
    const altResponse = await fetch(altUrl, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": "WebsiteHealthChecker/1.0 (+Next.js API)" }
    });

    wwwBehavior = altResponse.url.includes(hostname)
      ? "www and non-www converge"
      : `Alternative host resolves to ${new URL(altResponse.url).hostname}`;
  } catch {
    wwwBehavior = "Alternative host did not resolve";
  }

  const checks: CheckItem[] = [
    {
      label: "HTTP Status Code",
      value: statusCode?.toString() ?? "Unavailable",
      status: statusCode && statusCode < 400 ? "passed" : "failed"
    },
    {
      label: "Final URL",
      value: finalUrl,
      status: "info"
    },
    {
      label: "HTTP -> HTTPS Redirect",
      value: redirectedToHttps ? "Detected" : "Not detected",
      status: redirectedToHttps ? "passed" : "warning"
    },
    {
      label: "www / non-www Behavior",
      value: wwwBehavior,
      status: "info"
    },
    {
      label: "Response Time",
      value: responseTimeMs === null ? "Unavailable" : `${responseTimeMs} ms`,
      status:
        responseTimeMs === null
          ? "warning"
          : responseTimeMs <= 1000
          ? "passed"
          : responseTimeMs <= 2500
          ? "warning"
          : "failed"
    },
    {
      label: "Server Header",
      value: serverHeader,
      status: serverHeader === "Unavailable" ? "warning" : "info"
    }
  ];

  return {
    statusCode,
    finalUrl,
    redirectedToHttps,
    wwwBehavior,
    responseTimeMs,
    serverHeader,
    checks
  };
}
