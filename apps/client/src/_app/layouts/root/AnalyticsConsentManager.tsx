"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { ANALYTICS_CONSENT_SETTINGS_EVENT } from "./analytics-consent-event";

type AnalyticsConsent = "granted" | "denied" | null;

type AnalyticsConsentLabels = {
  title: string;
  description: string;
  allow: string;
  reject: string;
  privacyPolicy: string;
};

type AnalyticsConsentManagerProps = {
  measurementId?: string;
  privacyHref: string;
  labels: AnalyticsConsentLabels;
};

const consentStorageKey = "bookgolas.analytics-consent.v1";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function updateAnalyticsConsent(consent: Exclude<AnalyticsConsent, null>) {
  if (typeof window.gtag !== "function") return;

  window.gtag("consent", "update", {
    analytics_storage: consent === "granted" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

export function AnalyticsConsentManager({
  measurementId,
  privacyHref,
  labels,
}: AnalyticsConsentManagerProps) {
  const [consent, setConsent] = useState<AnalyticsConsent>(null);
  const [isReady, setIsReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let storedConsent: AnalyticsConsent = null;
    try {
      const stored = window.localStorage.getItem(consentStorageKey);
      if (stored === "granted" || stored === "denied") storedConsent = stored;
    } catch {
      storedConsent = null;
    }

    setConsent(storedConsent);
    setIsOpen(storedConsent === null);
    setIsReady(true);

    const openSettings = () => setIsOpen(true);
    window.addEventListener(ANALYTICS_CONSENT_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(ANALYTICS_CONSENT_SETTINGS_EVENT, openSettings);
  }, []);

  if (!measurementId) return null;

  function chooseConsent(nextConsent: Exclude<AnalyticsConsent, null>) {
    try {
      window.localStorage.setItem(consentStorageKey, nextConsent);
    } catch {
      setConsent(nextConsent);
    }

    updateAnalyticsConsent(nextConsent);
    setConsent(nextConsent);
    setIsOpen(false);
  }

  const consentScript = `
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){window.dataLayer.push(arguments);};
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('config', ${JSON.stringify(measurementId)}, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
  `;

  return (
    <>
      {isReady && consent === "granted" && (
        <>
          <Script
            id="bookgolas-ga4-config"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{ __html: consentScript }}
          />
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`}
            strategy="afterInteractive"
          />
        </>
      )}
      {isReady && isOpen && (
        <aside
          aria-describedby="bookgolas-analytics-consent-description"
          aria-labelledby="bookgolas-analytics-consent-title"
          className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-2xl rounded-2xl border border-gray-700 bg-[#1c1c1e] p-5 text-gray-100 shadow-2xl"
          aria-modal="true"
          role="dialog"
        >
          <h2 className="text-base font-semibold" id="bookgolas-analytics-consent-title">
            {labels.title}
          </h2>
          <p className="mt-2 text-sm leading-6 text-gray-300" id="bookgolas-analytics-consent-description">
            {labels.description}{" "}
            <a className="text-blue-400 underline underline-offset-2" href={privacyHref}>
              {labels.privacyPolicy}
            </a>
          </p>
          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              className="rounded-xl border border-gray-600 bg-gray-800 px-4 py-2.5 text-sm font-medium text-gray-100 transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              onClick={() => chooseConsent("denied")}
              type="button"
            >
              {labels.reject}
            </button>
            <button
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              onClick={() => chooseConsent("granted")}
              type="button"
            >
              {labels.allow}
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
