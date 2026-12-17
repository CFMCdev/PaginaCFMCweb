import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getContact, getSettings } from "@/lib/tina";
import {
  sanitizeHref,
  sanitizeImageSrc,
  serializeSafeJsonLd,
} from "@/lib/security";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const DEFAULT_TITLE = "CFMC WebCompany SpA";
const DEFAULT_LOGO = "/uploads/cfmc-logo.jpg";
const DEFAULT_DESCRIPTION =
  "Desarrollo de software, soluciones web, aplicaciones y consultoría tecnológica en Talca, Chile.";
const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ||
  "QUtIQ4-A75RaQ1TI0rP_VRV_3lhrs-RrDdGGOjOpgDg";

function getMetadataBase(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const metadataBase = getMetadataBase();

  try {
    const { data } = await getSettings();
    const siteName = data.settings.siteName?.trim() || DEFAULT_TITLE;
    const logoSrc = sanitizeImageSrc(data.settings.logo) ?? DEFAULT_LOGO;
    const title = data.settings.metaTitle?.trim() || siteName;
    const description =
      data.settings.metaDescription?.trim() ||
      data.settings.tagline?.trim() ||
      DEFAULT_DESCRIPTION;

    return {
      metadataBase,
      title,
      description,
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        type: "website",
        locale: "es_CL",
        siteName,
        title,
        description,
        images: [{ url: logoSrc, alt: siteName }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [logoSrc],
      },
      verification: GOOGLE_SITE_VERIFICATION
        ? { google: GOOGLE_SITE_VERIFICATION }
        : undefined,
    };
  } catch {
    return {
      metadataBase,
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        type: "website",
        locale: "es_CL",
        siteName: DEFAULT_TITLE,
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        images: [{ url: DEFAULT_LOGO, alt: DEFAULT_TITLE }],
      },
      twitter: {
        card: "summary_large_image",
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        images: [DEFAULT_LOGO],
      },
      verification: GOOGLE_SITE_VERIFICATION
        ? { google: GOOGLE_SITE_VERIFICATION }
        : undefined,
    };
  }
}

async function getStructuredData(): Promise<Record<string, unknown>> {
  const siteUrl = getMetadataBase()?.toString();

  try {
    const [{ data: settingsData }, { data: contactData }] = await Promise.all([
      getSettings(),
      getContact(),
    ]);

    const socialUrls = (settingsData.settings.social ?? [])
      .map((item) => sanitizeHref(item?.url, ""))
      .filter((url) => url.startsWith("https://") || url.startsWith("http://"));

    return {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: settingsData.settings.siteName?.trim() || DEFAULT_TITLE,
      description:
        settingsData.settings.metaDescription?.trim() ||
        settingsData.settings.tagline?.trim() ||
        DEFAULT_DESCRIPTION,
      ...(siteUrl ? { url: siteUrl } : {}),
      ...(contactData.contact.email
        ? { email: contactData.contact.email.trim() }
        : {}),
      ...(contactData.contact.phone
        ? { telephone: contactData.contact.phone.trim() }
        : {}),
      ...(contactData.contact.address
        ? {
            address: {
              "@type": "PostalAddress",
              streetAddress: contactData.contact.address.trim(),
              addressLocality: "Talca",
              addressRegion: "Región del Maule",
              addressCountry: "CL",
            },
          }
        : {}),
      areaServed: {
        "@type": "Country",
        name: "Chile",
      },
      ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
    };
  } catch {
    return {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      ...(siteUrl ? { url: siteUrl } : {}),
      email: "contactocfmcweb@gmail.com",
      areaServed: {
        "@type": "Country",
        name: "Chile",
      },
    };
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = await getStructuredData();
  const safeJsonLd = serializeSafeJsonLd(structuredData);

  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd }}
        />
        {children}
      </body>
    </html>
  );
}
