import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { isConsumerLocale } from "@/shared/routing";
import SwaggerReference from "./SwaggerReference";

type ApiDocsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateApiDocsMetadata({ params }: ApiDocsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isConsumerLocale(locale)) return {};

  const t = await getTranslations({ locale, namespace: "apiDocs" });
  return { title: t("title"), description: t("description") };
}

export default async function ApiDocsPage({ params }: ApiDocsPageProps) {
  const { locale } = await params;
  if (!isConsumerLocale(locale)) notFound();

  const t = await getTranslations({ locale, namespace: "apiDocs" });

  return (
    <main className="min-h-screen bg-[var(--blab-surface-scaffold)] px-4 py-10 text-[var(--blab-text-primary)] sm:px-6 lg:py-14">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t("title")}</h1>
            <p className="mt-3 text-base leading-7 text-[var(--blab-text-secondary)]">
              {t("description")}
            </p>
            <p className="mt-3 text-sm leading-6 text-[var(--blab-text-tertiary)]">
              {t("scope")}
            </p>
          </div>
          <a
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[var(--blab-color-primary)] px-5 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)] focus-visible:ring-offset-2"
            download="bookgolas-agent-api-openapi.yaml"
            href="/api/openapi"
          >
            {t("download")}
          </a>
        </header>
        <p className="mb-4 rounded-xl border border-[var(--blab-glass-border)] bg-[var(--blab-glass-fill)] px-4 py-3 text-sm leading-6 text-[var(--blab-text-secondary)]">
          {t("executionDisabled")}
        </p>
        <section
          aria-label="OpenAPI reference"
          className="overflow-hidden rounded-2xl bg-white p-4 text-slate-900 shadow-xl shadow-black/10 sm:p-6"
        >
          <SwaggerReference />
        </section>
      </div>
    </main>
  );
}
