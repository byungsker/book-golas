import { redirect } from "next/navigation";
import { ReadingAnalyticsView } from "./ReadingAnalyticsView";
import { isConsumerLocale } from "@/shared/routing";
import {
  ReadingAnalyticsRequestSchema,
  ReadingAnalyticsStatusSchema,
  ReadingAnalyticsTabSchema,
  ReadingAnalyticsViewSchema,
} from "../api/reading-analytics-contracts";
import { currentReadingAnalyticsWeekStart } from "../model/reading-analytics";
import { currentCalendarMonth } from "@/shared/api/contracts";

function stringValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function positiveInteger(value: string | undefined): number | undefined {
  if (!value || !/^\d+$/.test(value)) return undefined;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : undefined;
}

export default async function StatsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale: rawLocale } = await params;
  if (!isConsumerLocale(rawLocale)) redirect("/ko/auth/sign-in");
  const raw = await searchParams;
  const current = currentCalendarMonth();
  const rawView = stringValue(raw?.view);
  const viewResult = ReadingAnalyticsViewSchema.safeParse(rawView);
  const view = viewResult.success ? viewResult.data : "annual";
  const rawStatus = stringValue(raw?.status);
  const statusResult = ReadingAnalyticsStatusSchema.safeParse(rawStatus ?? "all");
  const status = statusResult.success ? statusResult.data : "all";
  const rawSection = stringValue(raw?.section);
  const sectionResult = ReadingAnalyticsTabSchema.safeParse(rawSection ?? "overview");
  const section = sectionResult.success ? sectionResult.data : "overview";
  const year = positiveInteger(stringValue(raw?.year)) ?? current.year;
  const month = positiveInteger(stringValue(raw?.month)) ?? current.month;
  const weekStart = stringValue(raw?.weekStart) ?? currentReadingAnalyticsWeekStart();
  const customStart = stringValue(raw?.customStart);
  const customEnd = stringValue(raw?.customEnd);
  const parsedRequest = ReadingAnalyticsRequestSchema.safeParse({
    view,
    year,
    ...(view === "monthly" ? { month } : {}),
    ...(view === "weekly" ? { weekStart } : {}),
    ...(view === "custom" ? { customStart, customEnd } : {}),
    status,
  });
  if (!parsedRequest.success) redirect(`/${rawLocale}/stats`);

  return <ReadingAnalyticsView locale={rawLocale} request={parsedRequest.data} initialTab={section} />;
}
