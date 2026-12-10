"use client";

import { useTranslations } from "next-intl";

export default function ConsumerHomeLoading() {
  const t = useTranslations("consumer");

  return (
    <main className="min-h-[70dvh] px-4 py-12 sm:px-6" aria-busy="true" data-route-state="pending">
      <div className="mx-auto max-w-6xl">
        <span className="sr-only" role="status">{t("states.loading")}</span>
        <div className="mt-8 grid gap-4 md:grid-cols-2" data-testid="home-book-list-skeleton">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              aria-hidden="true"
              className="h-56 animate-pulse rounded-3xl border border-[var(--blab-glass-border)] bg-[var(--blab-glass-fill)] motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
