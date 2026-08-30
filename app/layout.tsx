import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Настройка техники Apple в Бобруйске — EnjoyApple.by",
  description:
    "Настройка iPhone, iPad и Mac в Бобруйске: Apple ID, сброс пароля, восстановление и перенос данных, переустановка macOS, установка приложений. Удалённо или с выездом к вам.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      name: "EnjoyApple.by",
      image: "https://enjoyapple.by/og.png",
      telephone: "+375257788703",
      areaServed: {
        "@type": "City",
        name: "Бобруйск",
      },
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
      url: "https://enjoyapple.by",
    },
    {
      "@type": "Service",
      serviceType: "Настройка и ремонт техники Apple",
      provider: {
        "@type": "LocalBusiness",
        name: "EnjoyApple.by",
      },
      areaServed: {
        "@type": "City",
        name: "Бобруйск",
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "BYN",
        lowPrice: "10",
        highPrice: "45",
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
