"use client";

import { useMutation } from "@tanstack/react-query";

export const CONSUMER_QUERY_STALE_TIME = 30 * 60_000;
export const CONSUMER_QUERY_GC_TIME = 30 * 60_000;

export type ConsumerApiRequest = Readonly<{
  url: string;
  init?: RequestInit;
}>;

export type ConsumerApiResult = Readonly<{
  ok: boolean;
  status: number;
  body: unknown;
}>;

export class ConsumerApiQueryError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(result: ConsumerApiResult) {
    const error = typeof result.body === "object" && result.body !== null && "error" in result.body
      ? (result.body as { error?: { code?: unknown; message?: unknown } }).error
      : undefined;
    super(typeof error?.message === "string" ? error.message : "The request could not be completed.");
    this.name = "ConsumerApiQueryError";
    this.status = result.status;
    this.code = typeof error?.code === "string"
      ? error.code
      : result.status === 401
        ? "unauthorized"
        : "unavailable";
  }
}

export async function requestConsumerApi(
  request: ConsumerApiRequest,
  signal?: AbortSignal,
): Promise<ConsumerApiResult> {
  const response = await fetch(request.url, {
    ...request.init,
    ...(signal ? { signal } : {}),
    credentials: request.init?.credentials ?? "same-origin",
  });
  const body = await response.json().catch(() => null);
  return { ok: response.ok, status: response.status, body };
}

export async function queryConsumerApi<T>(
  request: ConsumerApiRequest,
  signal?: AbortSignal,
): Promise<T> {
  const result = await requestConsumerApi(request, signal);
  if (!result.ok) throw new ConsumerApiQueryError(result);
  return result.body as T;
}

export function useConsumerMutation() {
  return useMutation({
    mutationFn: (request: ConsumerApiRequest) => requestConsumerApi(request),
  });
}

export const consumerQueryKeys = {
  calendar: ["consumer", "calendar"] as const,
  calendarMonth: (year: number, month: number, filter: string) =>
    ["consumer", "calendar", year, month, filter] as const,
  library: ["consumer", "library"] as const,
  home: ["consumer", "home"] as const,
  bookDiscoveryRecommendations: (locale: string) =>
    ["consumer", "book-discovery", "recommendations", locale] as const,
  readingAnalyticsPrefix: ["consumer", "reading-analytics"] as const,
  readingAnalytics: (view: string, year: number, status: string, period: string | null) =>
    ["consumer", "reading-analytics", view, year, status, period] as const,
  book: ["consumer", "book"] as const,
  account: (locale: string) => ["consumer", "account", locale] as const,
  consent: ["consumer", "consent"] as const,
  aiConsent: (locale: string) => ["consumer", "ai-consent", locale] as const,
  aiArtifact: (kind: string, locale: string, bookId?: string) =>
    ["consumer", "ai-artifact", kind, locale, bookId ?? null] as const,
  notesHighlights: (bookId: string, locale: string) =>
    ["consumer", "notes-highlights", bookId, locale] as const,
  recallHistory: (scope: string, locale: string, bookId?: string) =>
    ["consumer", "recall-history", scope, locale, bookId ?? null] as const,
  recallSource: (locale: string, bookId: string, sourceId: string) =>
    ["consumer", "recall-source", locale, bookId, sourceId] as const,
  imagesOcr: (bookId: string, locale: string) =>
    ["consumer", "images-ocr", bookId, locale] as const,
  notifications: (locale: string) => ["consumer", "notifications", locale] as const,
};
