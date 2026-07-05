import validator from "validator";

export interface NormalizedInput {
  input: string;
  normalizedUrl: string;
  hostname: string;
}

export function normalizeUrl(rawInput: string): NormalizedInput {
  const input = rawInput.trim();
  if (!input) {
    throw new Error("Please enter a domain or URL.");
  }

  const withProtocol = /^(https?:)?\/\//i.test(input) ? input : `https://${input}`;
  let parsed: URL;

  try {
    parsed = new URL(withProtocol);
  } catch {
    throw new Error("Invalid URL format. Try a valid domain like example.com.");
  }

  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Only HTTP and HTTPS URLs are supported.");
  }

  const hostname = parsed.hostname.trim().toLowerCase();
  if (
    !validator.isFQDN(hostname, { require_tld: true, allow_underscores: false }) &&
    !validator.isIP(hostname)
  ) {
    throw new Error("Enter a valid domain (example.com) or URL (https://example.com).");
  }

  parsed.hash = "";
  const normalizedUrl = parsed.toString();

  return { input, normalizedUrl, hostname };
}
