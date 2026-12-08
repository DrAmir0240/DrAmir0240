import React from "react";
import { notFound } from "next/navigation";
import { getMessages, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { ThemeRegistry } from "@/components/theme/ThemeRegistry";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "@/app/globals.css";

export const metadata = {
  metadataBase: new URL("https://amiromidi.ir"),
  title: "Amirhossein Omidi | Senior Backend Engineer & Systems Architect",
  description:
    "Portfolio of Amirhossein Omidi (امیرحسین امیدی) — Senior Backend Engineer & Systems Architect specializing in Python (Django, FastAPI), Rust, Distributed Systems, Multi-Tenant ERPs, and Agentic AI / MCP.",
  openGraph: {
    images: ["/images/avatar.jpg"],
  },
};

const locales = ["en", "fa"];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale)) notFound();
  setRequestLocale(locale);

  const messages = await getMessages({ locale });
  const isRtl = locale === "fa";

  const navLabels = {
    home: locale === "fa" ? "خانه" : "Home",
    projects: locale === "fa" ? "پروژه‌ها" : "Projects",
    blog: locale === "fa" ? "مقالات" : "Blog",
    admin: locale === "fa" ? "مدیریت" : "CMS Admin",
  };

  return (
    <html
      lang={locale}
      dir={isRtl ? "rtl" : "ltr"}
      data-theme="dark"
      suppressHydrationWarning
    >
      <body className="antialiased min-h-screen selection:bg-rose-600 selection:text-white">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeRegistry locale={locale}>
            <div className="flex flex-col min-h-screen relative overflow-hidden bg-[#070405]">
              <Navbar locale={locale} labels={navLabels} />
              <main className="flex-grow">{children}</main>
              <Footer locale={locale} />
            </div>
          </ThemeRegistry>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
