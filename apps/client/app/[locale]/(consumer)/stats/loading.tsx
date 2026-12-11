"use client";

import { useParams, useSearchParams } from "next/navigation";
import {
  currentCalendarMonth,
  currentReadingAnalyticsWeekStart,
  ReadingAnalyticsRequestSchema,
  ReadingAnalyticsStatusSchema,
  ReadingAnalyticsTabSchema,
  ReadingAnalyticsViewSchema,
  StatsLoading,
} from "@/_pages/stats";

function positiveInteger(value: string | null): number | undefined {
  if (!value || !/^\d+$/.test(value)) return undefined;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : undefined;
}

export default function StatsLoadingRoute() {
  const { locale: rawLocale } = useParams<{ locale: string }>();
  const locale: "ko" | "en" = rawLocale === "en" ? "en" : "ko";
  const searchParams = useSearchParams();
  const current = currentCalendarMonth();
  const viewResult = ReadingAnalyticsViewSchema.safeParse(searchParams.get("view"));
  const view = viewResult.success ? viewResult.data : "annual";
  const statusResult = ReadingAnalyticsStatusSchema.safeParse(searchParams.get("status") ?? "all");
  const sectionResult = ReadingAnalyticsTabSchema.safeParse(searchParams.get("section") ?? "overview");
  const year = positiveInteger(searchParams.get("year")) ?? current.year;
  const month = positiveInteger(searchParams.get("month")) ?? current.month;
  const weekStart = searchParams.get("weekStart") ?? currentReadingAnalyticsWeekStart();
  const customStart = searchParams.get("customStart") ?? undefined;
  const customEnd = searchParams.get("customEnd") ?? undefined;
  const parsedRequest = ReadingAnalyticsRequestSchema.safeParse({
    view,
    year,
    ...(view === "monthly" ? { month } : {}),
    ...(view === "weekly" ? { weekStart } : {}),
    ...(view === "custom" ? { customStart, customEnd } : {}),
    status: statusResult.success ? statusResult.data : "all",
  });
  const fallbackRequest = ReadingAnalyticsRequestSchema.parse({
    view: "annual",
    year: current.year,
    status: "all",
  });

  return (
    <StatsLoading
      locale={locale}
      request={parsedRequest.success ? parsedRequest.data : fallbackRequest}
      initialTab={sectionResult.success ? sectionResult.data : "overview"}
    />
  );
}
