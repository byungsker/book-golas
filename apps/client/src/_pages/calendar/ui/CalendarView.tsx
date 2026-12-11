"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  BookOpen,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  PauseCircle,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  CALENDAR_TIME_ZONE,
  calendarDateFromDayKey,
  calendarDayKeyFromDate,
} from "@/shared/api/contracts";
import {
  CalendarDataSchema,
  CalendarFilterSchema,
  type CalendarData,
  type CalendarDay,
  type CalendarFilter,
  type CalendarBookDay,
} from "../api/calendar-contracts";
import { getCalendarGridDays } from "../model/calendar-data";
import type { ConsumerLocale } from "@/shared/routing";
import { useAccessibleModal } from "@/shared/ui";
import { CONSUMER_QUERY_STALE_TIME, queryConsumerApi, consumerQueryKeys } from "@/shared/api";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/primitives";
import { ConsumerCard, ConsumerErrorState } from "@/shared/ui";

function monthValue(year: number, month: number): string {
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}`;
}

function monthFromValue(value: string): { year: number; month: number } | null {
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  if (year < 2000 || year > 2100 || month < 1 || month > 12) return null;
  return { year, month };
}

function moveMonth(year: number, month: number, amount: number): { year: number; month: number } {
  const next = new Date(Date.UTC(year, month - 1 + amount, 1, 12));
  return { year: next.getUTCFullYear(), month: next.getUTCMonth() + 1 };
}

function formatDay(day: string, locale: string, options: Intl.DateTimeFormatOptions = {}): string {
  return new Intl.DateTimeFormat(locale, {
    timeZone: CALENDAR_TIME_ZONE,
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options,
  }).format(calendarDateFromDayKey(day));
}

function formatEventTime(value: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    timeZone: CALENDAR_TIME_ZONE,
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function formatDuration(seconds: number, locale: string): string {
  if (seconds <= 0) return new Intl.NumberFormat(locale).format(0);
  const minutes = Math.round(seconds / 60);
  return new Intl.NumberFormat(locale).format(minutes);
}

function statusIcon(status: CalendarBookDay["status"]) {
  if (status === "completed") return <CheckCircle2 aria-hidden="true" size={14} />;
  if (status === "will_retry") return <PauseCircle aria-hidden="true" size={14} />;
  if (status === "planned") return <CalendarClock aria-hidden="true" size={14} />;
  return <BookOpen aria-hidden="true" size={14} />;
}

function CalendarDayCell({
  day,
  currentMonth,
  today,
  data,
  onSelect,
  locale,
  t,
}: {
  day: string;
  currentMonth: string;
  today: string;
  data: CalendarDay | undefined;
  onSelect: (day: CalendarDay) => void;
  locale: ConsumerLocale;
  t: ReturnType<typeof useTranslations<"consumer">>;
}) {
  const isOutside = !day.startsWith(`${currentMonth}-`);
  const isToday = day === today;
  const hasActivity = Boolean(data);
  return (
    <button
      type="button"
      disabled={!data}
      onClick={() => data && onSelect(data)}
      className={`group relative min-h-16 min-w-0 rounded-xl border p-1 text-left transition sm:min-h-28 sm:rounded-2xl sm:p-2 ${
        isToday
          ? "border-[var(--blab-color-primary)] bg-[var(--blab-color-primary)]/10"
          : "border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)]"
      } ${data ? "hover:-translate-y-0.5 hover:border-[var(--blab-color-primary)] hover:shadow-[var(--blab-elevation-surface)]" : "cursor-default"} ${isOutside ? "opacity-45" : ""}`}
      aria-label={
        data
          ? t("calendar.dayWithActivity", {
              date: formatDay(day, locale),
              count: data.books.length,
            })
          : t("calendar.dayWithoutActivity", { date: formatDay(day, locale) })
      }
      data-testid={`calendar-day-${day}`}
      data-calendar-has-activity={hasActivity ? "true" : "false"}
      data-calendar-book-count={data?.books.length ?? 0}
      data-calendar-today={isToday ? "true" : "false"}
    >
      <span className={`text-sm font-semibold ${isToday ? "text-[var(--blab-color-primary)]" : "text-[var(--blab-text-primary)]"}`}>
        {Number(day.slice(-2))}
      </span>
      {data ? (
        <span className="mt-2 flex min-w-0 items-center justify-center rounded-lg bg-[var(--blab-glass-fill)] p-1 text-[var(--blab-text-secondary)] sm:mt-3 sm:justify-start sm:gap-2 sm:rounded-xl sm:px-2 sm:py-2">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[var(--blab-color-primary)]/15 text-[var(--blab-color-primary)] sm:size-8">
            {statusIcon(data.books[0].status)}
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-xs font-semibold text-[var(--blab-text-primary)]">{data.books[0].title}</span>
            <span className="mt-0.5 block text-[11px] text-[var(--blab-text-tertiary)]">
              {data.books.length > 1 ? t("calendar.moreBooks", { count: data.books.length - 1 }) : data.books[0].kind === "planned" ? t("calendar.plannedMarker") : t("calendar.activeMarker")}
            </span>
          </span>
        </span>
      ) : (
        <span className="mt-4 hidden text-[11px] text-[var(--blab-text-tertiary)] sm:block">{t("calendar.noActivityShort")}</span>
      )}
    </button>
  );
}

function DayDetail({
  locale,
  day,
  onClose,
  t,
}: {
  locale: ConsumerLocale;
  day: CalendarDay;
  onClose: () => void;
  t: ReturnType<typeof useTranslations<"consumer">>;
}) {
  const dialogRef = useAccessibleModal(true, onClose);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="calendar-day-detail-title"
        className="max-h-[85dvh] w-full overflow-y-auto rounded-t-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-elevated)] p-5 text-[var(--blab-text-primary)] shadow-[var(--blab-elevation-overlay)] sm:max-w-2xl sm:rounded-[var(--blab-radius-card)] sm:p-6"
        data-testid="calendar-day-detail"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[var(--blab-color-primary)]">{t("calendar.dayDetailEyebrow")}</p>
            <h2 id="calendar-day-detail-title" className="mt-1 text-2xl font-semibold">{formatDay(day.day, locale)}</h2>
            <p className="mt-2 text-sm text-[var(--blab-text-tertiary)]">
              {t("calendar.daySummary", { books: day.books.length, pages: day.pagesRead })}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label={t("calendar.closeDetail")} className="grid min-h-11 min-w-11 place-items-center rounded-full text-[var(--blab-text-tertiary)] hover:bg-[var(--blab-glass-fill)] hover:text-[var(--blab-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]" data-testid="calendar-day-detail-close">
            <X aria-hidden="true" size={20} />
          </button>
        </div>

        <div className="grid gap-3" data-testid="calendar-day-books">
          {day.books.map((book) => (
            <article key={book.bookId} className="rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-4" data-testid={`calendar-day-book-${book.bookId}`} data-calendar-book-status={book.status}>
              <div className="flex items-start gap-3">
                <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--blab-color-primary)]/15 text-[var(--blab-color-primary)]">
                  {statusIcon(book.status)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="break-words font-semibold">{book.title}</h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--blab-glass-fill)] px-2 py-1 text-[11px] text-[var(--blab-text-secondary)]">
                      {statusIcon(book.status)} {t(`calendar.status.${book.status}` as never)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--blab-text-tertiary)]">{book.author ?? t("calendar.authorUnknown")}</p>
                </div>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                <div className="rounded-xl bg-[var(--blab-glass-fill)] p-3">
                  <dt className="text-[var(--blab-text-tertiary)]">{t("calendar.pagesRead")}</dt>
                  <dd className="mt-1 font-semibold">{book.pagesRead}</dd>
                </div>
                <div className="rounded-xl bg-[var(--blab-glass-fill)] p-3">
                  <dt className="text-[var(--blab-text-tertiary)]">{t("calendar.sessionMinutes")}</dt>
                  <dd className="mt-1 font-semibold">{formatDuration(book.durationSeconds, locale)}</dd>
                </div>
                <div className="rounded-xl bg-[var(--blab-glass-fill)] p-3">
                  <dt className="text-[var(--blab-text-tertiary)]">{t("calendar.eventCount")}</dt>
                  <dd className="mt-1 font-semibold">{book.eventCount}</dd>
                </div>
              </dl>
              {book.kind === "planned" ? (
                <p className="mt-4 flex items-center gap-2 rounded-xl border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-sm text-amber-100" data-testid="calendar-planned-marker">
                  <CalendarClock aria-hidden="true" size={16} />
                  {t("calendar.plannedDescription")}
                </p>
              ) : null}
              {book.events.length > 0 ? (
                <ol className="mt-4 space-y-2" data-testid={`calendar-events-${book.bookId}`}>
                  {book.events.map((event) => (
                    <li key={`${event.kind}-${event.id}`} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--blab-glass-border)] px-3 py-2 text-sm">
                      <span className="flex min-w-0 items-center gap-2 text-[var(--blab-text-secondary)]">
                        {event.kind === "progress" ? <BookOpen aria-hidden="true" size={15} /> : <Clock3 aria-hidden="true" size={15} />}
                        <span className="truncate">{event.kind === "progress" ? t("calendar.progressEvent", { pages: event.pagesRead }) : t("calendar.sessionEvent", { minutes: formatDuration(event.durationSeconds, locale) })}</span>
                      </span>
                      <time className="shrink-0 text-xs text-[var(--blab-text-tertiary)]" dateTime={event.occurredAt}>{formatEventTime(event.occurredAt, locale)}</time>
                    </li>
                  ))}
                </ol>
              ) : null}
              <Link href={`/${locale}/books/${book.bookId}`} onClick={onClose} className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]" data-testid={`calendar-open-book-${book.bookId}`}>
                {t("calendar.openBook")}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export type CalendarSelection = {
  year: number;
  month: number;
  filter: CalendarFilter;
};

function calendarQueryKey(selection: CalendarSelection) {
  return consumerQueryKeys.calendarMonth(selection.year, selection.month, selection.filter);
}

async function loadCalendarData(
  selection: CalendarSelection,
  signal?: AbortSignal,
): Promise<CalendarData> {
  const params = new URLSearchParams({
    year: String(selection.year),
    month: String(selection.month),
    filter: selection.filter,
  });
  const response = await queryConsumerApi<{ data: unknown }>(
    { url: "/api/consumer/calendar?" + params.toString(), init: { cache: "no-store" } },
    signal,
  );
  return CalendarDataSchema.parse(response.data);
}

function locationSelection(defaults: CalendarSelection): CalendarSelection {
  const params = new URLSearchParams(window.location.search);
  const requestedYear = Number(params.get("year"));
  const requestedMonth = Number(params.get("month"));
  const filter = CalendarFilterSchema.safeParse(params.get("filter") ?? "all");
  return {
    year: Number.isInteger(requestedYear) && requestedYear >= 2000 && requestedYear <= 2100
      ? requestedYear
      : defaults.year,
    month: Number.isInteger(requestedMonth) && requestedMonth >= 1 && requestedMonth <= 12
      ? requestedMonth
      : defaults.month,
    filter: filter.success ? filter.data : defaults.filter,
  };
}

export function CalendarView({
  locale,
  initialSelection,
}: {
  locale: ConsumerLocale;
  initialSelection: CalendarSelection;
}) {
  const t = useTranslations("consumer");
  const queryClient = useQueryClient();
  const [selection, setSelection] = useState<CalendarSelection>(initialSelection);
  const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null);
  const [monthPickerOpen, setMonthPickerOpen] = useState(false);
  const [monthPickerValue, setMonthPickerValue] = useState(monthValue(initialSelection.year, initialSelection.month));
  const selectionQuery = useQuery({
    queryKey: calendarQueryKey(selection),
    queryFn: ({ signal }) => loadCalendarData(selection, signal),
    staleTime: CONSUMER_QUERY_STALE_TIME,
  });
  const data = selectionQuery.data;
  const currentMonth = monthValue(selection.year, selection.month);
  const today = calendarDayKeyFromDate(new Date());
  const gridDays = useMemo(() => getCalendarGridDays(selection.year, selection.month), [selection.month, selection.year]);
  const daysByKey = useMemo(() => new Map((data?.days ?? []).map((day) => [day.day, day])), [data?.days]);
  const filters: CalendarFilter[] = ["all", "reading", "completed"];
  const monthLabel = new Intl.DateTimeFormat(locale, {
    timeZone: CALENDAR_TIME_ZONE,
    year: "numeric",
    month: "long",
  }).format(new Date(Date.UTC(selection.year, selection.month - 1, 15, 12)));
  const canGoPrevious = selection.year > 2000 || selection.month > 1;
  const canGoNext = selection.year < 2100 || selection.month < 12;

  useEffect(() => {
    const onPopState = () => setSelection(locationSelection({
      year: initialSelection.year,
      month: initialSelection.month,
      filter: initialSelection.filter,
    }));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [initialSelection.filter, initialSelection.month, initialSelection.year]);

  function prefetchMonth(amount: number) {
    const next = moveMonth(selection.year, selection.month, amount);
    if (next.year < 2000 || next.year > 2100) return;
    void queryClient.prefetchQuery({
      queryKey: calendarQueryKey({ ...next, filter: selection.filter }),
      queryFn: ({ signal }) => loadCalendarData({ ...next, filter: selection.filter }, signal),
      staleTime: CONSUMER_QUERY_STALE_TIME,
    });
  }

  function navigate(next: CalendarSelection, push = true) {
    const params = new URLSearchParams({
      year: String(next.year),
      month: String(next.month),
      filter: next.filter,
    });
    const url = window.location.pathname + "?" + params.toString();
    if (push) window.history.pushState(null, "", url);
    else window.history.replaceState(null, "", url);
    setSelection(next);
    setSelectedDay(null);
  }

  function chooseMonth() {
    const nextMonth = monthFromValue(monthPickerValue);
    if (!nextMonth) return;
    setMonthPickerOpen(false);
    navigate({ ...nextMonth, filter: selection.filter });
  }

  function updatePickerYear(year: string) {
    const selected = monthFromValue(monthPickerValue) ?? selection;
    setMonthPickerValue(monthValue(Number(year), selected.month));
  }

  function updatePickerMonth(month: string) {
    const selected = monthFromValue(monthPickerValue) ?? selection;
    setMonthPickerValue(monthValue(selected.year, Number(month)));
  }

  const queryError = selectionQuery.error as { code?: string } | null;
  const isInitialLoading = !data && selectionQuery.isPending;
  if (!data && !isInitialLoading) {
    const errorMessage = queryError?.code === "offline"
      ? t("calendar.errors.offline")
      : queryError?.code === "consent_required"
        ? t("calendar.errors.consent_required")
        : queryError?.code === "quota_exceeded"
          ? t("calendar.errors.quota_exceeded")
          : t("calendar.errors.unavailable");
    return (
      <main className="bookgolas-consumer-page min-h-[70dvh] bg-[var(--blab-surface-scaffold)] px-4 py-12 text-[var(--blab-text-primary)] sm:px-6 lg:px-8" data-route-state="error" data-testid="calendar-error" data-calendar-error-code={queryError?.code ?? "unavailable"}>
        <div className="mx-auto max-w-3xl">
          <ConsumerCard className="text-center">
            <ConsumerErrorState title={t("calendar.errorTitle")} message={errorMessage} />
            <button type="button" onClick={() => void selectionQuery.refetch()} disabled={selectionQuery.isFetching} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--blab-color-primary)] px-5 py-2 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]" data-testid="calendar-retry">
              {t("calendar.retry")}
            </button>
          </ConsumerCard>
        </div>
      </main>
    );
  }

  return (
    <main
      className="bookgolas-consumer-page min-h-[70dvh] bg-[var(--blab-surface-scaffold)] px-4 py-8 text-[var(--blab-text-primary)] sm:px-6 lg:px-8 lg:py-12"
      data-testid="calendar-page"
      data-route-state={isInitialLoading ? "pending" : selectionQuery.isError && !data ? "error" : "ready"}
      data-calendar-filter={selection.filter}
      data-calendar-timezone={data?.timeZone ?? CALENDAR_TIME_ZONE}
      aria-busy={isInitialLoading}
    >
      <div className="mx-auto max-w-6xl">
        {isInitialLoading ? <span className="sr-only" role="status">{t("calendar.loading")}</span> : null}
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between" data-testid="calendar-header">
          <div>
            <p className="flex items-center gap-2 text-sm font-medium text-[var(--blab-color-primary)]"><CalendarDays aria-hidden="true" size={17} />{t("calendar.eyebrow")}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl" data-testid="calendar-title">{t("calendar.title")}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--blab-text-tertiary)]">{t("calendar.description")}</p>
          </div>
          <div className="rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] px-4 py-3 text-sm text-[var(--blab-text-secondary)]" data-testid="calendar-timezone">
            <span className="block text-xs uppercase tracking-[0.16em] text-[var(--blab-text-tertiary)]">{t("calendar.timezoneLabel")}</span>
            <strong className="mt-1 block text-[var(--blab-text-primary)]">{data?.timeZone ?? CALENDAR_TIME_ZONE}</strong>
          </div>
        </header>

        <section className="mt-8 rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-4 shadow-[var(--blab-elevation-surface)] sm:p-6" data-testid="calendar-panel">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!canGoPrevious}
                onMouseEnter={() => prefetchMonth(-1)}
                onFocus={() => prefetchMonth(-1)}
                onClick={() => navigate({ ...moveMonth(selection.year, selection.month, -1), filter: selection.filter })}
                className="grid min-h-11 min-w-11 place-items-center rounded-xl border border-[var(--blab-glass-border)] text-[var(--blab-text-secondary)] hover:bg-[var(--blab-glass-fill)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]"
                aria-label={t("calendar.previousMonth")}
                data-testid="calendar-previous-month"
              >
                <ChevronLeft aria-hidden="true" size={20} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMonthPickerValue(currentMonth);
                  setMonthPickerOpen(true);
                }}
                className="min-h-11 rounded-xl px-4 text-lg font-semibold hover:bg-[var(--blab-glass-fill)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]"
                data-testid="calendar-month-button"
                aria-haspopup="dialog"
              >
                {monthLabel}
              </button>
              <button
                type="button"
                disabled={!canGoNext}
                onMouseEnter={() => prefetchMonth(1)}
                onFocus={() => prefetchMonth(1)}
                onClick={() => navigate({ ...moveMonth(selection.year, selection.month, 1), filter: selection.filter })}
                className="grid min-h-11 min-w-11 place-items-center rounded-xl border border-[var(--blab-glass-border)] text-[var(--blab-text-secondary)] hover:bg-[var(--blab-glass-fill)] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]"
                aria-label={t("calendar.nextMonth")}
                data-testid="calendar-next-month"
              >
                <ChevronRight aria-hidden="true" size={20} />
              </button>
            </div>
            <div className="text-right" aria-live="polite">
              {data ? (
                <>
                  <p className="text-3xl font-bold text-[var(--blab-text-primary)]" data-testid="calendar-monthly-book-count">{t("calendar.bookCount", { count: data.monthlyBookCount })}</p>
                  <p className="mt-1 text-xs text-[var(--blab-text-tertiary)]">{t("calendar.activeDayCount", { count: data.activeDayCount })}</p>
                </>
              ) : (
                <div className="grid justify-items-end gap-2" aria-hidden="true">
                  <span className="h-8 w-20 animate-pulse rounded-lg bg-[var(--blab-glass-fill)]" />
                  <span className="h-3 w-24 animate-pulse rounded bg-[var(--blab-glass-fill)]" />
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label={t("calendar.filterLabel")} data-testid="calendar-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => navigate({ ...selection, filter }, false)}
                aria-pressed={filter === selection.filter}
                data-testid={"calendar-filter-" + filter}
                className={"min-h-11 rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)] " + (filter === selection.filter
                  ? "border-[var(--blab-color-primary)] bg-[var(--blab-color-primary)] text-white"
                  : "border-[var(--blab-glass-border)] text-[var(--blab-text-secondary)] hover:bg-[var(--blab-glass-fill)]")}
              >
                {t(("calendar.filters." + filter) as never)}
              </button>
            ))}
          </div>

          {selectionQuery.isError ? (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-300/20 bg-rose-300/10 px-4 py-3" role="alert" data-testid="calendar-query-error">
              <p className="text-sm text-[var(--blab-text-secondary)]">
                {queryError?.code === "offline" ? t("calendar.errors.offline") : t("calendar.errors.unavailable")}
              </p>
              <button
                type="button"
                onClick={() => void selectionQuery.refetch()}
                className="min-h-10 rounded-xl bg-[var(--blab-color-primary)] px-4 text-sm font-semibold text-white"
                data-testid="calendar-query-retry"
              >
                {t("calendar.retry")}
              </button>
            </div>
          ) : null}

          <div className="mt-6 min-w-0" data-testid="calendar-grid-wrap">
            <div className="w-full min-w-0" role="grid" aria-label={t("calendar.gridLabel")} data-testid="calendar-grid">
              <div className="grid grid-cols-7 gap-1 sm:gap-2 sm:px-1" role="row">
                {Array.from({ length: 7 }, (_, index) => {
                  const date = new Date(Date.UTC(2026, 0, 4 + index, 12));
                  return <span key={index} role="columnheader" className="min-w-0 whitespace-nowrap py-2 text-center text-[10px] font-semibold text-[var(--blab-text-tertiary)] sm:text-xs sm:uppercase sm:tracking-[0.12em]">{new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: CALENDAR_TIME_ZONE }).format(date)}</span>;
                })}
              </div>
              <div className="grid min-w-0 grid-cols-7 gap-1 sm:gap-2" role="rowgroup">
                {gridDays.map((day) => data ? (
                  <CalendarDayCell
                    key={day}
                    day={day}
                    currentMonth={currentMonth}
                    today={today}
                    data={daysByKey.get(day)}
                    onSelect={setSelectedDay}
                    locale={locale}
                    t={t}
                  />
                ) : (
                  <div key={day} className={`min-h-16 rounded-xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-2 sm:min-h-28 sm:rounded-2xl ${!day.startsWith(`${currentMonth}-`) ? "opacity-45" : ""}`} aria-hidden="true" data-testid="calendar-loading-cell">
                    <span className={`text-sm font-semibold ${day === today ? "text-[var(--blab-color-primary)]" : "text-[var(--blab-text-primary)]"}`}>{Number(day.slice(-2))}</span>
                    <span className="mt-4 hidden h-8 animate-pulse rounded-lg bg-[var(--blab-glass-fill)] motion-reduce:animate-none sm:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {data?.days.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-[var(--blab-glass-border)] px-5 py-8 text-center" data-testid="calendar-empty">
              <CalendarDays aria-hidden="true" className="mx-auto text-[var(--blab-color-primary)]" size={28} />
              <h2 className="mt-3 text-lg font-semibold">{t("calendar.emptyTitle")}</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[var(--blab-text-tertiary)]">{t("calendar.emptyDescription")}</p>
            </div>
          ) : null}
        </section>
      </div>

      <Dialog open={monthPickerOpen} onOpenChange={setMonthPickerOpen}>
        <DialogContent
          className="max-w-md rounded-[var(--blab-radius-card)] border-[var(--blab-glass-border)] bg-[var(--blab-surface-elevated)] text-[var(--blab-text-primary)]"
          showCloseButton={false}
          data-testid="calendar-month-picker"
        >
          <DialogHeader className="pr-8 text-left">
            <DialogTitle>{t("calendar.monthPickerTitle")}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-2 text-sm font-medium">
              {t("calendar.monthPickerYearLabel")}
              <Select
                value={String(monthFromValue(monthPickerValue)?.year ?? selection.year)}
                onValueChange={updatePickerYear}
              >
                <SelectTrigger className="h-12 w-full rounded-xl border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] text-[var(--blab-text-primary)]" aria-label={t("calendar.monthPickerYearLabel")} data-testid="calendar-year-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-[var(--blab-glass-border)] bg-[var(--blab-surface-elevated)] text-[var(--blab-text-primary)]">
                  {Array.from({ length: 101 }, (_, index) => 2000 + index).map((year) => (
                    <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              {t("calendar.monthPickerLabel")}
              <Select
                value={String(monthFromValue(monthPickerValue)?.month ?? selection.month).padStart(2, "0")}
                onValueChange={updatePickerMonth}
              >
                <SelectTrigger className="h-12 w-full rounded-xl border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] text-[var(--blab-text-primary)]" aria-label={t("calendar.monthPickerLabel")} data-testid="calendar-month-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-[var(--blab-glass-border)] bg-[var(--blab-surface-elevated)] text-[var(--blab-text-primary)]">
                  {Array.from({ length: 12 }, (_, index) => index + 1).map((month) => (
                    <SelectItem key={month} value={String(month).padStart(2, "0")}>
                      {new Intl.DateTimeFormat(locale, { timeZone: CALENDAR_TIME_ZONE, month: "long" }).format(new Date(Date.UTC(2026, month - 1, 15, 12)))}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>
          </div>
          <DialogFooter className="mt-2">
            <button type="button" onClick={() => setMonthPickerOpen(false)} className="min-h-11 rounded-xl px-4 py-2 text-sm font-medium text-[var(--blab-text-secondary)] hover:bg-[var(--blab-glass-fill)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]" data-testid="calendar-month-cancel">{t("calendar.cancel")}</button>
            <button type="button" onClick={chooseMonth} className="min-h-11 rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]" data-testid="calendar-month-confirm">{t("calendar.confirm")}</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {selectedDay ? <DayDetail locale={locale} day={selectedDay} onClose={() => setSelectedDay(null)} t={t} /> : null}
    </main>
  );
}
