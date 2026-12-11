import assert from "node:assert/strict";
import type { UserReadingProfile } from "../types.ts";
import {
  THIRD_PARTY_AI_CONSENT_VERSION,
  type ThirdPartyAiConsentClient,
} from "../../_shared/third-party-ai-consent.ts";
import type { AiProviderRunner } from "../../_shared/ai-usage.ts";
import { collectProfileWithConsent } from "./profile-consent.ts";

function consentClient(receipt: Record<string, unknown> | null): ThirdPartyAiConsentClient {
  const filter = {
    eq: () => filter,
    maybeSingle: () => Promise.resolve({ data: receipt, error: null }),
  };
  return { from: () => ({ select: () => filter }) };
}

const profile: UserReadingProfile = {
  userId: "user-a",
  books: [],
  stats: {
    totalBooksCompleted: 0,
    averageRating: 0,
    favoriteGenres: [],
    averageCompletionDays: 0,
    highEngagementBookCount: 0,
  },
  interests: { topHighlights: [], keywords: [] },
};

for (const scenario of [
  { name: "missing consent", receipt: null, allowed: false },
  { name: "stale consent", receipt: { status: "granted", version: "third-party-ai-v1" }, allowed: false },
  { name: "current consent", receipt: { status: "granted", version: THIRD_PARTY_AI_CONSENT_VERSION }, allowed: true },
]) {
  Deno.test(`recommendation profile collection with ${scenario.name}`, async () => {
    let collectionCalls = 0;
    let providerCalls = 0;
    const runProviderCall: AiProviderRunner = async (_input, _context, operation) => (await operation()).value;
    const result = await collectProfileWithConsent(
      consentClient(scenario.receipt),
      "user-a",
      {
        collect: async (_userId, run) => {
          collectionCalls += 1;
          await run("interest query", {
            functionName: "recommend-next-books",
            feature: "recommend-next-books.interest-embedding",
            provider: "open_ai",
            model: "text-embedding-3-small",
            promptVersion: "test-v1",
            maxOutputTokens: 0,
          }, () => {
            providerCalls += 1;
            return Promise.resolve({
              value: true,
              usage: { input_tokens: 1, output_tokens: 0, total_tokens: 1 },
            });
          });
          return profile;
        },
      },
      runProviderCall,
    );

    assert.deepEqual(result, scenario.allowed ? { allowed: true, value: profile } : { allowed: false });
    assert.equal(collectionCalls, Number(scenario.allowed));
    assert.equal(providerCalls, Number(scenario.allowed));
  });
}
