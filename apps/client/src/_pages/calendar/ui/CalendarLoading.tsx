"use client";

import { useTranslations } from "next-intl";
import { currentCalendarMonth } from "@/shared/api/contracts";
import { getCalendarGridDays } from "../model/calendar-data";

export default function CalendarLoading() {
  const t = useTranslations("consumer");
  const current = currentCalendarMonth();
  const gridDays = getCalendarGridDays(current.year, current.month);

  return (
    <main className="bookgolas-consumer-page min-h-[70dvh] bg-[var(--blab-surface-scaffold)] px-4 py-8 text-[var(--blab-text-primary)] sm:px-6 lg:px-8 lg:py-12" aria-busy="true" data-route-state="pending" data-testid="calendar-loading">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="h-4 w-28 animate-pulse rounded bg-[var(--blab-glass-fill)]" aria-hidden="true" />
            <h1 className="sr-only">{t("calendar.title")}</h1>
            <p className="mt-3 h-9 w-52 animate-pulse rounded-lg bg-[var(--blab-glass-fill)]" aria-hidden="true" />
            <p className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-[var(--blab-glass-fill)]" aria-hidden="true" />
          </div>
          <p className="sr-only">{t("calendar.loading")}</p>
          <div className="h-16 w-36 animate-pulse rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)]" aria-hidden="true" />
        </header>
        <section className="mt-8 rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-4 sm:p-6" aria-hidden="true">
          <div className="flex items-center justify-between">
            <div className="h-11 w-56 animate-pulse rounded-xl bg-[var(--blab-glass-fill)]" />
            <div className="grid gap-2 justify-items-end">
              <div className="h-8 w-20 animate-pulse rounded bg-[var(--blab-glass-fill)]" />
              <div className="h-3 w-24 animate-pulse rounded bg-[var(--blab-glass-fill)]" />
            </div>
          </div>
          <div className="mt-5 flex gap-2">
            {Array.from({ length: 3 }, (_, index) => <div key={index} className="h-11 w-20 animate-pulse rounded-full bg-[var(--blab-glass-fill)]" />)}
          </div>
          <div className="mt-5 grid grid-cols-7 gap-1 sm:gap-2">
            {gridDays.map((day) => <div key={day} className="min-h-16 animate-pulse rounded-xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-scaffold)] sm:min-h-28 sm:rounded-2xl" />)}
          </div>
        </section>
      </div>
    </main>
  );
}
