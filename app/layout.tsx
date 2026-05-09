import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { siteUrl } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Scientific Calculator | Free Online Advanced Calculator",
    template: "%s | Scientific Calculator",
  },
  description:
    "Free online scientific calculator for trigonometry, logarithms, powers, roots, parentheses, constants, and quick everyday math in your browser.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Scientific Calculator",
    description:
      "A fast, accessible scientific calculator with trig functions, logs, powers, roots, constants, and expression support.",
    url: siteUrl,
    siteName: "Scientific Calculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scientific Calculator",
    description:
      "Use a free online scientific calculator for formulas, homework checks, and everyday calculations.",
  },
};

const navLinks = [
  ["About", "/about"],
  ["Privacy", "/privacy"],
  ["Terms", "/terms"],
  ["Contact", "/contact"],
] as const;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <div className="site-shell">
          <header className="site-header">
            <div className="container header-inner">
              <Link href="/" className="brand">Scientific Calculator</Link>
              <nav aria-label="Primary">
                <ul className="nav-list">
                  {navLinks.map(([label, href]) => (
                    <li key={href}><Link href={href}>{label}</Link></li>
                  ))}
                </ul>
              </nav>
            </div>
          </header>
          <main className="container main-content">{children}</main>
          <footer className="site-footer">
            <div className="container footer-inner">
              <p>© {new Date().getFullYear()} Scientific Calculator. Built for fast browser-based math.</p>
              <ul className="footer-links">
                {navLinks.map(([label, href]) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
