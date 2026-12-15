"use client";

import { useParams, useSearchParams } from "next/navigation";
import {
  CalendarFilterSchema,
  CalendarView,
  currentCalendarMonth,
  type CalendarSelection,
} from "@/_pages/calendar";

function positiveInteger(value: string | null): number | null {
  if (!value || !/^\d+$/.test(value)) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

export default function CalendarLoadingRoute() {
  const { locale: rawLocale } = useParams<{ locale: string }>();
  const locale: "ko" | "en" = rawLocale === "en" ? "en" : "ko";
  const searchParams = useSearchParams();
  const current = currentCalendarMonth();
  const requestedYear = positiveInteger(searchParams.get("year"));
  const requestedMonth = positiveInteger(searchParams.get("month"));
  const year = requestedYear && requestedYear >= 2000 && requestedYear <= 2100 ? requestedYear : current.year;
  const month = requestedMonth && requestedMonth >= 1 && requestedMonth <= 12 ? requestedMonth : current.month;
  const filterResult = CalendarFilterSchema.safeParse(searchParams.get("filter") ?? "all");
  const initialSelection: CalendarSelection = {
    year,
    month,
    filter: filterResult.success ? filterResult.data : "all",
  };

  return <CalendarView locale={locale} initialSelection={initialSelection} />;
}
