import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { fetchOwnedProgressHistory, updateReadingProgress } from "@/features/reading-progress/index.server";
import { getBook, updateBook } from "@/entities/book/index.server";
import { BookIdSchema, BookSchema, RecordIdSchema } from "@/shared/api/contracts";
import { revalidatePath } from "next/cache";
import { POST } from "./route";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/features/reading-progress/index.server", async () => {
  const { ProgressUiMutationRequestSchema } = await import("@/features/reading-progress/api/progress-ui-contracts");
  const { applyProgressFixture, applyProgressScheduleFixture } = await import("@/features/reading-progress/model/progress-fixtures");
  return {
    updateReadingProgress: vi.fn(),
    fetchOwnedProgressHistory: vi.fn(),
    ProgressUiMutationRequestSchema,
    applyProgressFixture,
    applyProgressScheduleFixture,
  };
});
vi.mock("@/entities/book/index.server", () => ({ getBook: vi.fn(), updateBook: vi.fn() }));

const bookId = BookIdSchema.parse("00000000-0000-4000-8000-000000004341");
const requestId = RecordIdSchema.parse("00000000-0000-4000-8000-000000005345");
const book = BookSchema.parse({
  id: bookId,
  title: "The Reading Atlas",
  author: "Mina Park",
  startDate: "2026-09-01T00:00:00.000Z",
  targetDate: "2026-09-30T00:00:00.000Z",
  imageUrl: null,
  currentPage: 100,
  totalPages: 240,
  status: "reading",
  attemptCount: 1,
  dailyTargetPages: 18,
  priority: 2,
  pausedAt: null,
  plannedStartDate: null,
  deletedAt: null,
  genre: "essay",
  publisher: "Bookgolas Press",
  isbn: "9780306406157",
  rating: null,
  review: null,
  reviewLink: null,
  aladinUrl: null,
  longReview: null,
  price: 18000,
  createdAt: "2026-09-01T00:00:00.000Z",
  updatedAt: "2026-09-16T00:05:00.000Z",
});

const payload = {
  locale: "en" as const,
  bookId,
  currentPage: 100,
  expectedCurrentPage: 84,
  idempotencyKey: requestId,
  readingTime: 900,
};

function request(body: typeof payload, fixture?: string, validHeaders = true) {
  const revision = String(body.expectedCurrentPage);
  return new NextRequest("http://localhost/api/consumer/progress", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(validHeaders ? {
        "If-Match": `"${revision}"`,
        "X-Bookgolas-Action-Key": `${body.bookId}:progress:${revision}:${body.idempotencyKey}`,
      } : {}),
      ...(fixture ? { Cookie: `bookgolas-route-fixture=${fixture}` } : {}),
    },
    body: JSON.stringify(body),
  });
}

function scheduleRequest(expectedUpdatedAt = book.updatedAt ?? "") {
  const body = {
    action: "update_schedule" as const,
    locale: "en" as const,
    bookId,
    dailyTargetPages: 20,
    expectedUpdatedAt,
    idempotencyKey: requestId,
  };
  return new NextRequest("http://localhost/api/consumer/progress", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "If-Match": `"${expectedUpdatedAt}"`,
      "X-Bookgolas-Action-Key": `${bookId}:schedule:${expectedUpdatedAt}:${requestId}`,
    },
    body: JSON.stringify(body),
  });
}

describe("/api/consumer/progress", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
    delete process.env.BOOKGOLAS_ROUTE_TEST_MODE;
  });

  it("returns one atomic book and history response for the owner", async () => {
    vi.mocked(updateReadingProgress).mockResolvedValue({ ok: true, book, historyRecorded: true });
    vi.mocked(fetchOwnedProgressHistory).mockResolvedValue({
      history: [{ id: requestId, bookId, page: 100, previousPage: 84, readingTime: 900, createdAt: book.updatedAt ?? "2026-09-16T00:05:00.000Z" }],
      code: "ok",
      authenticated: true,
    });

    const response = await POST(request(payload));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      kind: "updated",
      book,
      historyRecorded: true,
      duplicate: false,
      history: [{ page: 100, previousPage: 84 }],
    });
    expect(updateReadingProgress).toHaveBeenCalledWith(payload);
    expect(fetchOwnedProgressHistory).toHaveBeenCalledWith(bookId);
    expect(revalidatePath).toHaveBeenCalledWith(`/en/books/${bookId}`);
  });

  it("rejects caller ownership fields before the atomic action", async () => {
    const response = await POST(new NextRequest("http://localhost/api/consumer/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, user_id: "foreign-user" }),
    }));
    expect(response.status).toBe(400);
    expect((await response.json()).error.code).toBe("validation_error");
    expect(updateReadingProgress).not.toHaveBeenCalled();
  });

  it("returns the saved book and flags a separate history read failure", async () => {
    vi.mocked(updateReadingProgress).mockResolvedValue({ ok: true, book, historyRecorded: true });
    vi.mocked(fetchOwnedProgressHistory).mockResolvedValue({ history: [], code: "unavailable", authenticated: true });

    const response = await POST(request(payload));
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ kind: "updated", book, historyRecorded: true, historyState: "error" });
    expect(body).not.toHaveProperty("history");
    expect(updateReadingProgress).toHaveBeenCalledTimes(1);
    expect(fetchOwnedProgressHistory).toHaveBeenCalledWith(bookId);
  });

  it("keeps stale writes on the conflict path", async () => {
    process.env.BOOKGOLAS_ROUTE_TEST_MODE = "enabled";
    process.env.NEXT_PUBLIC_SUPABASE_URL = "http://127.0.0.1:54321";
    const response = await POST(request(payload, "progress-stale"));
    expect(response.status).toBe(409);
    expect((await response.json()).error.code).toBe("conflict");
    expect(updateReadingProgress).not.toHaveBeenCalled();
  });

  it("replays a duplicate fixture without adding another history event", async () => {
    process.env.BOOKGOLAS_ROUTE_TEST_MODE = "enabled";
    process.env.NEXT_PUBLIC_SUPABASE_URL = "http://127.0.0.1:54321";
    const first = await POST(request(payload, "progress-duplicate"));
    const second = await POST(request(payload, "progress-duplicate"));
    const firstBody = await first.json();
    const secondBody = await second.json();
    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(firstBody.duplicate).toBe(false);
    expect(secondBody.duplicate).toBe(true);
    expect(secondBody.history).toHaveLength(firstBody.history.length);
  });

  it("turns a history failure into a typed error", async () => {
    process.env.BOOKGOLAS_ROUTE_TEST_MODE = "enabled";
    process.env.NEXT_PUBLIC_SUPABASE_URL = "http://127.0.0.1:54321";
    const response = await POST(request(payload, "progress-server-error"));
    expect(response.status).toBe(503);
    expect((await response.json()).error.code).toBe("history_unavailable");
  });

  it("rejects missing mutation preconditions", async () => {
    const response = await POST(request(payload, undefined, false));
    expect(response.status).toBe(428);
    expect((await response.json()).error.code).toBe("precondition_required");
    expect(updateReadingProgress).not.toHaveBeenCalled();
  });

  it("updates an owner-scoped daily target with book revision CAS", async () => {
    vi.mocked(getBook).mockResolvedValue({ ok: true, value: book });
    vi.mocked(updateBook).mockResolvedValue({ ok: true, value: { ...book, dailyTargetPages: 20 } });
    const response = await POST(scheduleRequest());
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ kind: "schedule_updated", book: { dailyTargetPages: 20 } });
    expect(updateBook).toHaveBeenCalledWith({ bookId, dailyTargetPages: 20 }, undefined, book.updatedAt);
  });

  it("rejects a stale daily target before the owner-scoped update", async () => {
    vi.mocked(getBook).mockResolvedValue({ ok: true, value: { ...book, updatedAt: "2026-09-16T00:06:00.000Z" } });
    const response = await POST(scheduleRequest());
    expect(response.status).toBe(409);
    expect((await response.json()).error.code).toBe("conflict");
    expect(updateBook).not.toHaveBeenCalled();
  });
});
