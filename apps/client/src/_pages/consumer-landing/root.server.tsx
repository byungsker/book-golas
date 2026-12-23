import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { landingLanguageUrls, publicSiteUrl } from "@/shared/config";
import { runtimeSeoMetadata } from "@/shared/seo";
import ConsumerLandingPage from "./ui/ConsumerLandingPage";

const title = "북골라스 - 매일의 독서가 목표가 되는 곳";
const description =
  "독서 목표와 진행률을 관리하고, 책 속 문장을 OCR로 저장해 AI 검색으로 다시 찾는 독서 기록 앱입니다.";

export async function generateRootMetadata(): Promise<Metadata> {
  return runtimeSeoMetadata("/", {
    metadataBase: new URL(publicSiteUrl),
    applicationName: "북골라스",
    title: { absolute: title },
    description,
    alternates: {
      canonical: landingLanguageUrls.ko,
      languages: landingLanguageUrls,
    },
    openGraph: {
      type: "website",
      title,
      description,
      siteName: "북골라스",
      url: landingLanguageUrls.ko,
      locale: "ko_KR",
    },
  });
}

export default async function RootLandingPage() {
  const messages = await getMessages();
  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${publicSiteUrl}/#website`,
    name: "북골라스",
    alternateName: "Bookgolas",
    url: landingLanguageUrls.ko,
    inLanguage: ["ko-KR", "en-US"],
  };

  return (
    <>
      <script
        id="bookgolas-website-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteData).replace(/</g, "\\u003c"),
        }}
      />
      <NextIntlClientProvider messages={messages}>
        <ConsumerLandingPage />
      </NextIntlClientProvider>
    </>
  );
}
