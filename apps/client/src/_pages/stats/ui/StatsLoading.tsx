"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flame,
  Flag,
  Share2,
  Target,
} from "lucide-react";
import { CHARTS_GOALS_TIME_ZONE, type ReadingAnalyticsRequest, type ReadingAnalyticsTab } from "../api/reading-analytics-contracts";
import type { ConsumerLocale } from "@/shared/routing";

function formatDay(day: string, locale: ConsumerLocale): string {
  return new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(`${day}T12:00:00Z`));
}

function getPeriodLabel(request: ReadingAnalyticsRequest, locale: ConsumerLocale): string {
  if (request.view === "annual") return String(request.year);
  if (request.view === "monthly" && request.month) {
    return new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-US", {
      timeZone: "UTC",
      year: "numeric",
      month: "long",
    }).format(new Date(Date.UTC(request.year, request.month - 1, 15, 12)));
  }
  if (request.view === "weekly" && request.weekStart) {
    const end = new Date(`${request.weekStart}T12:00:00Z`);
    end.setUTCDate(end.getUTCDate() + 6);
    return `${formatDay(request.weekStart, locale)} – ${formatDay(end.toISOString().slice(0, 10), locale)}`;
  }
  if (request.view === "custom" && request.customStart && request.customEnd) {
    return `${formatDay(request.customStart, locale)} – ${formatDay(request.customEnd, locale)}`;
  }
  return String(request.year);
}

function MetricSkeleton({ label, icon }: { label: string; icon: ReactNode }) {
  return (
    <article className="rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-4">
      <div className="flex items-center gap-2 text-sm text-[var(--blab-text-tertiary)]">{icon}<span>{label}</span></div>
      <div aria-hidden="true" className="mt-3 h-7 w-24 animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none" />
      <div aria-hidden="true" className="mt-2 h-3 w-32 max-w-full animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none" />
    </article>
  );
}

export default function StatsLoading({
  locale,
  request,
  initialTab,
}: {
  locale: ConsumerLocale;
  request: ReadingAnalyticsRequest;
  initialTab: ReadingAnalyticsTab;
}) {
  const t = useTranslations("consumer");
  const periodLabel = getPeriodLabel(request, locale);
  const skeleton = "animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none";

  return (
    <main
      className="bookgolas-consumer-page min-h-[70dvh] bg-[var(--blab-surface-scaffold)] px-4 py-8 text-[var(--blab-text-primary)] sm:px-6 lg:px-8 lg:py-12"
      data-testid="stats-loading"
      data-route-state="pending"
      aria-busy="true"
    >
      <div className="mx-auto max-w-6xl">
        <span className="sr-only" role="status">{t("stats.loading")}</span>
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-[var(--blab-color-primary)]"><BarChart3 aria-hidden="true" size={17} />{t("stats.eyebrow")}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl" data-testid="stats-title">{t("stats.title")}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--blab-text-tertiary)]">{t("stats.description")}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--blab-glass-border)] px-4 py-2 text-sm font-semibold text-[var(--blab-text-secondary)] disabled:cursor-wait disabled:opacity-80" data-testid="stats-goal-open"><Target aria-hidden="true" size={17} />{t("stats.goal.set")}</button>
            <button type="button" disabled className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white disabled:cursor-wait disabled:opacity-80" data-testid="stats-share-button"><Share2 aria-hidden="true" size={17} />{t("stats.share")}</button>
          </div>
        </header>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] px-4 py-3 text-sm text-[var(--blab-text-secondary)]" data-testid="stats-timezone">
          <span><span className="mr-2 text-xs uppercase tracking-[0.16em] text-[var(--blab-text-tertiary)]">{t("stats.timezoneLabel")}</span>{CHARTS_GOALS_TIME_ZONE}</span>
          <span data-testid="stats-period-label">{periodLabel}</span>
        </div>

        <section className="mt-6 rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-4 shadow-[var(--blab-elevation-surface)] sm:p-6" data-testid="stats-controls">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label={t("stats.views.label")} data-testid="stats-periods">
              {(["annual", "monthly", "weekly", "custom"] as const).map((view) => (
                <button key={view} type="button" disabled aria-pressed={request.view === view} className={`min-h-11 rounded-full border px-4 py-2 text-sm font-medium disabled:cursor-wait ${request.view === view ? "border-[var(--blab-color-primary)] bg-[var(--blab-color-primary)] text-white" : "border-[var(--blab-glass-border)] text-[var(--blab-text-secondary)]"}`} data-testid={`stats-period-${view}`}>
                  {t(`stats.views.${view}`)}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("stats.status.label")} data-testid="stats-status-filter">
              {(["all", "reading", "completed"] as const).map((status) => (
                <button key={status} type="button" disabled aria-pressed={request.status === status} className={`min-h-11 rounded-xl px-3 py-2 text-sm disabled:cursor-wait ${request.status === status ? "bg-[var(--blab-glass-fill)] font-semibold text-[var(--blab-color-primary)]" : "text-[var(--blab-text-tertiary)]"}`} data-testid={`stats-status-${status}`}>
                  {t(`stats.status.${status}`)}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5 flex items-center justify-center gap-3" data-testid="stats-period-navigation">
            {request.view !== "custom" ? <button type="button" disabled className="grid min-h-11 min-w-11 place-items-center rounded-xl border border-[var(--blab-glass-border)] disabled:cursor-wait" aria-label={t("stats.period.previous")} data-testid="stats-period-previous"><ChevronLeft aria-hidden="true" size={19} /></button> : null}
            <span className="min-w-40 text-center text-lg font-semibold" data-testid="stats-period-title">{periodLabel}</span>
            {request.view !== "custom" ? <button type="button" disabled className="grid min-h-11 min-w-11 place-items-center rounded-xl border border-[var(--blab-glass-border)] disabled:cursor-wait" aria-label={t("stats.period.next")} data-testid="stats-period-next"><ChevronRight aria-hidden="true" size={19} /></button> : null}
            {request.view === "custom" ? <button type="button" disabled className="min-h-11 rounded-xl border border-[var(--blab-glass-border)] px-4 py-2 text-sm font-medium disabled:cursor-wait" data-testid="stats-custom-clear">{t("stats.period.clear")}</button> : null}
          </div>
        </section>

        <div className="mt-6 flex flex-wrap gap-2 border-b border-[var(--blab-glass-border)]" role="tablist" aria-label={t("stats.tabs.label")} data-testid="stats-tabs">
          {(["overview", "analysis", "activity"] as const).map((item) => (
            <button key={item} type="button" role="tab" disabled aria-selected={initialTab === item} className={`min-h-12 border-b-2 px-4 text-sm font-semibold disabled:cursor-wait ${initialTab === item ? "border-[var(--blab-color-primary)] text-[var(--blab-color-primary)]" : "border-transparent text-[var(--blab-text-tertiary)]"}`} data-testid={`stats-tab-${item}`}>
              {t(`stats.tabs.${item}`)}
            </button>
          ))}
        </div>

        <section className="mt-6" aria-label={t(`stats.tabs.${initialTab}`)}>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" data-testid="stats-metrics">
            <MetricSkeleton label={t("stats.metrics.pagesRead")} icon={<BarChart3 aria-hidden="true" size={17} />} />
            <MetricSkeleton label={t("stats.metrics.readingTime")} icon={<Clock3 aria-hidden="true" size={17} />} />
            <MetricSkeleton label={t("stats.metrics.streak")} icon={<Flame aria-hidden="true" size={17} />} />
            <MetricSkeleton label={t("stats.metrics.completionRate")} icon={<CheckCircle2 aria-hidden="true" size={17} />} />
          </div>

          <article className="mt-4 rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5 sm:p-6" data-testid="stats-goal-card">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--blab-color-primary)]/10 text-[var(--blab-color-primary)]"><Flag aria-hidden="true" size={22} /></span><div><p className="text-sm font-medium text-[var(--blab-color-primary)]">{request.year}</p><h2 className="mt-1 text-xl font-semibold">{t("stats.goal.title")}</h2></div></div>
              <button type="button" disabled className="min-h-11 rounded-xl border border-[var(--blab-glass-border)] px-4 py-2 text-sm font-semibold disabled:cursor-wait" data-testid="stats-goal-edit">{t("stats.goal.set")}</button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[t("stats.goal.completed"), t("stats.goal.remaining"), t("stats.goal.daysLeft")].map((label) => <div key={label}><p className="text-xs text-[var(--blab-text-tertiary)]">{label}</p><div aria-hidden="true" className={`${skeleton} mt-2 h-7 w-20`} /></div>)}
            </div>
            <div aria-hidden="true" className={`${skeleton} mt-5 h-3 w-full rounded-full`} />
          </article>

          {initialTab === "overview" ? (
            <article className="mt-4 rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5 sm:p-6" data-testid="stats-period-chart">
              <div className="flex items-center justify-between gap-3"><div><p className="text-sm font-medium text-[var(--blab-color-primary)]">{t("stats.activity.seriesTitle")}</p><h2 className="mt-1 text-xl font-semibold">{periodLabel}</h2></div><CalendarDays aria-hidden="true" className="text-[var(--blab-color-primary)]" size={22} /></div>
              <div className="mt-6 grid gap-2" aria-hidden="true">{Array.from({ length: 8 }, (_, index) => <div key={index} className="grid grid-cols-[5rem_minmax(0,1fr)_4rem] items-center gap-3"><span className={`${skeleton} h-3 w-14`} /><span className={`${skeleton} h-3 w-full rounded-full`} /><span className={`${skeleton} h-3 w-10`} /></div>)}</div>
            </article>
          ) : initialTab === "analysis" ? (
            <div className="mt-4 grid gap-4 lg:grid-cols-2" data-testid="stats-analysis-content">
              <article className="rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5 sm:p-6" data-testid="stats-completion-card">
                <div className="flex items-center gap-3"><CheckCircle2 className="text-[var(--blab-color-primary)]" size={22} /><div><h2 className="text-xl font-semibold">{t("stats.analysis.completionTitle")}</h2><p className="mt-1 text-sm text-[var(--blab-text-tertiary)]">{t("stats.analysis.completionDescription")}</p></div></div>
                <div className="mt-6 grid grid-cols-2 gap-3">{[t("stats.metrics.started"), t("stats.metrics.completed"), t("stats.metrics.inProgress"), t("stats.metrics.abandoned")].map((label) => <div key={label} className="rounded-xl bg-[var(--blab-glass-fill)] p-3"><p className="text-xs text-[var(--blab-text-tertiary)]">{label}</p><div aria-hidden="true" className={`${skeleton} mt-2 h-6 w-12`} /></div>)}</div>
              </article>
              <article className="rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5 sm:p-6" data-testid="stats-genre-card">
                <h2 className="text-xl font-semibold">{t("stats.analysis.genreTitle")}</h2>
                <div className="mt-5 space-y-4" aria-hidden="true">{Array.from({ length: 4 }, (_, index) => <div key={index}><div className="flex justify-between gap-3"><span className={`${skeleton} h-4 w-24`} /><span className={`${skeleton} h-4 w-8`} /></div><div className={`${skeleton} mt-2 h-2 w-full rounded-full`} /></div>)}</div>
              </article>
              <article className="rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5 sm:p-6 lg:col-span-2" data-testid="stats-monthly-books">
                <h2 className="text-xl font-semibold">{t("stats.analysis.monthlyTitle")}</h2>
                <div className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-6 lg:grid-cols-12">{Array.from({ length: 12 }, (_, index) => <div key={index} className="grid gap-2 text-center text-xs"><div className="flex h-32 items-end justify-center rounded-xl bg-[var(--blab-glass-fill)] p-1"><span aria-hidden="true" className={`${skeleton} h-2/3 w-full rounded-lg`} /></div><span className="text-[var(--blab-text-tertiary)]">{t("stats.analysis.month", { month: index + 1 })}</span><span aria-hidden="true" className={`${skeleton} mx-auto h-3 w-6`} /></div>)}</div>
              </article>
            </div>
          ) : (
            <div className="mt-4 grid gap-4" data-testid="stats-activity-content">
              <article className="rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5 sm:p-6" data-testid="stats-heatmap">
                <div className="flex items-start justify-between gap-4"><div><h2 className="text-xl font-semibold">{t("stats.activity.heatmapTitle", { year: request.year })}</h2><p className="mt-1 text-sm text-[var(--blab-text-tertiary)]">{t("stats.activity.heatmapDescription")}</p></div><Flame className="text-[var(--blab-color-primary)]" size={22} /></div>
                <div className="mt-5 overflow-x-auto pb-2"><div className="grid auto-cols-[0.75rem] grid-flow-col grid-rows-7 gap-1" aria-hidden="true">{Array.from({ length: 364 }, (_, index) => <span key={index} className={`${skeleton} h-3 w-3 rounded-sm`} />)}</div></div>
                <div className="mt-4 flex items-center justify-end gap-2 text-xs text-[var(--blab-text-tertiary)]"><span>{t("stats.activity.legendLess")}</span><span className="h-3 w-3 rounded-sm bg-[var(--blab-glass-fill)]" /><span className="h-3 w-3 rounded-sm bg-emerald-300/60" /><span className="h-3 w-3 rounded-sm bg-emerald-500" /><span>{t("stats.activity.legendMore")}</span></div>
              </article>
              <article className="rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5 sm:p-6" data-testid="stats-activity-series">
                <h2 className="text-xl font-semibold">{t("stats.activity.seriesTitle")}</h2>
                <div className="mt-4 divide-y divide-[var(--blab-glass-border)]" aria-hidden="true">{Array.from({ length: 6 }, (_, index) => <div key={index} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 py-3"><span className={`${skeleton} h-4 w-28`} /><span className={`${skeleton} h-4 w-20`} /><span className={`${skeleton} h-4 w-12`} /></div>)}</div>
              </article>
            </div>
          )}
        </section>

        <article id="stats-share-card" className="mt-6 rounded-[var(--blab-radius-card)] border border-[var(--blab-color-primary)]/30 bg-[linear-gradient(135deg,var(--blab-surface-card),var(--blab-color-primary)/10)] p-5 sm:p-6" data-testid="stats-share-card">
          <div className="flex items-center gap-3"><Share2 className="text-[var(--blab-color-primary)]" size={22} /><div><h2 className="text-lg font-semibold">{t("stats.shareCardTitle")}</h2><p className="mt-1 text-sm text-[var(--blab-text-tertiary)]">{t("stats.shareCardDescription")}</p></div></div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{[t("stats.metrics.pagesRead"), t("stats.metrics.completed"), t("stats.metrics.activeDays"), t("stats.metrics.streak")].map((label) => <div key={label}><p className="text-xs text-[var(--blab-text-tertiary)]">{label}</p><div aria-hidden="true" className={`${skeleton} mt-2 h-6 w-16`} /></div>)}</div>
        </article>
      </div>
    </main>
  );
}
