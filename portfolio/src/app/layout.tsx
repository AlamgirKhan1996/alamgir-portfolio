import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "../styles/globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alamgir · AI Builder & Founder | Saudi GCC SaaS Developer",
  description:
    "I build AI-powered systems, landing pages, SaaS products, and automation experiences for modern Saudi and GCC businesses. Bilingual Arabic/English. RTL-native.",
  keywords: [
    "AI developer Saudi Arabia",
    "SaaS developer Riyadh",
    "Arabic RTL developer",
    "GCC SaaS",
    "Next.js developer Saudi",
    "AI automation Saudi",
    "مطور تطبيقات السعودية",
    "ذكاء اصطناعي أعمال",
    "تطوير SaaS الخليج",
  ],
  authors: [{ name: "Alamgir", url: "https://alamgir.dev" }],
  creator: "Alamgir",
  publisher: "Alamgir",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_SA",
    url: "https://alamgir.dev",
    title: "Alamgir · AI Builder & Founder | Saudi GCC SaaS Developer",
    description:
      "I build AI-powered systems, SaaS products, and automation experiences for modern Saudi and GCC businesses. Bilingual Arabic/English.",
    siteName: "Alamgir · AI Builder",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Alamgir — AI Builder & Founder, Saudi GCC SaaS Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alamgir · AI Builder & Founder | Saudi GCC",
    description:
      "AI-powered SaaS, automation, and Arabic RTL experiences for GCC businesses.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "your-google-verification-token",
  },
  alternates: {
    canonical: "https://alamgir.dev",
    languages: {
      "en-US": "/en",
      "ar-SA": "/ar",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&family=Tajawal:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0A0A0B" />
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Alamgir",
              url: "https://alamgir.dev",
              jobTitle: "AI Builder & Full-Stack SaaS Developer",
              description:
                "Building AI-powered systems and SaaS products for Saudi and GCC businesses",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Riyadh",
                addressCountry: "SA",
              },
              knowsLanguage: ["en", "ar"],
              sameAs: [
                "https://linkedin.com/in/alamgir",
                "https://github.com/alamgir",
              ],
            }),
          }}
        />
      </head>
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
