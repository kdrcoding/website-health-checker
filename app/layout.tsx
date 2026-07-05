import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Website Health Checker",
  description: "Scan DNS, SSL, SEO, HTTP behavior, and security headers for any domain."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
