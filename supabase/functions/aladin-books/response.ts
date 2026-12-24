const MAX_RESULTS = 10;

type Yes24Book = {
  title?: unknown;
  author?: unknown;
  goodsType?: unknown;
  publisher?: unknown;
  isbn10?: unknown;
  isbn13?: unknown;
  shopPrice?: unknown;
  salePrice?: unknown;
  cover?: unknown;
  link?: unknown;
  pages?: unknown;
  contentDetail?: unknown;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function asNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return Math.trunc(value);
  }
  if (typeof value === "string" && /^\d+$/.test(value)) return Number(value);
  return null;
}

function normalizeBook(value: unknown): Record<string, unknown> {
  const row = asRecord(value) as Yes24Book;
  const details = asRecord(row.contentDetail);
  const isbn10 = asString(row.isbn10);
  const isbn13 = asString(row.isbn13);
  const shopPrice = asNumber(row.shopPrice);
  const salePrice = asNumber(row.salePrice);
  const pages = asNumber(row.pages);
  const description = asString(details.bookIntroduction);

  return {
    title: asString(row.title) ?? "",
    author: asString(row.author) ?? "",
    cover: asString(row.cover),
    isbn: isbn10 ?? isbn13,
    isbn13,
    publisher: asString(row.publisher),
    categoryName: asString(row.goodsType),
    link: asString(row.link),
    description,
    priceStandard: shopPrice ?? salePrice,
    priceSales: salePrice ?? shopPrice,
    subInfo: pages === null ? null : { itemPage: pages },
  };
}

export function createBookSearchResponse(items: unknown[]): {
  item: Record<string, unknown>[];
  books: Record<string, unknown>[];
} {
  const item = items.slice(0, MAX_RESULTS).map(normalizeBook);
  const books = item.map((row) => ({
    title: row.title,
    author: row.author,
    cover: row.cover,
    isbn: row.isbn13 ?? row.isbn,
    publisher: row.publisher,
    genre: row.categoryName,
    link: row.link,
    totalPages: asNumber(asRecord(row.subInfo).itemPage),
    price: row.priceSales ?? row.priceStandard,
    description: row.description,
  }));

  return { item, books };
}
