import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { landingLanguageUrls, publicSiteUrl } from "@/shared/config";
import { routing } from "@/shared/config/i18n";

export { default } from "./ui/ConsumerLandingPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return {
    metadataBase: new URL(publicSiteUrl),
    title: {
      absolute:
        locale === "en"
          ? "Bookgolas - Reading Tracker App"
          : "북골라스 - 매일의 독서가 목표가 되는 곳",
    },
    alternates: {
      canonical: landingLanguageUrls[locale],
      languages: landingLanguageUrls,
    },
  };
}
