import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
export const metadata = {
  title: {
    default: "ILEYS | Research, Training & Consulting",
    template: "%s | ILEYS",
  },
  description:
    "Field research, independent monitoring, training and strategic consulting across Somalia, Kenya, Ethiopia, South Sudan and Djibouti.",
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
