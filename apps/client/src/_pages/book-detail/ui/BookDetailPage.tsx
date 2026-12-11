import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { BookOpen } from "lucide-react";
import { ConsumerNotice } from "@/shared/ui";
import { BookDetailClient } from "./BookDetailClient";
import { getConsumerPath, getConsumerSignInRedirectPath, isConsumerLocale } from "@/shared/routing";
import { fetchPageBook } from "../api/fetch-page-book";
import { fetchPageProgressHistory } from "../api/fetch-page-progress-history";
import { formatBookDate } from "@/entities/book";
import { ProgressUpdater } from "@/features/reading-progress";
import { sanitizeTrustedProviderUrl, trustedBookImageHosts } from "@/shared/lib";

export const dynamic = "force-dynamic";

export default async function BookDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; bookId: string }>;
  searchParams: Promise<{ tab?: string | string[]; scan?: string | string[] }>;
}) {
  const { locale, bookId } = await params;
  const query = await searchParams;
  if (!isConsumerLocale(locale)) redirect("/ko/auth/sign-in");

  const initialTab = typeof query.tab === "string" && query.tab === "history"
    ? "history"
    : "detail";
  const autoOpenScan = typeof query.scan === "string" && query.scan === "1";

  const result = await fetchPageBook(bookId);
  if (result.code === "unauthenticated") {
    redirect(getConsumerSignInRedirectPath(locale, getConsumerPath(locale, `/books/${bookId}`)));
  }

  const t = await getTranslations("consumer");
  if (result.code !== "ok" || !result.book) {
    return (
      <main
        className="bookgolas-consumer-page min-h-dvh bg-[var(--blab-surface-scaffold)] px-4 py-8 text-[var(--blab-text-primary)] sm:px-6 lg:px-8 lg:py-12"
        data-blab-theme="dark"
        data-route-state={result.code === "unavailable" ? "unavailable" : "not-found-or-forbidden"}
      >
        <div className="mx-auto w-full max-w-6xl">
          <ConsumerNotice
            title={
              result.code === "unavailable"
                ? t("states.errorTitle")
                : t("states.permissionTitle")
            }
            description={
              result.code === "unavailable"
                ? t("states.errorDescription")
                : t("states.permissionDescription")
            }
            tone={result.code === "unavailable" ? "error" : "empty"}
            action={
              <Link
                href={getConsumerPath(locale, "/library")}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--blab-color-primary)] px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]"
              >
                {t("book.backHome")}
              </Link>
            }
          />
        </div>
      </main>
    );
  }

  const { book } = result;
  const historyResult = await fetchPageProgressHistory(book.id);
  if (historyResult.code === "unauthenticated") {
    redirect(getConsumerSignInRedirectPath(locale, getConsumerPath(locale, `/books/${bookId}`)));
  }
  const statusKey = book.status;
  const statusLabel =
    {
      planned: t("book.status.planned"),
      reading: t("book.status.reading"),
      completed: t("book.status.completed"),
      will_retry: t("book.status.will_retry"),
      unknown: t("book.status.unknown"),
    }[statusKey];
  const coverUrl = sanitizeTrustedProviderUrl(book.imageUrl, trustedBookImageHosts);

  return (
    <main className="bookgolas-consumer-page min-h-dvh bg-[var(--blab-surface-scaffold)] px-4 py-6 text-[var(--blab-text-primary)] sm:px-6 lg:px-8 lg:py-10 xl:px-10" data-blab-theme="dark">
      <div className="mx-auto w-full max-w-7xl">
        <Link
          href={getConsumerPath(locale, "/library")}
          className="inline-flex min-h-11 items-center rounded-xl text-sm font-medium text-[var(--blab-text-secondary)] underline-offset-4 transition hover:text-[var(--blab-text-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]"
        >
          {t("book.backHome")}
        </Link>

        <article
          className="mt-4"
          data-testid="book-detail"
          data-book-status={book.status}
        >
          <header className="grid gap-6 rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-5 shadow-[var(--blab-elevation-subtle)] sm:gap-8 sm:p-7 lg:grid-cols-[10rem_minmax(0,1fr)] lg:items-center lg:p-9">
            <div
              className="relative mx-auto flex h-52 w-36 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-glass-fill)] text-[var(--blab-color-primary)] shadow-[var(--blab-elevation-subtle)] lg:mx-0 lg:h-60 lg:w-40"
            >
              {coverUrl ? <Image src={coverUrl} alt="" fill sizes="(min-width: 1024px) 160px, 144px" className="object-cover" preload /> : <BookOpen aria-hidden="true" size={36} strokeWidth={1.5} />}
            </div>
            <div className="min-w-0">
              <span className="inline-flex min-h-8 items-center rounded-full bg-[var(--blab-color-primary)]/15 px-3 py-1 text-sm font-semibold text-[var(--blab-color-primary)]">
                {statusLabel}
              </span>
              <h1 className="mt-4 max-w-5xl break-words text-3xl font-semibold leading-tight tracking-tight text-[var(--blab-text-primary)] sm:text-4xl lg:text-5xl">
                {book.title}
              </h1>
              <p className="mt-3 text-lg leading-7 text-[var(--blab-text-secondary)]">
                {book.author || t("book.authorUnknown")}
              </p>
              <dl className="mt-7 grid max-w-2xl gap-x-8 gap-y-4 border-t border-[var(--blab-glass-border)] pt-5 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-[var(--blab-text-tertiary)]">{t("book.startDate")}</dt>
                  <dd className="mt-1 text-base font-medium text-[var(--blab-text-primary)]">{formatBookDate(book.startDate, locale)}</dd>
                </div>
                <div>
                  <dt className="text-sm text-[var(--blab-text-tertiary)]">{t("book.targetDate")}</dt>
                  <dd className="mt-1 text-base font-medium text-[var(--blab-text-primary)]">{formatBookDate(book.targetDate, locale)}</dd>
                </div>
              </dl>
            </div>
          </header>

          <section className="mt-7" aria-label={t("book.progressLabel")}>
            <ProgressUpdater locale={locale} bookId={book.id} currentPage={book.currentPage} totalPages={book.totalPages} initialBook={book} initialHistory={historyResult.history} initialHistoryState={historyResult.code === "ok" ? "ready" : "error"} />
          </section>

          <section className="mt-8" aria-label={book.title}>
            <BookDetailClient
              locale={locale}
              initialBook={book}
              initialTab={initialTab}
              autoOpenScan={autoOpenScan}
              initialHistory={historyResult.history}
              initialHistoryState={historyResult.code === "ok" ? "ready" : "error"}
            />
          </section>
        </article>
      </div>
    </main>
  );
}
