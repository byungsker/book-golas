
import { createServerSupabaseClient } from "@/shared/api/supabase/index.server";
import {
  consumerBookSelect,
  isBookId,
  parseConsumerBook,
  type ConsumerBook,
} from "@/entities/book";
import { isConsumerLocale } from "@/shared/routing";
import { RequestIdSchema } from "@/shared/api/contracts";

type UpdateReadingProgressInput = {
  locale: string;
  bookId: string;
  currentPage: number;
  expectedCurrentPage: number;
  idempotencyKey: string;
  readingTime?: number;
};

export type UpdateReadingProgressResult =
  | { ok: true; book: ConsumerBook; historyRecorded: boolean }
  | {
      ok: false;
      code:
        | "invalid_input"
        | "unauthenticated"
        | "not_found"
        | "conflict"
        | "unavailable";
    };

export async function updateReadingProgress(
  input: UpdateReadingProgressInput,
): Promise<UpdateReadingProgressResult> {
  if (
    !isConsumerLocale(input.locale) ||
    !isBookId(input.bookId) ||
    !Number.isSafeInteger(input.currentPage) ||
    input.currentPage < 0 ||
    !Number.isSafeInteger(input.expectedCurrentPage) ||
    input.expectedCurrentPage < 0 ||
    !RequestIdSchema.safeParse(input.idempotencyKey).success ||
    (input.readingTime !== undefined &&
      (!Number.isSafeInteger(input.readingTime) ||
        input.readingTime < 0 ||
        input.readingTime > 28_800))
  ) {
    return { ok: false, code: "invalid_input" };
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) return { ok: false, code: "unauthenticated" };

    const { data: currentBookData, error: bookReadError } = await supabase
      .from("books")
      .select(consumerBookSelect)
      .eq("id", input.bookId)
      .eq("user_id", user.id)
      .is("deleted_at", null)
      .maybeSingle();

    if (bookReadError) return { ok: false, code: "unavailable" };
    if (!currentBookData || typeof currentBookData !== "object") {
      return { ok: false, code: "not_found" };
    }

    if (!parseConsumerBook(currentBookData as Record<string, unknown>)) {
      return { ok: false, code: "unavailable" };
    }

    const { data: progressData, error: progressError } = await supabase.rpc(
      "update_reading_progress",
      {
        p_book_id: input.bookId,
        p_current_page: input.currentPage,
        p_expected_current_page: input.expectedCurrentPage,
        p_idempotency_key: input.idempotencyKey,
        p_reading_time: input.readingTime ?? 0,
      },
    );

    if (progressError) {
      return { ok: false, code: mapProgressError(progressError) };
    }

    const progressResult = getProgressResult(progressData);
    if (
      !progressResult ||
      typeof progressResult.history_recorded !== "boolean" ||
      typeof progressResult.current_page !== "number" ||
      !Number.isSafeInteger(progressResult.current_page) ||
      typeof progressResult.status !== "string" ||
      typeof progressResult.updated_at !== "string"
    ) {
      return { ok: false, code: "unavailable" };
    }

    const book = parseConsumerBook({
      ...(currentBookData as Record<string, unknown>),
      current_page: progressResult.current_page,
      status: progressResult.status,
      updated_at: progressResult.updated_at,
    });
    if (!book) return { ok: false, code: "unavailable" };

    return {
      ok: true,
      book,
      historyRecorded: progressResult.history_recorded,
    };
  } catch {
    return { ok: false, code: "unavailable" };
  }
}

function getProgressResult(data: unknown): Record<string, unknown> | null {
  const result = Array.isArray(data) ? data[0] : data;
  return result && typeof result === "object"
    ? (result as Record<string, unknown>)
    : null;
}

function mapProgressError(error: { code?: string; message?: string }) {
  if (error.code === "42501" || error.message === "unauthorized") {
    return "unauthenticated" as const;
  }
  if (error.code === "P0002" || error.message === "book_not_found") {
    return "not_found" as const;
  }
  if (error.code === "P0001") return "conflict" as const;
  if (error.code === "22023") return "invalid_input" as const;
  return "unavailable" as const;
}
