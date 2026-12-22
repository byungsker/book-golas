import {
  assertEquals,
  assertStringIncludes,
} from "https://deno.land/std@0.168.0/testing/asserts.ts";

import { createHandler } from "./handler.ts";
import { responseForAction } from "./response.ts";

function request(body: unknown): Request {
  return new Request("http://localhost/aladin-books", {
    method: "POST",
    headers: {
      Authorization: "Bearer test",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
}

Deno.test("aladin proxy rejects unauthenticated requests", async () => {
  const handler = createHandler({
    apiKey: "test-key",
    authenticate: () => Promise.resolve(false),
    fetchUpstream: () => Promise.reject(new Error("must not run")),
  });

  const response = await handler(request({ action: "search", query: "book" }));

  assertEquals(response.status, 401);
});

Deno.test("aladin proxy validates search input before upstream request", async () => {
  const handler = createHandler({
    apiKey: "test-key",
    authenticate: () => Promise.resolve(true),
    fetchUpstream: () => Promise.reject(new Error("must not run")),
  });

  const response = await handler(request({ action: "search", query: "" }));

  assertEquals(response.status, 400);
});

Deno.test("aladin proxy limits result count and keeps the key server-side", async () => {
  let requestedUrl = "";
  const handler = createHandler({
    apiKey: "server-key",
    authenticate: () => Promise.resolve(true),
    fetchUpstream: (input) => {
      requestedUrl = input.toString();
      return Promise.resolve(
        new Response(JSON.stringify({ item: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      );
    },
  });

  const response = await handler(
    request({ action: "search", query: "habits", maxResults: 999 }),
  );

  assertEquals(response.status, 200);
  assertStringIncludes(requestedUrl, "MaxResults=10");
  assertStringIncludes(requestedUrl, "ttbkey=server-key");
});

Deno.test("legacy mobile search action returns Aladin item shape", () => {
  const item = { title: "테스트 책", isbn13: "9780000000000" };

  assertEquals(responseForAction("search", [item], [], 10), {
    item: [item],
  });
});

Deno.test("legacy mobile ISBN lookup returns Aladin item shape", () => {
  const item = { title: "테스트 책", isbn13: "9780000000000" };

  assertEquals(responseForAction("lookup", [item], [], 10), {
    item: [item],
  });
});

Deno.test("new API consumers keep the books response shape", () => {
  const book = { title: "테스트 책", isbn: "9780000000000" };

  assertEquals(responseForAction(undefined, [], [book], 10), {
    books: [book],
  });
});

Deno.test("legacy mobile item results are capped", () => {
  const items = Array.from({ length: 12 }, (_, index) => ({ index }));

  assertEquals(
    (responseForAction("search", items, [], 10) as { item: unknown[] }).item
      .length,
    10,
  );
});
