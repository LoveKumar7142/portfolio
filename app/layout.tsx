import type { Metadata } from "next";
import "./globals.css";
import { themeScript } from "../lib/theme";
import { profile } from "../lib/content";

const siteOrigin = process.env.PORTFOLIO_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: `${profile.name} — ${profile.roles}`,
  description: profile.summary, openGraph: { type: "website", title: profile.name + " | From Code to Intelligence", description: profile.summary },
};

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html: themeScript}}/></head><body>{children}</body></html>;
}



