import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/layout/site-chrome";
import { ServiceWorker } from "@/components/service-worker";

export const metadata: Metadata = {
  title: { default: "Radarly", template: "%s | Radarly" },
  description: "Find the opportunities you are most likely to match.",
  manifest: "/manifest.json",
  themeColor: "#082c2b",
  openGraph: {
    title: "Radarly",
    description: "AI-assisted opportunity discovery with clear match reasons.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <ServiceWorker />
      </body>
    </html>
  );
}
