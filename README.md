# Website Health Checker

Next.js app that scans a domain or URL and reports DNS, SSL, HTTP, SEO, and security-header health in one dashboard.

## Features

- Input normalization for domains and URLs (`example.com`, `https://example.com`, `www.example.com`)
- Server-side DNS checks (A, AAAA, CNAME, MX, TXT, NS)
- SSL certificate checks (reachability, issuer, validity window, days to expiration)
- HTTP checks (status code, final URL, redirect behavior, response timing, server header)
- SEO checks (title, meta description, H1 count, canonical, robots.txt, sitemap.xml, favicon)
- Security header checks for common hardening policies
- Overall 0–100 website health score
- Report actions: Copy Report (Markdown), Copy Summary, Export JSON, Export CSV, Print / Save as PDF
- Browser-based scan logs (last 10 scans)

## Tech stack

- Next.js (App Router) · TypeScript · Tailwind CSS
- Node.js built-ins: `dns/promises`, `tls`, `fetch`
- Packages: `cheerio`, `validator`

## Screenshots

<p align="center">
  <img src="./Screenshot%202026-07-05%20134229.png" alt="Website Health Checker - dashboard view" width="49%" />
  <img src="./Screenshot%202026-07-05%20134413.png" alt="Website Health Checker - report and scan logs view" width="49%" />
</p>

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables, database, or paid APIs required for v1.

## How the scan works

1. Client submits domain/URL to `POST /api/scan`.
2. API validates and normalizes input.
3. Server runs DNS, SSL, HTTP, SEO, and security-header checks.
4. Scoring module computes an overall health score.
5. UI renders categorized results; reports can be copied, exported, or printed.
6. Recent scans are stored in browser localStorage (up to 10).
