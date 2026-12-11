"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { BookOpen, ExternalLink, Info } from "lucide-react";
import { formatBookDate } from "@/entities/book";
import { sanitizeTrustedProviderUrl, trustedBookLinkHosts } from "@/shared/lib";
import type { Book } from "@/shared/api/contracts";
import type { ConsumerLocale } from "@/shared/routing";
import { ConsumerDialogContent } from "@/shared/ui";
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/primitives";

type BookDetailHeaderProps = {
  book: Book;
  locale: ConsumerLocale;
  coverUrl: string | null;
  statusLabel: string;
};

export function BookDetailHeader({ book, locale, coverUrl, statusLabel }: BookDetailHeaderProps) {
  const t = useTranslations("consumer.bookDetail");
  const bookT = useTranslations("consumer.book");
  const [infoOpen, setInfoOpen] = useState(false);
  const storeUrl = sanitizeTrustedProviderUrl(book.aladinUrl, trustedBookLinkHosts);
  const price = book.price === null
    ? t("metadata.notAvailable")
    : `${new Intl.NumberFormat(locale === "ko" ? "ko-KR" : "en-US").format(book.price)}${locale === "ko" ? "원" : ""}`;

  return (
    <>
      <header className="book-detail-book-card grid grid-cols-[5rem_minmax(0,1fr)] items-start gap-4 rounded-[var(--blab-radius-card)] border border-[var(--blab-glass-border)] bg-[var(--blab-surface-card)] p-4 shadow-[var(--blab-elevation-subtle)] sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-6 sm:p-6">
        <div className="relative flex h-[7.5rem] w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--blab-glass-border)] bg-[var(--blab-glass-fill)] text-[var(--blab-color-primary)] shadow-[var(--blab-elevation-subtle)] sm:h-40 sm:w-28">
          {coverUrl ? <Image src={coverUrl} alt="" fill sizes="(min-width: 640px) 112px, 80px" className="object-cover" preload /> : <BookOpen aria-hidden="true" size={32} strokeWidth={1.5} />}
        </div>
        <div className="min-w-0">
          <span className="inline-flex min-h-8 items-center rounded-full bg-[var(--blab-color-primary)]/15 px-3 py-1 text-sm font-semibold text-[var(--blab-color-primary)]">{statusLabel}</span>
          <h1 className="mt-3 min-h-[2.4em] max-w-4xl break-words text-xl font-semibold leading-tight tracking-tight text-[var(--blab-text-primary)] line-clamp-2 sm:text-2xl">
            {book.title}
          </h1>
          <p className="mt-2 min-h-6 text-base leading-6 text-[var(--blab-text-secondary)] sm:text-lg sm:leading-7">{book.author || bookT("authorUnknown")}</p>
          <button
            type="button"
            className="book-detail-book-info-open"
            onClick={() => setInfoOpen(true)}
            aria-haspopup="dialog"
            data-testid="book-detail-info-open"
          >
            <Info aria-hidden="true" size={16} />
            {t("overlays.bookInfo.action")}
          </button>
          <dl className="mt-3 grid max-w-2xl gap-x-8 gap-y-3 border-t border-[var(--blab-glass-border)] pt-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-[var(--blab-text-tertiary)]">{bookT("startDate")}</dt>
              <dd className="mt-1 text-base font-medium text-[var(--blab-text-primary)]">{formatBookDate(book.startDate, locale)}</dd>
            </div>
            <div>
              <dt className="text-sm text-[var(--blab-text-tertiary)]">{bookT("targetDate")}</dt>
              <dd className="mt-1 text-base font-medium text-[var(--blab-text-primary)]">{formatBookDate(book.targetDate, locale)}</dd>
            </div>
          </dl>
        </div>
      </header>

      <Dialog open={infoOpen} onOpenChange={setInfoOpen}>
        <ConsumerDialogContent className="book-detail-modal book-detail-info-sheet" data-testid="book-info">
          <div className="book-detail-info-sheet__handle" aria-hidden="true" />
          <DialogHeader>
            <DialogTitle>{t("overlays.bookInfo.title")}</DialogTitle>
            <DialogDescription className="sr-only">{book.title}</DialogDescription>
          </DialogHeader>
          <div className="book-detail-info-sheet__book">
            <div className="book-detail-info-sheet__cover">
              {coverUrl ? <Image src={coverUrl} alt="" fill sizes="72px" className="object-cover" /> : <BookOpen aria-hidden="true" size={28} />}
            </div>
            <div className="min-w-0">
              <span className="book-detail-info-sheet__status">{statusLabel}</span>
              <h2 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug">{book.title}</h2>
              <p className="mt-1 text-sm text-[var(--blab-text-secondary)]">{book.author || bookT("authorUnknown")}</p>
            </div>
          </div>
          <dl className="book-detail-info-sheet__details">
            <div><dt>{t("metadata.publisher")}</dt><dd>{book.publisher ?? t("metadata.notAvailable")}</dd></div>
            <div><dt>{t("metadata.isbn")}</dt><dd>{book.isbn ?? t("metadata.notAvailable")}</dd></div>
            <div><dt>{t("metadata.pageCount")}</dt><dd>{book.totalPages > 0 ? book.totalPages : t("metadata.notAvailable")}</dd></div>
            <div><dt>{t("metadata.genre")}</dt><dd>{book.genre ?? t("metadata.notAvailable")}</dd></div>
            <div><dt>{t("metadata.price")}</dt><dd>{price}</dd></div>
          </dl>
          {storeUrl ? (
            <a className="book-detail-info-sheet__store" href={storeUrl} target="_blank" rel="noreferrer">
              {t("links.store")}<ExternalLink aria-hidden="true" size={16} />
            </a>
          ) : null}
        </ConsumerDialogContent>
      </Dialog>
    </>
  );
}
