export function createYes24BooksRequest(
  apiKey: string,
  query: string,
  pageSize: number,
): Request {
  const url = new URL("https://apis.yes24.com/v1/goods/itemList");
  url.searchParams.set("query", query);
  url.searchParams.set("category", "BOOK");
  url.searchParams.set("sort", "RELATION");
  url.searchParams.set("page", "1");
  url.searchParams.set("pageSize", String(Math.min(Math.max(Math.trunc(pageSize), 1), 10)));
  url.searchParams.set("detail", "Y");

  return new Request(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
      "X-Api-Key": apiKey,
    },
  });
}
