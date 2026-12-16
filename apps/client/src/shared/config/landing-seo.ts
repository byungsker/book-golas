import { routing } from "./i18n/routing";

export const publicSiteUrl = "https://bookgolas.byungsker.com";

export const landingLanguageUrls = {
  ko: `${publicSiteUrl}/`,
  en: `${publicSiteUrl}/en`,
  "x-default": `${publicSiteUrl}/`,
} satisfies Record<(typeof routing.locales)[number] | "x-default", string>;
