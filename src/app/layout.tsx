import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Heron is a small coffee shop. Small-batch beans, roasted on Tuesdays, served all week on Linden Street.";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://crxsh1280.github.io/heron-coffee";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Heron",
  title: "Made by crxsh",
  description,
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "Heron",
  },
  openGraph: {
    title: "Made by crxsh",
    description,
    url: siteUrl,
    siteName: "Heron",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Heron Coffee — Slow mornings. Good coffee.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Made by crxsh",
    description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f2f5ef",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
