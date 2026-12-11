"use client";

import { useParams, useSearchParams } from "next/navigation";
import { ConsumerHomeClient } from "@/_pages/consumer-home";
import { getHomeView } from "@/_app/layouts/consumer";

export default function HomeLoading() {
  const { locale: rawLocale } = useParams<{ locale: string }>();
  const locale: "ko" | "en" = rawLocale === "en" ? "en" : "ko";
  const searchParams = useSearchParams();

  return <ConsumerHomeClient locale={locale} view={getHomeView(searchParams.get("view"))} />;
}
