import { redirect } from "next/navigation";
import { CalendarView, type CalendarSelection } from "./CalendarView";
import { isConsumerLocale } from "@/shared/routing";
import { currentCalendarMonth } from "@/shared/api/contracts";
import { CalendarFilterSchema } from "../api/calendar-contracts";


function positiveInteger(value: string | string[] | undefined): number | null {
  const candidate = Array.isArray(value) ? value[0] : value;
  if (!candidate || !/^\d+$/.test(candidate)) return null;
  const parsed = Number(candidate);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

export default async function CalendarPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  if (!isConsumerLocale(locale)) redirect("/ko/auth/sign-in");

  const rawSearchParams = await searchParams;
  const current = currentCalendarMonth();
  const requestedYear = positiveInteger(rawSearchParams?.year);
  const requestedMonth = positiveInteger(rawSearchParams?.month);
  const year = requestedYear && requestedYear >= 2000 && requestedYear <= 2100 ? requestedYear : current.year;
  const month = requestedMonth && requestedMonth >= 1 && requestedMonth <= 12 ? requestedMonth : current.month;
  const rawFilter = Array.isArray(rawSearchParams?.filter) ? rawSearchParams.filter[0] : rawSearchParams?.filter;
  const filterResult = CalendarFilterSchema.safeParse(rawFilter ?? "all");
  const filter = filterResult.success ? filterResult.data : "all";
  const initialSelection: CalendarSelection = { year, month, filter };
  return <CalendarView locale={locale} initialSelection={initialSelection} />;
}
