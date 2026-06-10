import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fitness Trainer Template - сайт персонального тренера",
  description:
    "Коммерческий шаблон сайта-визитки для фитнес-тренера: услуги, тарифы, отзывы, результаты и заявка через WhatsApp.",
  keywords:
    "фитнес тренер, персональные тренировки, сайт тренера, тренер онлайн, фитнес услуги",
  openGraph: {
    title: "Fitness Trainer Template",
    description: "Сайт-визитка персонального тренера.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased">{children}</body>
    </html>
  );
}
