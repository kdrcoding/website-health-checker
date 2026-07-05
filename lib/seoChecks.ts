import { load } from "cheerio";
import type { CheckItem, SeoCheckResult } from "@/types/scan";

async function exists(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": "WebsiteHealthChecker/1.0 (+Next.js API)" }
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function runSeoChecks(finalUrl: string): Promise<SeoCheckResult> {
  let pageTitle = "";
  let metaDescription = "";
  let h1Count = 0;
  let canonicalUrl = "";
  let faviconHref = "";

  const target = new URL(finalUrl);
  const origin = `${target.protocol}//${target.host}`;

  try {
    const response = await fetch(finalUrl, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": "WebsiteHealthChecker/1.0 (+Next.js API)" }
    });
    const html = await response.text();
    const $ = load(html);

    pageTitle = $("title").first().text().trim();
    metaDescription = $('meta[name="description"]').attr("content")?.trim() ?? "";
    h1Count = $("h1").length;
    canonicalUrl = $('link[rel="canonical"]').attr("href")?.trim() ?? "";
    faviconHref =
      $('link[rel="icon"]').attr("href")?.trim() ??
      $('link[rel="shortcut icon"]').attr("href")?.trim() ??
      "";
  } catch {
    pageTitle = "";
    metaDescription = "";
    h1Count = 0;
    canonicalUrl = "";
    faviconHref = "";
  }

  const robotsTxtExists = await exists(`${origin}/robots.txt`);
  const sitemapXmlExists = await exists(`${origin}/sitemap.xml`);

  let faviconExists = await exists(`${origin}/favicon.ico`);
  if (!faviconExists && faviconHref) {
    try {
      const resolvedFavicon = new URL(faviconHref, origin).toString();
      faviconExists = await exists(resolvedFavicon);
    } catch {
      faviconExists = false;
    }
  }

  const checks: CheckItem[] = [
    {
      label: "Page Title",
      value: pageTitle || "Missing",
      status: pageTitle ? "passed" : "failed"
    },
    {
      label: "Meta Description",
      value: metaDescription || "Missing",
      status: metaDescription ? "passed" : "warning"
    },
    {
      label: "H1 Count",
      value: `${h1Count}`,
      status: h1Count >= 1 ? "passed" : "warning"
    },
    {
      label: "Canonical URL",
      value: canonicalUrl || "Missing",
      status: canonicalUrl ? "passed" : "warning"
    },
    {
      label: "robots.txt",
      value: robotsTxtExists ? "Found" : "Not found",
      status: robotsTxtExists ? "passed" : "warning"
    },
    {
      label: "sitemap.xml",
      value: sitemapXmlExists ? "Found" : "Not found",
      status: sitemapXmlExists ? "passed" : "warning"
    },
    {
      label: "Favicon",
      value: faviconExists ? "Found" : "Not found",
      status: faviconExists ? "passed" : "warning"
    }
  ];

  return {
    pageTitle: pageTitle || "Missing",
    metaDescription: metaDescription || "Missing",
    h1Count,
    canonicalUrl: canonicalUrl || "Missing",
    robotsTxtExists,
    sitemapXmlExists,
    faviconExists,
    checks
  };
}
