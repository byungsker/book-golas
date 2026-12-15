import { routing } from "./i18n/routing";

export const publicSiteUrl = "https://bookgolas.byungsker.com";

export const landingLanguageUrls = {
  ko: `${publicSiteUrl}/ko`,
  en: `${publicSiteUrl}/en`,
  "x-default": `${publicSiteUrl}/${routing.defaultLocale}`,
} satisfies Record<(typeof routing.locales)[number] | "x-default", string>;
