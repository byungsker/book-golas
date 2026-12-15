"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __bookgolasAnalyticsLoaded?: boolean;
};

const publicPaths = new Set([
  "/ko",
  "/en",
  "/ko/privacy",
  "/en/privacy",
  "/ko/terms",
  "/en/terms",
  "/ko/support",
  "/en/support",
]);

export function AnalyticsConsentManager({ measurementId }: { measurementId?: string }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!measurementId || !pathname || !publicPaths.has(pathname)) return;

    const privacySignals = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (privacySignals.globalPrivacyControl === true || privacySignals.doNotTrack === "1") return;

    const analyticsWindow = window as AnalyticsWindow;
    analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
    analyticsWindow.gtag = analyticsWindow.gtag || function gtag(...args: unknown[]) {
      analyticsWindow.dataLayer?.push(args);
    };

    if (!analyticsWindow.__bookgolasAnalyticsLoaded) {
      analyticsWindow.__bookgolasAnalyticsLoaded = true;
      analyticsWindow.gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      analyticsWindow.gtag("js", new Date());
      analyticsWindow.gtag("config", measurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      document.head.appendChild(script);
    }

    analyticsWindow.gtag("event", "page_view", {
      page_title: document.title,
      page_location: `${window.location.origin}${pathname}`,
      page_referrer: document.referrer ? new URL(document.referrer).origin : "",
    });
  }, [measurementId, pathname]);

  return null;
}
