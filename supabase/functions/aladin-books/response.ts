export function responseForAction(
  action: unknown,
  items: unknown[],
  books: Record<string, unknown>[],
  maxResults: number,
): { item: unknown[] } | { books: Record<string, unknown>[] } {
  if (action === "search" || action === "lookup") {
    return { item: items.slice(0, maxResults) };
  }
  return { books };
}
