import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import {
  generateChartsGoalsFixtureInsight,
  setChartsGoalsFixtureGoal,
  ChartsGoalsMutationRequestSchema,
  ReadingAnalyticsRequestSchema,
  MAX_READING_ANALYTICS_INSIGHTS,
  ReadingAnalyticsInsightSuccessSchema,
  ReadingAnalyticsInsightsSchema,
  fetchOwnedReadingAnalyticsData,
} from "@/_pages/stats/index.server";
import { getConsumerRouteFixture } from "@/shared/config";
import { createServerSupabaseClient } from "@/shared/api/supabase/index.server";
import { ReadingGoalUpdateSuccessSchema } from "@/shared/api/contracts";
import { generateReadingInsights } from "@/shared/api/product/adapters";
import {
  consentRequiredError,
  conflictError,
  offlineError,
  quotaExceededError,
  unauthorizedError,
  unavailableError,
  validationError,
  type ProductError,
} from "@/shared/api/product/errors";

function privateError(error: ProductError): NextResponse {
  const response = NextResponse.json({ error }, { status: error.status });
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

function privateSuccess(input: { year: number; targetBooks: number; updatedAt: string }): NextResponse {
  const body = ReadingGoalUpdateSuccessSchema.parse({ kind: "goal_updated", ...input });
  const response = NextResponse.json(body, { status: 200 });
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

function privateInsightSuccess(input: { requestKey: string; insights: unknown }): NextResponse {
  const insights = ReadingAnalyticsInsightsSchema.safeParse(input.insights);
  if (!insights.success) return privateError(unavailableError("The reading insight response is invalid."));
  const body = ReadingAnalyticsInsightSuccessSchema.parse({
    kind: "insight_generated",
    requestKey: input.requestKey,
    insights: insights.data,
  });
  const response = NextResponse.json(body, { status: 200 });
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

function fixtureError(fixture: string): ProductError | null {
  if (fixture === "charts-goals-unauthorized") return unauthorizedError();
  if (fixture === "charts-goals-offline") return offlineError("Reading statistics are offline.");
  if (fixture === "charts-goals-quota") return quotaExceededError("Reading statistics quota is unavailable.");
  if (fixture === "charts-goals-consent") return consentRequiredError("Reading statistics consent is required.");
  if (fixture === "charts-goals-network" || fixture === "charts-goals-error") return unavailableError("Reading statistics are temporarily unavailable.");
  return null;
}

function positiveInteger(value: string | null): number | null {
  if (!value || !/^\d+$/.test(value)) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

export async function getConsumerChartsGoals(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const view = params.get("view") ?? "annual";
  const parsed = ReadingAnalyticsRequestSchema.safeParse({
    view,
    year: positiveInteger(params.get("year")),
    status: params.get("status") ?? "all",
    ...(view === "monthly" ? { month: positiveInteger(params.get("month")) } : {}),
    ...(view === "weekly" ? { weekStart: params.get("weekStart") } : {}),
    ...(view === "custom"
      ? { customStart: params.get("customStart"), customEnd: params.get("customEnd") }
      : {}),
  });
  if (!parsed.success) return privateError(validationError());

  const result = await fetchOwnedReadingAnalyticsData(parsed.data);
  if (!result.data || result.code !== "ok") {
    if (result.errorCode === "unauthorized") return privateError(unauthorizedError());
    if (result.errorCode === "validation_error") return privateError(validationError());
    if (result.errorCode === "offline") return privateError(offlineError("Reading statistics are offline."));
    if (result.errorCode === "consent_required") return privateError(consentRequiredError("Reading statistics consent is required."));
    if (result.errorCode === "quota_exceeded") return privateError(quotaExceededError("Reading statistics quota is unavailable."));
    return privateError(unavailableError());
  }

  const response = NextResponse.json({ data: result.data });
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export async function postConsumerChartsGoals(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return privateError(validationError());
  }

  const parsed = ChartsGoalsMutationRequestSchema.safeParse(body);
  if (!parsed.success) return privateError(validationError());

  const input = parsed.data;
  const fixture = getConsumerRouteFixture(request.cookies.get("bookgolas-route-fixture")?.value);
  if (fixture?.startsWith("charts-goals-")) {
    if ("action" in input) {
      const result = generateChartsGoalsFixtureInsight(fixture);
      if (!result.ok) return privateError(result.error);
      return privateInsightSuccess({ requestKey: input.requestKey, insights: result.value });
    }
    const error = fixtureError(fixture);
    if (error) return privateError(error);
    const result = setChartsGoalsFixtureGoal({ fixture, year: input.year, targetBooks: input.targetBooks });
    if (!result.ok) return privateError(result.error);
    const updatedAt = new Date().toISOString();
    revalidatePath(`/${input.locale}/stats`);
    return privateSuccess({ year: input.year, targetBooks: input.targetBooks, updatedAt });
  }

  let supabase;
  try {
    supabase = await createServerSupabaseClient();
  } catch {
    return privateError(unavailableError());
  }
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError) return privateError(unavailableError());
  if (!user) return privateError(unauthorizedError());

  if ("action" in input) {
    const result = await generateReadingInsights(input.locale, {
      factory: () => Promise.resolve(supabase),
      signal: request.signal,
    });
    if (!result.ok) return privateError(result.error);
    return privateInsightSuccess({
      requestKey: input.requestKey,
      insights: result.value.slice(0, MAX_READING_ANALYTICS_INSIGHTS),
    });
  }

  const now = new Date().toISOString();
  const existing = await supabase
    .from("reading_goals")
    .select("id")
    .eq("user_id", user.id)
    .eq("year", input.year)
    .maybeSingle();

  if (existing.error) return privateError(unavailableError());

  if (existing.data?.id) {
    const updated = await supabase
      .from("reading_goals")
      .update({ target_books: input.targetBooks, updated_at: now })
      .eq("id", existing.data.id)
      .eq("user_id", user.id)
      .eq("year", input.year);
    if (updated.error) return privateError(conflictError("The reading goal changed. Try again."));
  } else {
    const inserted = await supabase
      .from("reading_goals")
      .insert({ user_id: user.id, year: input.year, target_books: input.targetBooks, created_at: now, updated_at: now });
    if (inserted.error) return privateError(conflictError("The reading goal could not be saved."));
  }

  revalidatePath(`/${input.locale}/stats`);
  return privateSuccess({ year: input.year, targetBooks: input.targetBooks, updatedAt: now });
}
