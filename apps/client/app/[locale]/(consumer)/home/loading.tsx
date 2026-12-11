"use client";

import { useParams, useSearchParams } from "next/navigation";
import { ConsumerHomeClient, getHomeBookListView } from "@/_pages/consumer-home";

export default function HomeLoading() {
  const { locale: rawLocale } = useParams<{ locale: string }>();
  const locale: "ko" | "en" = rawLocale === "en" ? "en" : "ko";
  const searchParams = useSearchParams();

  return <ConsumerHomeClient locale={locale} view={getHomeBookListView(searchParams.get("view"))} />;
}
