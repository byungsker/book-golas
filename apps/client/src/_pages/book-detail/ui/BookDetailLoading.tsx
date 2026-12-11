import Link from "next/link";
import { CalendarDays, Clock3, Info, MoreHorizontal, Target } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ConsumerButton, ConsumerCard } from "@/shared/ui";

function Skeleton({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block animate-pulse rounded-md bg-[var(--blab-glass-fill)] motion-reduce:animate-none ${className}`}
    />
  );
}

export default async function BookDetailLoading({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const [{ locale }, t, reading, goals, detail, timer, notes] = await Promise.all([
    params,
    getTranslations("consumer"),
    getTranslations("consumer.reading"),
    getTranslations("consumer.reading.goals"),
    getTranslations("consumer.bookDetail"),
    getTranslations("consumer.timer"),
    getTranslations("consumer.notesHighlights"),
  ]);

  return (
    <main
      className="bookgolas-consumer-page min-h-dvh bg-[var(--blab-surface-scaffold)] px-4 py-6 text-[var(--blab-text-primary)] sm:px-6 lg:px-8 lg:py-10 xl:px-10"
      aria-busy="true"
      data-route-state="pending"
    >
      <div className="mx-auto w-full max-w-6xl">
        <span className="sr-only" role="status">{t("states.loading")}</span>
        <Link
          href={`/${locale}/library`}
          className="inline-flex min-h-11 items-center rounded-xl text-sm font-medium text-[var(--blab-text-secondary)] underline-offset-4 hover:underline"
        >
          {t("book.backHome")}
        </Link>

        <article className="mt-4">
          <header className="grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-4 rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-4 shadow-[var(--blab-elevation-subtle)] sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6 sm:p-6">
            <Skeleton className="h-[7.5rem] w-20 rounded-2xl sm:h-40 sm:w-28" />
            <div className="min-w-0">
              <Skeleton className="h-8 w-20 rounded-full" />
              <div className="mt-3 flex min-h-[2.4em] flex-col justify-center gap-2 text-xl leading-tight sm:text-2xl lg:text-3xl">
                <Skeleton className="h-[0.8em] w-full max-w-4xl" />
                <Skeleton className="h-[0.8em] w-2/3 max-w-3xl" />
              </div>
              <Skeleton className="mt-2 h-6 w-1/3 min-w-24" />
              <dl className="mt-5 grid max-w-2xl gap-x-8 gap-y-3 border-t border-[var(--blab-glass-border)] pt-4 sm:grid-cols-2">
                {[t("book.startDate"), t("book.targetDate")].map((label) => (
                  <div key={label}>
                    <dt className="text-sm text-[var(--blab-text-tertiary)]">{label}</dt>
                    <dd className="mt-1"><Skeleton className="h-6 w-32" /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </header>

          <section className="mt-7" aria-label={t("book.progressLabel")}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-[var(--blab-text-secondary)]">{reading("progressSummary")}</p>
                <Skeleton className="mt-2 h-7 w-44" />
              </div>
              <div className="text-right">
                <Skeleton className="ml-auto h-5 w-16" />
                <Skeleton className="ml-auto mt-2 h-4 w-10" />
              </div>
            </div>
            <Skeleton className="mb-5 h-2 w-full rounded-full" />

            <div className="rounded-3xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5">
              <div className="flex flex-wrap items-end gap-4">
                <div className="min-w-44 flex-1">
                  <p className="mb-2 text-sm font-medium text-[var(--blab-text-secondary)]">{reading("currentPage")}</p>
                  <div className="flex h-11 items-center rounded-xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface)] px-3">
                    <Skeleton className="h-5 w-12" />
                  </div>
                </div>
                <span className="pb-2 text-sm text-[var(--blab-text-tertiary)]">/ <Skeleton className="inline-block h-4 w-10 align-middle" /></span>
                <ConsumerButton type="button" disabled text={reading("save")} />
              </div>
            </div>

            <section className="mt-5 rounded-3xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-medium text-[var(--blab-text-primary)]">{goals("title")}</h2>
                  <Skeleton className="mt-2 h-5 w-36" />
                </div>
                <div className="flex flex-wrap gap-2">
                  <ConsumerButton type="button" variant="secondary" icon={<Target aria-hidden="true" size={16} />} text={goals("todayOpen")} disabled />
                  <ConsumerButton type="button" variant="secondary" icon={<Target aria-hidden="true" size={16} />} text={goals("scheduleOpen")} disabled />
                  <ConsumerButton type="button" variant="secondary" icon={<CalendarDays aria-hidden="true" size={16} />} text={goals("dateOpen")} disabled />
                </div>
              </div>
            </section>

            <section className="mt-5 rounded-3xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-[var(--blab-text-primary)]">{reading("historyTitle")}</h2>
                <Skeleton className="h-4 w-6" />
              </div>
              <ol className="mt-4 space-y-3" aria-hidden="true">
                {[0, 1, 2].map((row) => (
                  <li key={row} className="flex h-14 items-center justify-between gap-3 rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface)] px-4">
                    <Skeleton className="h-5 w-40" />
                    <Skeleton className="h-4 w-28" />
                  </li>
                ))}
              </ol>
            </section>
          </section>

          <section className="mt-8" aria-label={detail("tabs.label")}>
            <div className="mt-6 flex flex-wrap gap-2">
              <ConsumerButton type="button" variant="secondary" text={detail("overlays.fullTitle.action")} icon={<Info aria-hidden="true" size={16} />} disabled />
              <ConsumerButton type="button" variant="secondary" text={detail("overlays.bookInfo.action")} icon={<Info aria-hidden="true" size={16} />} disabled />
              <ConsumerButton type="button" variant="secondary" text={detail("overlays.management.action")} icon={<MoreHorizontal aria-hidden="true" size={16} />} disabled />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2" role="tablist" aria-label={detail("tabs.label")}>
              {(["detail", "history", "memorable"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={tab === "detail"}
                  disabled
                  className="min-h-11 rounded-xl bg-[var(--blab-glass-fill)] px-3 py-2 text-sm font-semibold text-[var(--blab-text-secondary)] disabled:cursor-wait"
                >
                  {detail(`tabs.${tab}`)}
                </button>
              ))}
            </div>

            <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(20rem,0.85fr)]" role="tabpanel">
              <div className="min-w-0">
                <ConsumerCard className="mt-0">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="w-full">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--blab-color-primary)]">{detail("eyebrow")}</p>
                      <h2 className="mt-2 text-xl font-semibold text-[var(--blab-text-primary)]">{detail("actions.title")}</h2>
                      <Skeleton className="mt-3 h-5 w-3/4" />
                    </div>
                    <Skeleton className="h-7 w-20 shrink-0 rounded-full" />
                  </div>
                  <div className="mt-5 grid min-h-24 gap-3 sm:grid-cols-2" aria-hidden="true">
                    {[0, 1, 2].map((item) => <Skeleton key={item} className="h-11 w-full rounded-xl" />)}
                  </div>
                </ConsumerCard>

                <ConsumerCard className="mt-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[var(--blab-color-primary)]/10 text-[var(--blab-color-primary)]"><Clock3 aria-hidden="true" size={20} /></span>
                      <div>
                        <h2 className="text-base font-semibold text-[var(--blab-text-primary)]">{timer("title")}</h2>
                        <p className="mt-1 text-sm leading-6 text-[var(--blab-text-secondary)]">{timer("description")}</p>
                      </div>
                    </div>
                    <ConsumerButton type="button" disabled text={timer("start")} />
                  </div>
                </ConsumerCard>

                <ConsumerCard className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--blab-color-primary)]">{notes("eyebrow")}</p>
                  <h2 className="mt-2 text-lg font-semibold text-[var(--blab-text-primary)]">{notes("title")}</h2>
                  <p className="mt-2 text-sm leading-6 text-[var(--blab-text-secondary)]">{notes("description")}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(["note", "highlight", "memorable_page"] as const).map((kind) => (
                      <ConsumerButton key={kind} type="button" variant="secondary" text={notes(`create.${kind}`)} disabled />
                    ))}
                  </div>
                  <Skeleton className="mt-5 h-20 w-full rounded-2xl" />
                </ConsumerCard>

                <ConsumerCard className="mt-6">
                  <h2 className="text-base font-semibold text-[var(--blab-text-primary)]">{t("recall.bookTitle")}</h2>
                  <p className="mt-1 text-sm leading-6 text-[var(--blab-text-secondary)]">{t("recall.bookDescription")}</p>
                  <div className="mt-4 flex gap-2">
                    <Skeleton className="h-11 flex-1 rounded-xl" />
                    <Skeleton className="h-11 w-24 rounded-xl" />
                  </div>
                </ConsumerCard>
              </div>

              <ConsumerCard className="mt-0 self-start">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-semibold text-[var(--blab-text-primary)]">{detail("metadata.title")}</h2>
                  <Skeleton className="h-4 w-16" />
                </div>
                <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                  {(["genre", "publisher", "isbn", "price", "createdAt", "updatedAt", "totalReadingTime"] as const).map((field) => (
                    <div key={field}>
                      <dt className="text-[var(--blab-text-tertiary)]">{detail(`metadata.${field}`)}</dt>
                      <dd className="mt-1"><Skeleton className="h-5 w-3/4" /></dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 border-t border-[var(--blab-glass-border)] pt-5">
                  <h3 className="text-base font-semibold text-[var(--blab-text-primary)]">{detail("review.title")}</h3>
                  <Skeleton className="mt-3 h-4 w-full" />
                  <Skeleton className="mt-2 h-4 w-4/5" />
                  <div className="mt-3 flex flex-wrap gap-4">
                    <ConsumerButton type="button" variant="secondary" text={detail("review.edit")} disabled />
                    <ConsumerButton type="button" variant="secondary" text={detail("review.editLink")} disabled />
                  </div>
                </div>
              </ConsumerCard>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
