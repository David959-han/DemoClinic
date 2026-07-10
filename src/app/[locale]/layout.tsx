import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ToastProvider } from "@/components/ui/Toast";
import { CalendarProvider } from "@/context/CalendarContext";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "DemoClinic — Clinic Management System",
    template: "%s | DemoClinic",
  },
  description: "Multi-tenant SaaS clinic CRM. Patients, appointments, billing — all in one place. Available in Arabic, English, and Uzbek.",
  keywords: ["clinic crm", "medical software", "hospital management", "saas", "arabic clinic", "healthcare system"],
  authors: [{ name: "DemoClinic" }],
  openGraph: {
    title: "DemoClinic — Clinic Management System",
    description: "Multi-tenant SaaS clinic CRM for the Arab world. Patients to payments — everything in one place.",
    type: "website",
    locale: "ar_SA",
    siteName: "DemoClinic",
  },
  twitter: {
    card: "summary_large_image",
    title: "DemoClinic — Clinic Management System",
    description: "Multi-tenant SaaS clinic CRM. Arabic, English, multilingual.",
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
            <CalendarProvider>
              {children}
            </CalendarProvider>
          </ToastProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
