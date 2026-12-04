import type { Metadata, Viewport } from "next";
import CookieBanner from "@/components/CookieBanner";
import RegisterSW from "@/components/RegisterSW";
import "./globals.css";

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://difornet.pages.dev";
const cleanUrl =
  rawUrl.replace(/\[|\]|\(.*\)/g, "").trim() || "https://difornet.pages.dev";
const siteUrl = cleanUrl.startsWith("http") ? cleanUrl : `https://${cleanUrl}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DiforNet — Wedding, Birthday & Gift Sites and Websites in Kerala",
    template: "%s | DIFORNET",
  },
  description:
    "Kerala studio building wedding invitation sites, birthday sites, gift sites, business websites and apps. Based in Palakkad, serving all of Kerala.",
  keywords: [
    "DiforNet",
    "wedding invitation website Kerala",
    "digital wedding invitation Malayalam",
    "birthday website Kerala",
    "gift website",
    "website design Kerala",
    "web development Kerala",
    "Android app development Palakkad",
    "full-stack developer India",
    "freelance developer Kerala",
  ],
  authors: [{ name: "DiforNet" }],
  creator: "DiforNet",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "DiforNet",
    title: "DiforNet — Wedding, Birthday & Gift Sites and Websites in Kerala",
    description:
      "Kerala studio building wedding invitation sites, birthday sites, gift sites, business websites and apps. Based in Palakkad, serving all of Kerala.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "DiforNet Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DiforNet — Wedding, Birthday & Gift Sites and Websites in Kerala",
    description:
      "Kerala studio building wedding invitation sites, birthday sites, gift sites, business websites and apps. Based in Palakkad, serving all of Kerala.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  verification: {
    google: "sFph9IuGIu6YvB8BN0p455LYOtRbaHjpLCaqExiKRrg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#05050c",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "DiforNet",
  alternateName: ["Difornet", "DiforNet Studio"],
  image: `${siteUrl}/logo-icon.png`,
  sameAs: [
    "https://github.com/mhdrasilcm/difornet",
    "https://instagram.com/difornet",
  ],
  description:
    "Wedding invitation sites, birthday sites, gift sites, business websites and apps from a studio in Palakkad, Kerala, India.",
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Palakkad",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: [{ "@type": "State", name: "Kerala" }, { "@type": "Country", name: "India" }],
  knowsAbout: ["Wedding invitation websites", "Birthday websites", "Gift websites", "Business websites", "Web development", "Android apps"],
  founder: { "@type": "Person", name: "DiforNet" },
  foundingDate: "2026",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "DiforNet",
  alternateName: "Difornet",
  url: siteUrl,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body>
        {children}
        <CookieBanner />
        <RegisterSW />
      </body>
    </html>
  );
}
