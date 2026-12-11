"use client";

import { useParams, useSearchParams } from "next/navigation";
import { LibraryView } from "@/_pages/library/ui/LibraryView";
import { getLibraryTab } from "@/_pages/library/model/library";
import { isConsumerLocale } from "@/shared/routing";

export default function LibraryLoading() {
  const { locale: rawLocale } = useParams<{ locale: string }>();
  const locale = isConsumerLocale(rawLocale) ? rawLocale : "ko";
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
