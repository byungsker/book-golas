"use client";

import { useParams, useSearchParams } from "next/navigation";
import { getLibraryTab, LibraryView } from "@/_pages/library";

export default function LibraryLoading() {
  const { locale: rawLocale } = useParams<{ locale: string }>();
  const locale: "ko" | "en" = rawLocale === "en" ? "en" : "ko";
  const searchParams = useSearchParams();
  const view = searchParams.get("view");
  const tab = searchParams.get("tab") ?? (view === "records" ? "records" : undefined);

  return (
    <LibraryView
      locale={locale}
      initialTab={getLibraryTab(tab)}
      initialRecall={searchParams.get("mode") === "recall"}
    />
  );
}
