import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { landingLanguageUrls } from "@/shared/config";
import { routing } from "@/shared/config/i18n";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { BlabThemeSync } from "./ui/BlabThemeSync";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const english = locale === "en";
  const title = english
    ? "Bookgolas - Reading Tracker App"
    : "북골라스 - 매일의 독서가 목표가 되는 곳";
  const description = english
    ? "Bookgolas is a reading tracker app for daily book goals, OCR-saved quotes, and AI search across saved highlights and notes."
    : "독서 목표와 진행률을 관리하고, 책 속 문장을 OCR로 저장해 AI 검색으로 다시 찾는 독서 기록 앱입니다.";

  return {
    title: {
      default: title,
      template: english ? "%s | Bookgolas" : "%s | 북골라스",
    },
    description,
    alternates: {
      canonical: landingLanguageUrls[locale as "ko" | "en"],
      languages: landingLanguageUrls,
    },
    openGraph: {
      title,
      url: english ? landingLanguageUrls.en : landingLanguageUrls.ko,
      siteName: english ? "Bookgolas" : "북골라스",
      description: english
        ? "Set reading goals, save book quotes with OCR, and use AI to find your highlights and notes."
        : "독서 목표를 세우고, 책 문장을 OCR로 저장해 하이라이트와 메모를 AI로 다시 찾아보세요.",
      type: "website",
      locale: english ? "en_US" : "ko_KR",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <BlabThemeSync />
      {children}
    </NextIntlClientProvider>
  );
}
