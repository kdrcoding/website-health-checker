# Usage Guide

## Run Locally

1. Open a terminal in the project directory:
   - `cd "C:\Users\Mqodi\projects\website-health-checker"`
2. Install dependencies:
   - `npm install`
3. Start development server:
   - `npm run dev`
4. Open:
   - `http://localhost:3000`

## How To Scan a Domain

1. Enter a domain or URL in the form:
   - `kdrcoding.com`
   - `https://kdrcoding.com`
   - `www.example.com`
2. Click **Scan Website**.
3. Wait for the loading state while server-side checks run.
4. Review grouped results and overall score.
5. Use **Report Actions** to copy/export/print results.

## What Each Check Means

### DNS

- Confirms discoverability and basic mail/domain configuration.
- A records are critical for IPv4 reachability.
- AAAA, CNAME, MX, TXT, and NS provide additional network and email context.

### SSL

- Validates HTTPS reachability and certificate metadata.
- Shows issuer and validity range when available.
- Flags short/expired certificate windows via days until expiration.

### HTTP

- Confirms status code and final destination URL.
- Detects whether HTTP redirects to HTTPS.
- Reports response time and server header visibility.
- Notes www/non-www behavior consistency.

### SEO Basics

- Checks title, meta description, H1 usage, and canonical URL.
- Verifies existence of `robots.txt`, `sitemap.xml`, and favicon.

### Security Headers

- Tests for common hardening headers:
  - Strict-Transport-Security
  - Content-Security-Policy
  - X-Frame-Options
  - X-Content-Type-Options
  - Referrer-Policy
  - Permissions-Policy

## Report Actions

- **Copy Report**: Copies a full Markdown report (domain, timestamp, score, all check sections, and status summary).
- **Copy Summary**: Copies a short client-friendly summary sentence for emails or ticket updates.
- **Export JSON**: Downloads full raw scan output.
- **Export CSV**: Downloads flattened checks with `Category, Check, Status, Value, Details`.
- **Print Report**: Opens print dialog for paper output or Save as PDF.

## Scan History Logs

- Recent scans are stored in browser localStorage (up to 10 entries).
- Each entry includes domain, score, timestamp, and status summary.
- Actions:
  - **Load Result** to reopen a previous scan
  - **Remove** to delete one item
  - **Clear History** to remove all saved logs

## How To Interpret The Score

- **85-100**: Strong baseline configuration.
- **60-84**: Good foundation, but important improvements recommended.
- **0-59**: Multiple high-impact gaps affecting reliability, trust, or security.

The score blends SSL, HTTPS redirect behavior, DNS signal presence, SEO basics, security headers, and static file checks (`robots.txt`, `sitemap.xml`, favicon).

## Limitations

- Results depend on live network availability and remote host response behavior.
- Some websites block automated requests or hide headers intentionally.
- DNS and SSL results can vary across environments and CDNs.
- This tool performs read-only diagnostics and does not make changes to target systems.
- localStorage may be unavailable in restricted/private browser contexts; history is skipped safely in that case.
