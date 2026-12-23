import type { Metadata, ResolvingMetadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getCurrentConsumerUser } from "@/shared/auth/index.server";
import { landingLanguageUrls, publicSiteUrl } from "@/shared/config";
import { getConsumerPath, isConsumerLocale } from "@/shared/routing";
import { runtimeSeoMetadata } from "@/shared/seo";
import ConsumerLandingPage from "./ui/ConsumerLandingPage";

type ConsumerLandingRouteProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(
  { params }: ConsumerLandingRouteProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale } = await params;
  if (!isConsumerLocale(locale)) notFound();

  const { openGraph } = await parent;
  const english = locale === "en";
  const canonical = landingLanguageUrls[locale];
  const image = {
    url: `${publicSiteUrl}/logo-bookgolas.png`,
    width: 600,
    height: 600,
    type: "image/png",
    alt: english ? "BookGolas app icon" : "북골라스 앱 아이콘",
  };

  return runtimeSeoMetadata(english ? "/en" : "/", {
    metadataBase: new URL(publicSiteUrl),
    title: {
      absolute:
        locale === "en"
          ? "Bookgolas - Reading Tracker App"
          : "북골라스 - 매일의 독서가 목표가 되는 곳",
    },
    alternates: { canonical, languages: landingLanguageUrls },
    openGraph: {
      title: openGraph?.title?.absolute,
      description: openGraph?.description ?? undefined,
      type: "website",
      siteName: english ? "Bookgolas" : "북골라스",
      url: canonical,
      locale: english ? "en_US" : "ko_KR",
      alternateLocale: english ? "ko_KR" : "en_US",
      images: [image],
    },
    twitter: {
      card: "summary",
      images: [{ url: image.url, alt: image.alt }],
    },
  });
}

export default async function ConsumerLandingRoutePage({ params }: ConsumerLandingRouteProps) {
  const { locale } = await params;
  if (!isConsumerLocale(locale)) notFound();

  const { user } = await getCurrentConsumerUser();
  if (user) redirect(getConsumerPath(locale, "/home"));

  return <ConsumerLandingPage />;
}
