import type { Metadata } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const alexandria = Alexandria({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-alexandria",
  display: "swap",
});

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

const metadataBase = site.url ? new URL(site.url) : undefined;

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: {
    default: site.name,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.shortName,
  authors: [{ name: site.shortName }],
  keywords: [
    "محاماة",
    "استشارات قانونية",
    "مكتب محاماة",
    "مكتب اللواء أحمد رمزي",
  ],
  openGraph: {
    title: site.name,
    description: site.description,
    locale: "ar_EG",
    type: "website",
    siteName: site.shortName,
    ...(site.url
      ? {
          url: site.url,
          images: [
            {
              url: new URL(site.ogImage, site.url).toString(),
              width: 1200,
              height: 630,
              alt: site.name,
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    ...(site.url ? { images: [new URL(site.ogImage, site.url).toString()] } : {}),
  },
  ...(site.url ? { alternates: { canonical: site.url } } : {}),
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: site.name,
  description: site.description,
  telephone: site.contact.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.address,
    addressCountry: "EG",
  },
  ...(site.url
    ? {
        url: site.url,
        image: new URL(site.ogImage, site.url).toString(),
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${alexandria.variable} ${plex.variable} antialiased`}
      style={{ ["--header" as string]: "9rem" }}
    >
      <body className="min-h-screen bg-background text-text" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
