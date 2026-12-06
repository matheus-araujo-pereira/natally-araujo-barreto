import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { natallyData } from "@/data/natally";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://natallybarreto.com.br";

export const viewport: Viewport = {
  themeColor: "#FAF7F4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: natallyData.seo.title,
    template: `%s | ${natallyData.profile.name}`,
  },
  description: natallyData.seo.description,
  keywords: natallyData.seo.keywords,
  authors: [
    {
      name: natallyData.profile.name,
      url: natallyData.contacts.linkedin.url,
    },
  ],
  creator: natallyData.profile.name,
  publisher: natallyData.profile.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "pt_BR",
    url: "/",
    siteName: natallyData.seo.siteName,
    title: natallyData.seo.ogTitle,
    description: natallyData.seo.ogDescription,
    firstName: natallyData.profile.firstName,
    lastName: natallyData.profile.lastName,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: natallyData.seo.ogTitle,
      },
      {
        url: natallyData.profile.photo.src,
        width: natallyData.profile.photo.width,
        height: natallyData.profile.photo.height,
        alt: natallyData.profile.photo.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: natallyData.seo.ogTitle,
    description: natallyData.seo.ogDescription,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: natallyData.seo.ogTitle,
      },
    ],
  },
  category: "Human Resources & Executive Leadership",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const sameAs = [
    natallyData.contacts.linkedin.url,
    natallyData.contacts.instagram?.url,
  ].filter((url): url is string => Boolean(url));

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: natallyData.profile.name,
    jobTitle: natallyData.profile.currentRole,
    description: natallyData.seo.description,
    url: siteUrl,
    image: `${siteUrl}${natallyData.profile.photo.src}`,
    email: `mailto:${natallyData.contacts.email}`,
    worksFor: {
      "@type": "Organization",
      name: natallyData.profile.currentCompany,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Aracaju",
      addressRegion: "SE",
      addressCountry: "BR",
    },
    alumniOf: natallyData.education.items.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.institution,
    })),
    knowsAbout: natallyData.keyCompetencies,
    sameAs,
  };

  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ivory text-espresso font-sans flex flex-col selection:bg-marsala/15 selection:text-espresso">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
