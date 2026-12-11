import { getTranslations } from "next-intl/server";

export default async function BookDiscoveryLoading() {
  const t = await getTranslations("consumer");

  return (
    <main className="min-h-[70dvh] px-4 py-12 sm:px-6" aria-busy="true" data-route-state="pending" data-testid="book-discovery-loading">
      <div className="mx-auto max-w-6xl">
        <span className="sr-only" role="status">{t("bookDiscovery.search.loading")}</span>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div aria-hidden="true" className="h-72 animate-pulse rounded-3xl border border-[var(--blab-glass-border)] bg-[var(--blab-glass-fill)] motion-reduce:animate-none" />
          <div aria-hidden="true" className="h-72 animate-pulse rounded-3xl border border-[var(--blab-glass-border)] bg-[var(--blab-glass-fill)] motion-reduce:animate-none" />
        </div>
      </div>
    </main>
  );
}
