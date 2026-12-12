import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ConsumerNotice } from "@/shared/ui";
import { BookDetailClient } from "./BookDetailClient";
import { BookDetailHeader } from "./BookDetailHeader";
import { getConsumerPath, getConsumerSignInRedirectPath, isConsumerLocale } from "@/shared/routing";
import { fetchPageBook } from "../api/fetch-page-book";
import { fetchPageProgressHistory } from "../api/fetch-page-progress-history";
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
        className="bookgolas-consumer-page bookgolas-book-detail min-h-dvh bg-[var(--blab-surface-scaffold)] px-4 py-8 text-[var(--blab-text-primary)] sm:px-6 lg:px-8 lg:py-12"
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
    <main className="bookgolas-consumer-page bookgolas-book-detail min-h-dvh bg-[var(--blab-surface-scaffold)] px-4 py-6 text-[var(--blab-text-primary)] sm:px-6 lg:px-8 lg:py-10 xl:px-10" data-blab-theme="dark">
      <div className="mx-auto w-full max-w-6xl">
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
          <BookDetailHeader book={book} locale={locale} coverUrl={coverUrl} statusLabel={statusLabel} />

          <section className="mt-7" aria-label={t("book.progressLabel")}>
            <ProgressUpdater locale={locale} bookId={book.id} currentPage={book.currentPage} totalPages={book.totalPages} initialBook={book} initialHistory={historyResult.history} initialHistoryState={historyResult.code === "ok" ? "ready" : "error"} showHistory={false} compact />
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
