import type { ChatOpenAIFields } from "@langchain/openai";
import { fetchProvider } from "./consumer-contract.ts";

type OpenAiFetch = NonNullable<NonNullable<ChatOpenAIFields["configuration"]>["fetch"]>;

const denoFetch: typeof fetch = (input, init) => fetchProvider(input, init ?? {});

export const boundedOpenAiFetch = denoFetch as unknown as OpenAiFetch;
