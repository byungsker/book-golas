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
    alternates: {
      canonical: landingLanguageUrls[locale],
      languages: landingLanguageUrls,
    },
  };
}
