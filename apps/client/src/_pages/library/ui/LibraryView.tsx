"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { RecallSearch as RecallClient } from "@/features/recall";
import type { ConsumerLocale } from "@/shared/routing";
import { useAccessibleModal } from "@/shared/ui";
import {
  getLibraryTab,
  groupRecordsByBook,
  mergeById,
  type LibraryViewTab,
} from "../model/library";
import { buildLibraryApiUrl } from "../api/library";
import { parseLibraryPayload, type LibraryPayload } from "@/features/library";
import { consumerQueryKeys, queryConsumerApi } from "@/shared/api";
import { ConsumerNotice } from "@/shared/ui";
import { sanitizeTrustedProviderUrl, trustedBookImageHosts } from "@/shared/lib";
import type { Book } from "@/shared/api/contracts";
import type { ReadingRecord } from "@/features/library";

type LoadState =
  | { phase: "loading" }
  | { phase: "loading-more" }
  | { phase: "ready" }
  | { phase: "error"; code: string; message: string };

const emptyPayload = (tab: LibraryPayload["tab"]): LibraryPayload => ({
  tab,
  books: [],
  records: [],
  history: [],
  recall: null,
  pageInfo: { nextCursor: null, hasMore: false },
  counts: { reading: 0, review: 0, records: 0 },
});

function dateLabel(value: string, locale: ConsumerLocale): string {
  return new Intl.DateTimeFormat(locale === "ko" ? "ko-KR" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

function statusLabel(book: Book, t: (key: string) => string): string {
  if (book.status === "planned") return t("book.status.planned");
  if (book.status === "completed") return t("book.status.completed");
  if (book.status === "will_retry") return t("book.status.will_retry");
  return t("book.status.reading");
}

export function LibraryView({
  locale,
  initialTab,
  initialRecall = false,
}: {
  locale: ConsumerLocale;
  initialTab?: LibraryViewTab;
  initialRecall?: boolean;
}) {
  const t = useTranslations("consumer");
  const [activeTab, setActiveTab] = useState<LibraryPayload["tab"]>(initialRecall ? "recall" : getLibraryTab(initialTab));
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [recordType, setRecordType] = useState<"highlight" | "note" | "photo_ocr" | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<ReadingRecord | null>(null);
  const recordDialogRef = useAccessibleModal<HTMLDivElement>(selectedRecord !== null, () => setSelectedRecord(null));

  useEffect(() => {
    if (activeTab === "recall") return;
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [activeTab, search]);

  const libraryQuery = useInfiniteQuery({
    queryKey: [...consumerQueryKeys.library, locale, activeTab, debouncedSearch, recordType, 25],
    initialPageParam: null as string | null,
    queryFn: async ({ pageParam, signal }) => {
      const body = await queryConsumerApi<unknown>({
        url: buildLibraryApiUrl({
          locale,
          tab: activeTab,
          query: debouncedSearch,
          cursor: pageParam,
          limit: 25,
          recordType,
        }),
        init: { cache: "no-store" },
      }, signal);
      const payload = parseLibraryPayload(body);
      if (!payload) throw Object.assign(new Error("Invalid library response."), { code: "unavailable" });
      return payload;
    },
    getNextPageParam: (lastPage) => lastPage.pageInfo.hasMore
      ? lastPage.pageInfo.nextCursor ?? undefined
      : undefined,
    enabled: activeTab !== "recall",
  });

  const pages = libraryQuery.data?.pages ?? [];
  const payload = useMemo(() => {
    const lastPage = pages[pages.length - 1] ?? emptyPayload(activeTab);
    return {
      ...lastPage,
      books: mergeById([], pages.flatMap((page) => page.books)),
      records: mergeById([], pages.flatMap((page) => page.records)),
    };
  }, [activeTab, pages]);

  const requestError = libraryQuery.error as (Error & { code?: string }) | null;
  const loadState: LoadState = activeTab === "recall"
    ? { phase: "ready" }
    : libraryQuery.isPending
      ? { phase: "loading" }
      : libraryQuery.isFetchingNextPage
        ? { phase: "loading-more" }
        : libraryQuery.isError && pages.length === 0
          ? {
              phase: "error",
              code: requestError?.code ?? (requestError instanceof TypeError ? "offline" : "unavailable"),
              message: requestError?.message ?? "",
            }
          : { phase: "ready" };

  const replaceUrl = useCallback((tab: LibraryPayload["tab"]) => {
    const params = new URLSearchParams();
    if (tab === "recall") {
      params.set("view", "records");
      params.set("mode", "recall");
    } else if (tab !== "reading") {
      params.set("tab", tab);
    }
    const suffix = params.toString();
    window.history.replaceState(null, "", "/" + locale + "/library" + (suffix ? "?" + suffix : ""));
  }, [locale]);

  function selectTab(tab: LibraryViewTab) {
    setActiveTab(tab);
    setSearch("");
    setDebouncedSearch("");
    setRecordType(null);
    replaceUrl(tab);
  }

  function openRecall() {
    setActiveTab("recall");
    replaceUrl("recall");
  }

  function loadMore() {
    if (libraryQuery.hasNextPage && !libraryQuery.isFetchingNextPage) {
      void libraryQuery.fetchNextPage();
    }
  }

  const recordGroups = useMemo(() => groupRecordsByBook(payload.records), [payload.records]);
  const tabLabels: Record<LibraryViewTab, string> = {
    reading: t("library.tabs.reading"),
    review: t("library.tabs.review"),
    records: t("library.tabs.records"),
  };
  const visibleBookEmpty = activeTab === "review" ? "review" : "reading";

  function renderBook(book: Book) {
    const review = book.longReview?.trim() || book.review?.trim();
    const coverUrl = sanitizeTrustedProviderUrl(book.imageUrl, trustedBookImageHosts);
    return (
      <Link
        key={book.id}
        href={`/${locale}/books/${book.id}`}
        data-testid="library-book"
        data-book-id={book.id}
        data-book-title={book.title}
        className="group flex gap-4 rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5 transition hover:-translate-y-0.5 hover:border-[var(--blab-color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]"
      >
        <div className="relative flex h-28 w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[var(--blab-glass-border)] bg-[var(--blab-glass-fill)] text-[var(--blab-color-primary)]">
          {coverUrl ? <Image src={coverUrl} alt="" fill sizes="72px" className="object-cover" /> : <BookOpen aria-hidden="true" size={24} />}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold">{book.title}</h3>
              <p className="mt-1 truncate text-sm text-[var(--blab-text-tertiary)]">{book.author || t("library.authorUnknown")}</p>
            </div>
            <ChevronRight aria-hidden="true" size={18} className="shrink-0 text-[var(--blab-text-tertiary)] transition group-hover:text-[var(--blab-color-primary)]" />
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--blab-text-tertiary)]">
            <span className="rounded-full bg-[var(--blab-glass-fill)] px-3 py-1">{statusLabel(book, t)}</span>
            <span>{book.totalPages > 0 ? `${book.currentPage}/${book.totalPages} ${t("book.pages")}` : t("library.openBook")}</span>
          </div>
          {review ? <p className="mt-4 line-clamp-2 text-sm leading-6 text-[var(--blab-text-secondary)]">{review}</p> : null}
        </div>
      </Link>
    );
  }

  function renderRecords() {
    return (
      <div className="grid gap-4" data-testid="library-records">
        {recordGroups.map((group) => (
          <section key={group.bookId} data-testid="library-record-group" className="rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="truncate font-semibold">{group.bookTitle}</h3>
                <p className="mt-1 text-xs text-[var(--blab-text-tertiary)]">{t("library.records.count", { count: group.records.length })}</p>
              </div>
              <ChevronDown aria-hidden="true" size={18} className="shrink-0 text-[var(--blab-text-tertiary)]" />
            </div>
            <div className="mt-4 grid gap-2">
              {group.records.map((record) => (
                <button
                  key={record.id}
                  type="button"
                  data-testid="library-record"
                  onClick={() => setSelectedRecord(record)}
                  className="flex min-h-14 items-start gap-3 rounded-xl bg-[var(--blab-glass-fill)] p-3 text-left transition hover:bg-[var(--blab-surface-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]"
                >
                  <span aria-hidden="true" className="mt-0.5 text-base">{record.contentType === "highlight" ? "✨" : record.contentType === "note" ? "📝" : "📷"}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block line-clamp-2 text-sm leading-6">{record.contentText}</span>
                    <span className="mt-1 block text-xs text-[var(--blab-text-tertiary)]">{record.pageNumber ? `p.${record.pageNumber} · ` : ""}{dateLabel(record.createdAt, locale)}</span>
                  </span>
                  <ChevronRight aria-hidden="true" size={16} className="mt-1 shrink-0 text-[var(--blab-text-tertiary)]" />
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }

  function renderRecall() {
    return <RecallClient locale={locale} onClose={() => selectTab("reading")} />;
  }

  function renderLoadingSkeleton() {
    if (activeTab === "records") {
      return (
        <div className="grid gap-4" data-testid="library-loading" aria-busy="true">
          <span className="sr-only" role="status">{t("library.loading")}</span>
          {Array.from({ length: 3 }, (_, index) => (
            <section key={index} aria-hidden="true" className="rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1"><div className="h-5 w-2/3 animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none" /><div className="mt-2 h-3 w-20 animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none" /></div>
                <div className="h-5 w-5 animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none" />
              </div>
              <div className="mt-4 grid gap-2">{Array.from({ length: 2 }, (__, row) => <div key={row} className="flex min-h-14 items-start gap-3 rounded-xl bg-[var(--blab-glass-fill)] p-3"><span className="mt-0.5 h-4 w-4 animate-pulse rounded bg-[var(--blab-surface-card)] motion-reduce:animate-none" /><span className="min-w-0 flex-1"><span className="block h-4 w-full animate-pulse rounded bg-[var(--blab-surface-card)] motion-reduce:animate-none" /><span className="mt-2 block h-3 w-24 animate-pulse rounded bg-[var(--blab-surface-card)] motion-reduce:animate-none" /></span></div>)}</div>
            </section>
          ))}
        </div>
      );
    }

    return (
      <div className="grid gap-4 md:grid-cols-2" data-testid="library-loading" aria-busy="true">
        <span className="sr-only" role="status">{t("library.loading")}</span>
        {Array.from({ length: 4 }, (_, index) => (
          <article key={index} aria-hidden="true" className="flex gap-4 rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5">
            <div className="h-28 w-[4.5rem] shrink-0 animate-pulse rounded-xl bg-[var(--blab-glass-fill)] motion-reduce:animate-none" />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-4"><div className="min-w-0 flex-1"><div className="h-5 w-4/5 animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none" /><div className="mt-2 h-4 w-2/5 animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none" /></div><div className="h-5 w-5 animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none" /></div>
              <div className="mt-5 flex items-center justify-between gap-3"><div className="h-6 w-16 animate-pulse rounded-full bg-[var(--blab-glass-fill)] motion-reduce:animate-none" /><div className="h-3 w-20 animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none" /></div>
              <div className="mt-4 h-3 w-full animate-pulse rounded bg-[var(--blab-glass-fill)] motion-reduce:animate-none" />
            </div>
          </article>
        ))}
      </div>
    );
  }

  function renderError(error: Extract<LoadState, { phase: "error" }>) {
    if (error.code === "unauthorized") {
      return <div data-testid="library-unauthorized"><ConsumerNotice tone="error" title={t("library.unauthorized.title")} description={t("library.unauthorized.description")} action={<Link href={`/${locale}/auth/sign-in`} className="inline-flex min-h-11 items-center rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white">{t("library.unauthorized.action")}</Link>} /></div>;
    }
    if (error.code === "consent_required") {
      return <div data-testid="library-consent"><ConsumerNotice tone="error" title={t("library.consent.title")} description={t("library.consent.description")} action={<Link href={`/${locale}/account`} className="inline-flex min-h-11 items-center rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white">{t("library.consent.action")}</Link>} /></div>;
    }
    if (error.code === "quota_exceeded") {
      return <div data-testid="library-quota"><ConsumerNotice tone="error" title={t("library.quota.title")} description={t("library.quota.description")} action={<Link href={`/${locale}/account`} className="inline-flex min-h-11 items-center rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white">{t("library.quota.action")}</Link>} /></div>;
    }
    return <div data-testid="library-error"><ConsumerNotice tone="error" title={t("library.error.title")} description={error.code === "offline" ? t("library.states.offline") : t("library.error.description")} action={<button type="button" data-testid="library-retry" onClick={() => void libraryQuery.refetch()} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white"><RefreshCw aria-hidden="true" size={16} />{t("library.error.retry")}</button>} /></div>;
  }

  function renderMainContent() {
    if (activeTab === "recall") return renderRecall();
    if (loadState.phase === "error") return renderError(loadState);
    if (loadState.phase === "loading" && payload.books.length === 0 && payload.records.length === 0 && !payload.recall) {
      return renderLoadingSkeleton();
    }
    if (activeTab === "records") {
      if (payload.records.length === 0 && loadState.phase === "ready") return <div data-testid="library-empty"><ConsumerNotice title={t("library.empty.recordsTitle")} description={t("library.empty.recordsDescription")} /></div>;
      return <>{renderRecords()}{payload.pageInfo.hasMore ? <button type="button" data-testid="library-load-more" onClick={() => loadMore()} disabled={loadState.phase === "loading-more"} className="mx-auto mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--blab-glass-border)] px-4 text-sm font-semibold hover:bg-[var(--blab-glass-fill)] disabled:opacity-50">{loadState.phase === "loading-more" ? t("library.loadingMore") : t("library.loadMore")}</button> : null}</>;
    }
    if (payload.books.length === 0 && loadState.phase === "ready") {
      return <div data-testid="library-empty"><ConsumerNotice title={t(`library.empty.${visibleBookEmpty}Title`)} description={t(`library.empty.${visibleBookEmpty}Description`)} action={<Link href={`/${locale}/books/new`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white"><BookOpen aria-hidden="true" size={17} />{t("library.addBook")}</Link>} /></div>;
    }
    return <>{<div data-testid="library-books" className="grid gap-4 md:grid-cols-2">{payload.books.map(renderBook)}</div>}{payload.pageInfo.hasMore ? <button type="button" data-testid="library-load-more" onClick={() => loadMore()} disabled={loadState.phase === "loading-more"} className="mx-auto mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--blab-glass-border)] px-4 text-sm font-semibold hover:bg-[var(--blab-glass-fill)] disabled:opacity-50">{loadState.phase === "loading-more" ? t("library.loadingMore") : t("library.loadMore")}</button> : null}</>;
  }

  return (
    <div className="bookgolas-consumer-page min-h-screen bg-[var(--blab-surface-scaffold)] text-[var(--blab-text-primary)]" data-testid="library-page" data-route-state={loadState.phase === "error" ? "error" : loadState.phase === "loading" ? "loading" : "ready"}>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {activeTab === "recall" ? renderRecall() : <>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-sm font-medium text-[var(--blab-color-primary)]">{t("library.eyebrow")}</p><h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{t("library.title")}</h1><p className="mt-3 max-w-xl text-sm leading-6 text-[var(--blab-text-tertiary)]">{t("library.description")}</p></div>
            <div className="flex flex-wrap gap-3"><button type="button" data-testid="library-recall-open" onClick={openRecall} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--blab-glass-border)] px-4 py-2 text-sm font-semibold hover:bg-[var(--blab-glass-fill)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]"><Sparkles aria-hidden="true" size={17} />{t("library.recallOpen")}</button><Link href={`/${locale}/books/new`} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white"><BookOpen aria-hidden="true" size={17} />{t("library.addBook")}</Link></div>
          </div>
          <div className="mt-8 grid gap-6">
            <div role="tablist" aria-label={t("library.tabs.label")} data-testid="library-tabs" className="grid grid-cols-3 gap-2 rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-2">
              {(["reading", "review", "records"] as const).map((tab) => <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} data-testid={`library-tab-${tab}`} onClick={() => selectTab(tab)} className={`min-h-11 rounded-xl px-3 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)] ${activeTab === tab ? "bg-[var(--blab-color-primary)] text-white" : "text-[var(--blab-text-secondary)] hover:bg-[var(--blab-glass-fill)]"}`}>{tabLabels[tab]} {loadState.phase === "loading" ? <span aria-hidden="true" className="ml-1 inline-block h-3 w-5 animate-pulse rounded bg-current/25 align-middle motion-reduce:animate-none" data-testid={`library-tab-${tab}-count-skeleton`} /> : `(${payload.counts[tab]})`}</button>)}
            </div>
            {activeTab === "records" ? <div data-testid="library-record-filters" className="flex flex-wrap gap-2">{([null, "highlight", "note", "photo_ocr"] as const).map((type) => <button key={type ?? "all"} type="button" data-testid={`library-record-filter-${type ?? "all"}`} onClick={() => setRecordType(type)} aria-pressed={recordType === type} className={`min-h-11 rounded-full border px-4 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)] ${recordType === type ? "border-[var(--blab-color-primary)] bg-[var(--blab-color-primary)] text-white" : "border-[var(--blab-glass-border)] hover:bg-[var(--blab-glass-fill)]"}`}>{type === null ? t("library.records.all") : t(`library.records.${type}`)}</button>)}</div> : <div className="relative"><Search aria-hidden="true" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--blab-text-tertiary)]" /><label className="sr-only" htmlFor="library-search">{t("library.searchLabel")}</label><input id="library-search" data-testid="library-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("library.searchPlaceholder")} className="min-h-12 w-full rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] pl-11 pr-4 text-sm outline-none focus:border-[var(--blab-color-primary)] focus:ring-2 focus:ring-[var(--blab-color-primary)]" /></div>}
            <div data-testid="library-content" aria-busy={loadState.phase === "loading" || loadState.phase === "loading-more"}>{renderMainContent()}</div>
          </div>
        </>}
        {selectedRecord ? <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedRecord(null); }}><div ref={recordDialogRef} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="library-record-detail-title" data-testid="library-record-detail" className="w-full max-w-lg rounded-3xl border border-[var(--blab-glass-border)] bg-[var(--blab-surface-elevated)] p-6 shadow-[var(--blab-elevation-surface)]"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-medium text-[var(--blab-color-primary)]">{t("library.records.detailTitle")}</p><h2 id="library-record-detail-title" className="mt-1 text-xl font-semibold">{selectedRecord.bookTitle}</h2></div><button type="button" aria-label={t("library.records.close")} onClick={() => setSelectedRecord(null)} className="grid min-h-11 min-w-11 place-items-center rounded-full hover:bg-[var(--blab-glass-fill)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]"><X aria-hidden="true" size={20} /></button></div><p className="mt-6 whitespace-pre-wrap text-sm leading-7">{selectedRecord.contentText}</p><p className="mt-4 text-xs text-[var(--blab-text-tertiary)]">{selectedRecord.pageNumber ? `p.${selectedRecord.pageNumber} · ` : ""}{dateLabel(selectedRecord.createdAt, locale)}</p><Link href={`/${locale}/books/${selectedRecord.bookId}`} onClick={() => setSelectedRecord(null)} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white"><ChevronRight aria-hidden="true" size={17} />{t("library.records.goToBook")}</Link></div></div> : null}
      </main>
    </div>
  );
}
