import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import type { Metadata } from "next";
import { origin, preview } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  robots: preview
    ? { index: false, follow: false }
    : { index: true, follow: true, "max-image-preview": "large" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  icons: { icon: "/sun.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
