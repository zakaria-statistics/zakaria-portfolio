import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { hero, site } from "@/data/content";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const title = `${site.name}, ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: hero.intro,
  alternates: { canonical: "/" },
  openGraph: { title, description: hero.intro, url: site.url, siteName: site.name, locale: "en_US", type: "website" },
  twitter: { card: "summary", title, description: hero.intro },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0e14",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mono.variable}>
      <body>{children}</body>
    </html>
  );
}
