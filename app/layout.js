import "./globals.css";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://premiumestimating.com",
  ),
  title: {
    default: "Premium Estimating | Construction Cost Estimating Services",
    template: "%s | Premium Estimating",
  },
  description:
    "Clear, detailed construction estimates and material takeoffs for contractors and builders across the United States.",
  applicationName: "Premium Estimating",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "Premium Estimating",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
