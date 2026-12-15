import { NextRequest, NextResponse } from "next/server";
import { fetchOwnedCalendarData, CalendarFilterSchema } from "@/_app/api-routes/consumer-calendar";

export const dynamic = "force-dynamic";

function parseInteger(value: string | null): number | null {
  if (!value || !/^\d+$/.test(value)) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const year = parseInteger(params.get("year"));
  const month = parseInteger(params.get("month"));
  const filter = CalendarFilterSchema.safeParse(params.get("filter") ?? "all");

  if (year === null || year < 2000 || year > 2100 || month === null || month < 1 || month > 12 || !filter.success) {
    return NextResponse.json(
      { error: { code: "validation_error", message: "Invalid calendar selection." } },
      { status: 400, headers: { "Cache-Control": "private, no-store" } },
    );
  }

  const result = await fetchOwnedCalendarData({ year, month, filter: filter.data });
  if (result.code !== "ok" || !result.data) {
    const status = result.code === "unauthenticated" ? 401 : result.code === "not_found" ? 404 : 503;
    return NextResponse.json(
      { error: { code: result.errorCode ?? result.code, message: "Calendar data could not be loaded." } },
      { status, headers: { "Cache-Control": "private, no-store" } },
    );
  }

  return NextResponse.json(
    { data: result.data },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
