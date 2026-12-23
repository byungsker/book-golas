import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { landingLanguageUrls, publicSiteUrl } from "@/shared/config";
import { routing } from "@/shared/config/i18n";
import { runtimeSeoMetadata } from "@/shared/seo";

export { default } from "./ui/ConsumerLandingPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const title = locale === "en"
    ? "Bookgolas - Reading Tracker App"
    : "북골라스 - 매일의 독서가 목표가 되는 곳";

  return runtimeSeoMetadata(locale === "en" ? "/en" : "/", {
    metadataBase: new URL(publicSiteUrl),
    title: { absolute: title },
    description: locale === "en"
      ? "Bookgolas is a reading tracker app for setting goals, tracking progress, saving passages, and finding them with AI search."
      : "독서 목표와 진행률을 관리하고, 책 속 문장을 OCR로 저장해 AI 검색으로 다시 찾는 독서 기록 앱입니다.",
    alternates: {
      canonical: landingLanguageUrls[locale],
      languages: landingLanguageUrls,
    },
  });
}
