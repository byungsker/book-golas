import {
  executeThirdPartyAiOperation,
  type ThirdPartyAiConsentClient,
  type ThirdPartyAiOperationResult,
} from "../../_shared/third-party-ai-consent.ts";
import type { UserReadingProfile } from "../types.ts";
import type { AiProviderRunner } from "../../_shared/ai-usage.ts";

type ProfileCollectorLike = {
  collect(
    userId: string,
    runProviderCall: AiProviderRunner,
  ): Promise<UserReadingProfile>;
};

export function collectProfileWithConsent(
  authClient: ThirdPartyAiConsentClient,
  userId: string,
  profileCollector: ProfileCollectorLike,
  runProviderCall: AiProviderRunner,
): Promise<ThirdPartyAiOperationResult<UserReadingProfile>> {
  return executeThirdPartyAiOperation(
    authClient,
    userId,
    "open_ai",
    () => profileCollector.collect(userId, runProviderCall),
  );
}
