# Website Health Checker

A full-stack Next.js application that scans a domain or URL and reports key website health indicators for IT support, sysadmin, and web operations workflows.

## Overview

Website Health Checker helps you quickly validate real-world website configuration from one dashboard. It performs server-side checks for DNS records, SSL certificate health, HTTP behavior, SEO basics, robots/sitemap availability, favicon presence, and essential security headers.

## Problem This Solves

Website troubleshooting often requires jumping between multiple tools to identify DNS issues, redirect problems, expiring certificates, or missing security headers. This project centralizes those checks into one practical scanner so teams can diagnose issues faster and prioritize fixes with a unified health score.

## Features

- Input normalization for domains and URLs (`example.com`, `https://example.com`, `www.example.com`)
- Server-side DNS checks (A, AAAA, CNAME, MX, TXT, NS)
- SSL certificate checks (reachability, issuer, validity window, days to expiration)
- HTTP checks (status code, final URL, redirect behavior, response timing, server header)
- SEO checks (title, meta description, H1 count, canonical, robots.txt, sitemap.xml, favicon)
- Security header checks for common hardening policies
- Overall 0-100 website health score
- Clean, responsive results dashboard with Passed/Warning/Failed/Info statuses
- Report actions: Copy Report (Markdown), Copy Summary, Export JSON, Export CSV, Print Report / Save as PDF
- Browser-based scan logs (last 10 scans) with load/remove/clear actions

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Node.js built-ins: `dns/promises`, `tls`, `fetch`
- Packages: `cheerio`, `validator`

## Screenshots

<p align="center">
  <img src="./Screenshot%202026-07-05%20134229.png" alt="Website Health Checker - dashboard view" width="49%" />
  <img src="./Screenshot%202026-07-05%20134413.png" alt="Website Health Checker - report and scan logs view" width="49%" />
</p>

## Local Setup

```bash
cd website-health-checker
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Environment Notes

- No environment variables are required for v1.
- No database is required for v1.
- No paid APIs are used.

## How The Scan Works

1. Client submits domain/URL to `POST /api/scan`.
2. API validates and normalizes input safely.
3. Server executes DNS, SSL, HTTP, SEO, and security header checks.
4. A weighted scoring module computes an overall health score.
5. UI renders categorized results with status badges.
6. Report actions generate client-ready output for copy, export, and print workflows.
7. Recent scan logs are persisted in browser localStorage (up to 10).

## Skills Demonstrated

- Full-stack TypeScript architecture with Next.js App Router
- Server-side network checks using native Node modules
- URL normalization and validation strategy
- Structured API response design and reusable type definitions
- Practical UI dashboard design for operational tooling
- Report formatting/export tooling for client audit handoff
- Browser-based scan history management with localStorage safety guards
- Portfolio-grade repository organization and documentation

## Future Improvements

- Add downloadable JSON/CSV scan reports
- Historical scan snapshots with lightweight storage
- Additional checks (SPF/DMARC diagnostics, TLS protocol versions)
- Rate limiting and queueing for large-scale scans
- Optional background scans and scheduled monitoring

## Resume Bullet

Built a full-stack Website Health Checker using Next.js and TypeScript to audit DNS records, SSL certificate status, HTTPS redirects, SEO metadata, robots.txt/sitemap availability, favicon presence, response timing, and common security headers.

Enhanced the Website Health Checker with Markdown report generation, CSV/JSON export, printable audit reports, clipboard copy actions, and browser-based scan history logs using TypeScript and localStorage.
