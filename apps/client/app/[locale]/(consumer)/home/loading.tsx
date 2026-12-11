"use client";

import { useParams, useSearchParams } from "next/navigation";
import { ConsumerHomeClient } from "@/_pages/consumer-home/ui/ConsumerHomeClient";
import { getHomeView } from "@/_app/layouts/consumer/model/shell";
import { isConsumerLocale } from "@/shared/routing";

export default function HomeLoading() {
  const { locale: rawLocale } = useParams<{ locale: string }>();
  const locale = isConsumerLocale(rawLocale) ? rawLocale : "ko";
  const searchParams = useSearchParams();

  return <ConsumerHomeClient locale={locale} view={getHomeView(searchParams.get("view"))} />;
}
