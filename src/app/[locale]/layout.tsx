import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ToastProvider } from "@/components/ui/Toast";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "DemoClinic — Klinika Boshqaruv Tizimi",
    template: "%s | DemoClinic",
  },
  description: "Zamonaviy multi-tenant SaaS klinika CRM tizimi. Bemorlar, navbatlar, to'lovlar — hamma narsa bir joyda. 3 tilda: O'zbekcha, English, Arabic.",
  keywords: ["clinic crm", "medical software", "klinika tizimi", "hospital management", "saas"],
  authors: [{ name: "DemoClinic" }],
  openGraph: {
    title: "DemoClinic — Klinika Boshqaruv Tizimi",
    description: "Zamonaviy multi-tenant SaaS klinika CRM. Bemorlardan to'lovgacha hamma narsa bir joyda.",
    type: "website",
    locale: "uz_UZ",
    siteName: "DemoClinic",
  },
  twitter: {
    card: "summary_large_image",
    title: "DemoClinic — Klinika Boshqaruv Tizimi",
    description: "Zamonaviy multi-tenant SaaS klinika CRM.",
  },
  robots: { index: true, follow: true },
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "uz" | "en" | "ar")) {
    notFound();
  }

  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <ToastProvider>
            {children}
          </ToastProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
