"use client";

import { ANALYTICS_CONSENT_SETTINGS_EVENT } from "./analytics-consent-event";

export function AnalyticsConsentSettingsButton({ label }: { label: string }) {
  return (
    <button
      className="rounded-xl border border-blue-500/40 px-4 py-2 text-sm font-medium text-blue-300 transition hover:bg-blue-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
      onClick={() => window.dispatchEvent(new Event(ANALYTICS_CONSENT_SETTINGS_EVENT))}
      type="button"
    >
      {label}
    </button>
  );
}
