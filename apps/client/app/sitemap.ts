import type { MetadataRoute } from "next";
import { landingLanguageUrls } from "@/shared/config";
import { routing } from "@/shared/config/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: landingLanguageUrls[locale],
    alternates: { languages: landingLanguageUrls },
  }));
}
