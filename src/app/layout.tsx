import type { Metadata, Viewport } from "next";
import "./globals.css";
import { hero, site } from "@/data/content";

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f4f5" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
