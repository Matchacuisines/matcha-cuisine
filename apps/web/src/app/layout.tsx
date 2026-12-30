
import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import "./footer.css";

export const metadata: Metadata = {
  title: {
    default: "Matcha Cuisine",
    template: "%s | Matcha Cuisine",
  },
  description:
    "A little taste of matcha magic. Discover the Matcha Cuisine Bloxburg food experience.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f6ee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <footer className="site-footer">
          <p>Made with a little matcha magic 🍵</p>
          <p>© {new Date().getFullYear()} Matcha Cuisine</p>
        </footer>
      </body>
    </html>
  );
}
