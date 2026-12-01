import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import { ArrowUp } from "lucide-react";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@/components/analytics";
import { Header } from "@/portfolio/shell/Header";
import "./globals.css";
import "./portfolio.css";

const sans = localFont({ src: "../portfolio/fonts/Geist.woff2", variable: "--type-sans", weight: "100 900", display: "swap" });
const serif = localFont({ src: "../portfolio/fonts/InstrumentSerif-Italic.woff2", variable: "--type-serif", style: "italic", display: "swap" });
const mono = localFont({ src: "../portfolio/fonts/GeistMono.woff2", variable: "--type-mono", display: "swap", preload: false });
const title = "Swyam Sharma | Software Engineer";
const description = "Software, AI and security projects by Swyam Sharma. Explore Lore, Kwik 112 and Substrate Friction, with demos, engineering decisions and public results.";
export const metadata: Metadata = {
  metadataBase: new URL("https://swyamsharma.vercel.app"),
  title: { default: title, template: "%s | Swyam Sharma" }, description,
  openGraph: { title, description, siteName: "Swyam Sharma", locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={[sans.variable, serif.variable, mono.variable].join(" ")}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a className="skip-link" href="#page-content">Skip to content</a>
          <Header />
          <div id="page-content" tabIndex={-1} className="site-width page-content">{children}</div>
          <footer className="page-footer"><div className="site-width footer-inner">
            <Link href="/">Swyam Sharma</Link><Link href="/privacy">Privacy</Link>
            <a href="#page-content">Back to top <ArrowUp size={13} /></a>
          </div></footer>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
