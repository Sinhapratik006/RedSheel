import Script from "next/script";
import AnimatedFavicon from "../components/AnimatedFavicon";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import ThemeProvider from "../components/ThemeProvider";
import JsonLd from "../components/JsonLd";
import { bricolage, jetbrains, instrumentSans } from "../lib/fonts";
import { organizationSchema } from "../lib/schema";
import { ANALYTICS_DOMAIN, IS_LIVE, SITE_NAME, SITE_URL, VERIFICATION } from "../config";
import "./globals.css";
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Redsheel — Organic Reddit marketing",
  description:
    "We write posts and join conversations in the subreddits where people compare products like yours.",
  applicationName: SITE_NAME,
  // Live pages allow full snippets and large image previews, which is what AI
  // answers quote from. Everywhere else stays out of the index.
  robots: IS_LIVE
    ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
    : { index: false, follow: false },
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US" },
  verification: {
    ...(VERIFICATION.google && { google: VERIFICATION.google }),
    ...(VERIFICATION.bing && { other: { "msvalidate.01": VERIFICATION.bing } }),
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${instrumentSans.variable} ${jetbrains.variable} ${bricolage.variable}`}
      >
        <JsonLd data={organizationSchema} />
        <AnimatedFavicon />
        <ThemeProvider>
          <Nav />
          {children}
          <Footer />
        </ThemeProvider>
        <Script
          defer
          data-domain={ANALYTICS_DOMAIN}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
