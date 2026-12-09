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
    default: "DiforNet: Websites, Web Apps and Android Apps in Kerala",
    template: "%s | DIFORNET",
  },
  description:
    "Kerala studio building business websites, web apps and Android apps, based in Palakkad. Wedding, birthday and gift sites live at difornetcelebrations.pages.dev.",
  keywords: [
    "DiforNet",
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
    title: "DiforNet: Websites, Web Apps and Android Apps in Kerala",
    description:
      "Kerala studio building business websites, web apps and Android apps, based in Palakkad. Wedding, birthday and gift sites live at difornetcelebrations.pages.dev.",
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
    title: "DiforNet: Websites, Web Apps and Android Apps in Kerala",
    description:
      "Kerala studio building business websites, web apps and Android apps, based in Palakkad. Wedding, birthday and gift sites live at difornetcelebrations.pages.dev.",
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
    "https://difornetcelebrations.pages.dev",
    "https://difornetgames.pages.dev",
  ],
  description:
    "Business websites, web apps and Android apps from a studio in Palakkad, Kerala, India.",
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Palakkad",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: [{ "@type": "State", name: "Kerala" }, { "@type": "Country", name: "India" }],
  knowsAbout: ["Business websites", "Web development", "Web apps", "Android apps", "APIs"],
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
