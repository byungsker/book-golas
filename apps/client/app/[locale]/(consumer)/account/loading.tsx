"use client";

import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { AccountSettingsSection } from "@/_pages/account/ui/AccountSettingsSection";
import { isConsumerLocale } from "@/shared/routing";
import { ConsumerCard } from "@/shared/ui";

function SkeletonBlock({ className }: { className: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none ${className}`} />;
}

export default function AccountLoading() {
  const { locale: rawLocale } = useParams<{ locale: string }>();
  const locale = isConsumerLocale(rawLocale) ? rawLocale : "ko";
  const t = useTranslations("consumer");
  const settings = useTranslations("consumer.accountSettings");
  const aiConsent = useTranslations("consumer.aiConsent");
  const exportData = useTranslations("consumer.export");
  const consent = useTranslations("consumer.consent");

  return (
    <main className="bookgolas-consumer-page min-h-screen bg-[var(--blab-surface-scaffold)] px-4 py-8 text-[var(--blab-text-primary)] sm:px-6 lg:px-8 lg:py-12" data-testid="account-route-loading" data-route-state="pending" aria-busy="true">
      <span className="sr-only" role="status">{settings("loading")}</span>
      <div className="mx-auto max-w-4xl">
        <p className="text-sm font-medium text-[var(--blab-color-primary)]">{t("account.eyebrow")}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{t("account.title")}</h1>
        <p className="mt-3 max-w-2xl break-keep text-sm leading-6 text-[var(--blab-text-tertiary)]">{t("account.description")}</p>

        <section className="mt-8" aria-label={settings("profileTitle")}>
          <AccountSettingsSection locale={locale} />
        </section>

        <section className="mt-8" aria-labelledby="account-ai-consent-title">
          <h2 id="account-ai-consent-title" className="text-xl font-semibold tracking-tight">{aiConsent("title")}</h2>
          <p className="mt-2 max-w-2xl break-keep text-sm leading-6 text-[var(--blab-text-tertiary)]">{aiConsent("description")}</p>
          <div className="mt-4 grid gap-4">
            {(["open_ai", "google_cloud_vision"] as const).map((provider) => (
              <ConsumerCard key={provider} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold">{aiConsent(`providers.${provider}.title`)}</h3>
                  <p className="mt-1 text-sm leading-6 text-[var(--blab-text-tertiary)]">{aiConsent(`providers.${provider}.description`)}</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-3">
                    {[aiConsent("statusLabel"), aiConsent("policyLabel"), aiConsent("receiptLabel")].map((label) => (
                      <div key={label}><p className="text-xs font-semibold text-[var(--blab-text-secondary)]">{label}</p><SkeletonBlock className="mt-2 h-4 w-24 max-w-full" /></div>
                    ))}
                  </div>
                </div>
                <button type="button" disabled className="min-h-11 shrink-0 rounded-xl border border-[var(--blab-glass-border)] px-4 text-sm font-semibold text-[var(--blab-text-secondary)] disabled:opacity-80">
                  {aiConsent("details")}
                </button>
              </ConsumerCard>
            ))}
          </div>
        </section>

        <section className="mt-8" aria-label={exportData("title")}>
          <ConsumerCard>
            <h2 className="text-lg font-semibold">{exportData("title")}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--blab-text-tertiary)]">{exportData("description")}</p>
            <div className="mt-5 grid gap-4">
              {[exportData("yearLabel"), exportData("emailLabel"), exportData("formatLabel")].map((label) => (
                <div key={label}><p className="mb-2 text-sm font-semibold">{label}</p><SkeletonBlock className="h-11 w-full rounded-xl" /></div>
              ))}
              <p className="flex min-h-11 items-center gap-3 rounded-xl border border-[var(--blab-glass-border)] px-4 text-sm font-semibold"><span aria-hidden="true" className="size-4 rounded border border-[var(--blab-glass-border)]" />{exportData("includeImages")}</p>
              <button type="button" disabled className="min-h-11 rounded-xl bg-[var(--blab-color-primary)] px-4 text-sm font-semibold text-white disabled:opacity-80">{exportData("submit")}</button>
            </div>
          </ConsumerCard>
        </section>

        <section className="mt-10" aria-label={consent("title")}>
          <div className="grid gap-4 sm:grid-cols-2">
            {([
              { title: consent("kinds.ai.title"), description: consent("kinds.ai.description") },
              { title: consent("kinds.notifications.title"), description: consent("kinds.notifications.description") },
              { title: consent("kinds.camera.title"), description: consent("kinds.camera.description") },
              { title: consent("kinds.share.title"), description: consent("kinds.share.description") },
              { title: consent("kinds.ocr.title"), description: consent("kinds.ocr.description") },
            ]).map((item) => (
              <ConsumerCard key={item.title}>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-[var(--blab-text-tertiary)]">{item.description}</p>
                <SkeletonBlock className="mt-4 h-11 w-28 rounded-xl" />
                <SkeletonBlock className="mt-3 h-4 w-24 rounded" />
              </ConsumerCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
