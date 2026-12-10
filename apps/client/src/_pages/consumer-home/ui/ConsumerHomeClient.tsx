"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { queryConsumerApi, consumerQueryKeys, ConsumerApiQueryError } from "@/shared/api";
import { getConsumerPath, getConsumerSignInRedirectPath } from "@/shared/routing";
import { ConsumerNotice, RefreshButton } from "@/shared/ui";
import { HomeBookList } from "@/widgets/home-book-list";
import type { ConsumerBook } from "@/entities/book";
import type { AppLocale } from "@/shared/config";
import type { HomeBookListView } from "@/widgets/home-book-list";
import ConsumerHomeLoading from "./ConsumerHomeLoading";

type HomeResponse = { books: ConsumerBook[] };

export function ConsumerHomeClient({ locale, view }: { locale: AppLocale; view: HomeBookListView }) {
  const t = useTranslations("consumer");
  const homeQuery = useQuery({
    queryKey: consumerQueryKeys.home,
    queryFn: ({ signal }) => queryConsumerApi<HomeResponse>(
      { url: "/api/consumer/home", init: { cache: "no-store" } },
      signal,
    ),
  });

  if (homeQuery.isPending && !homeQuery.data) return <ConsumerHomeLoading />;

  if (homeQuery.isError && !homeQuery.data) {
    const expired = homeQuery.error instanceof ConsumerApiQueryError && homeQuery.error.status === 401;
    return (
      <main className="bookgolas-consumer-page min-h-[70dvh] bg-[var(--blab-surface-scaffold)] px-4 py-12 text-[var(--blab-text-primary)] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <ConsumerNotice
            title={expired ? t("states.permissionTitle") : t("states.errorTitle")}
            description={expired ? t("states.permissionDescription") : t("states.errorDescription")}
            tone="error"
            action={expired
              ? <Link href={getConsumerSignInRedirectPath(locale, getConsumerPath(locale, "/home"))}>{t("auth.signIn")}</Link>
              : <RefreshButton onRefresh={() => void homeQuery.refetch()} />}
          />
        </div>
      </main>
    );
  }

  const books = homeQuery.data?.books ?? [];
  const unavailable = homeQuery.isError;

  return (
    <div
      className="bookgolas-consumer-page min-h-screen bg-[var(--blab-surface-scaffold)] text-[var(--blab-text-primary)]"
      data-route-state={unavailable ? "error" : "ready"}
      data-testid="home-book-list"
      aria-busy={homeQuery.isFetching}
    >
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[var(--blab-color-primary)]">{t("home.eyebrow")}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{t("home.title")}</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--blab-text-tertiary)]">{t("home.description")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <RefreshButton onRefresh={() => void homeQuery.refetch()} />
            <Link
              href={getConsumerPath(locale, "/books/new")}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--blab-color-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blab-color-primary)]"
            >
              {t("home.addBook")}
            </Link>
          </div>
        </div>
        <HomeBookList locale={locale} books={books} unavailable={unavailable} view={view} onRetry={() => void homeQuery.refetch()} />
      </main>
    </div>
  );
}
