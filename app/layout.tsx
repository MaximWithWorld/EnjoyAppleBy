import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import { CITY, DISTRICT, PHONE_E164, SITE_NAME, SITE_URL, TELEGRAM_URL } from "@/lib/site";
import { IPHONE_IPAD_SERVICES, MAC_SERVICES } from "@/lib/services";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const TITLE = "Настройка техники Apple в Бобруйске — EnjoyApple.by";
const DESCRIPTION =
  "Настройка iPhone, iPad и Mac в Бобруйске: Apple ID, сброс пароля, восстановление и перенос данных, переустановка macOS, установка приложений. Удалённо или с выездом к вам.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "настройка iPhone Бобруйск",
    "настройка Apple ID Бобруйск",
    "сброс пароля iPhone Бобруйск",
    "переустановка macOS Бобруйск",
    "ремонт Apple Бобруйск",
    "мастер Apple Бобруйск",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image`,
      telephone: PHONE_E164,
      priceRange: "10–45 BYN",
      sameAs: [TELEGRAM_URL],
      areaServed: [
        { "@type": "City", name: CITY },
        { "@type": "Place", name: DISTRICT },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "10:00",
          closes: "21:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday"],
          opens: "11:00",
          closes: "20:00",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service`,
      serviceType: "Настройка и ремонт техники Apple",
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: { "@type": "City", name: CITY },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Услуги и цены",
        itemListElement: [...IPHONE_IPAD_SERVICES, ...MAC_SERVICES].map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name },
          price: s.price,
          priceCurrency: "BYN",
        })),
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${interTight.variable} h-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-full"
        style={{ fontFamily: "var(--font-inter-tight), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
