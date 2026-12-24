import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import {
  ContractError,
  createServiceClient,
  enforceFunctionRateLimit,
  fetchProvider,
  jsonResponse,
  methodGuard,
  optionsResponse,
  parseJsonBody,
  providerFailure,
  requireInteger,
  requireProviderSecret,
  requireString,
  requireUser,
  responseForError,
} from "../_shared/consumer-contract.ts";
import { createYes24BooksRequest } from "./provider.ts";
import { createBookSearchResponse } from "./response.ts";

const MAX_RESULTS = 10;

serve(async (req: Request) => {
  if (req.method === "OPTIONS") return optionsResponse(req);

  try {
    methodGuard(req);
    const { user } = await requireUser(req);
    const body = await parseJsonBody(req);
    const query = body.query === undefined
      ? undefined
      : requireString(body, "query", 200, false);
    const isbn = body.isbn === undefined
      ? undefined
      : requireString(body, "isbn", 32, false);
    if (!query && !isbn) {
      throw new ContractError(400, "invalid_request", "query or isbn is required");
    }
    if (query && isbn) {
      throw new ContractError(400, "invalid_request", "query and isbn cannot be combined");
    }

    const maxResults = body.maxResults === undefined
      ? MAX_RESULTS
      : requireInteger(body, "maxResults", 1, MAX_RESULTS);
    const serviceClient = createServiceClient();
    await enforceFunctionRateLimit(serviceClient, user.id, "aladin-books", 30, 60);
    const apiKey = requireProviderSecret("YES24_API_KEY");
    const providerRequest = createYes24BooksRequest(
      apiKey,
      isbn ?? query ?? "",
      maxResults,
    );
    const response = await fetchProvider(providerRequest, {}, 8_000, 512 * 1024);

    if (response.status === 404) {
      return jsonResponse(createBookSearchResponse([]), req);
    }
    if (!response.ok) {
      throw new Error(`provider_status:${response.status}`);
    }

    const payload: unknown = await response.json();
    const envelope = payload && typeof payload === "object" && !Array.isArray(payload)
      ? payload as Record<string, unknown>
      : undefined;
    const data = envelope?.data && typeof envelope.data === "object" && !Array.isArray(envelope.data)
      ? envelope.data as Record<string, unknown>
      : undefined;
    const items = data?.items;
    if (envelope?.success !== true || !Array.isArray(items)) {
      const errorCode = envelope?.errorCode;
      const safeErrorCode = typeof errorCode === "string"
        ? errorCode.replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 32)
        : "unknown";
      console.error(`[aladin-books] provider response invalid; code=${safeErrorCode}`);
      throw new Error("provider_invalid_response");
    }

    return jsonResponse(createBookSearchResponse(items), req);
  } catch (error) {
    if (error instanceof ContractError) return responseForError(error, req, "aladin-books");
    const message = error instanceof Error ? error.message : "unknown";
    const safeReason = /^provider_status:\d{3}$/.test(message)
      ? message
      : message === "provider_invalid_response" || message === "provider_response_too_large" || message === "provider_timeout"
      ? message
      : error instanceof SyntaxError
      ? "provider_invalid_json"
      : "provider_transport_error";
    console.error(`[aladin-books] upstream request failed: ${safeReason}`);
    return responseForError(providerFailure(error), req, "aladin-books");
  }
});
