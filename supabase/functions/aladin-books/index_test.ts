import { assertEquals } from "https://deno.land/std@0.168.0/testing/asserts.ts";

import { createYes24BooksRequest } from "./provider.ts";
import { createBookSearchResponse } from "./response.ts";

Deno.test("YES24 request keeps the API key in the authorization header", () => {
  const request = createYes24BooksRequest("test-key", "인간동력", 10);
  const url = new URL(request.url);

  assertEquals(url.origin, "https://apis.yes24.com");
  assertEquals(url.pathname, "/v1/goods/itemList");
  assertEquals(url.searchParams.get("query"), "인간동력");
  assertEquals(url.searchParams.get("category"), "BOOK");
  assertEquals(url.searchParams.get("sort"), "RELATION");
  assertEquals(url.searchParams.get("page"), "1");
  assertEquals(url.searchParams.get("pageSize"), "10");
  assertEquals(url.searchParams.get("detail"), "Y");
  assertEquals(request.headers.get("X-Api-Key"), "test-key");
  assertEquals(request.url.includes("test-key"), false);
});

Deno.test("YES24 response preserves Flutter and web book contracts", () => {
  const response = createBookSearchResponse([{
    title: "인간동력",
    author: "이상훈",
    goodsType: "국내도서",
    publisher: "샘플출판사",
    isbn10: "899123456X",
    isbn13: "9788991234567",
    shopPrice: 18000,
    salePrice: 16200,
    cover: "https://image.yes24.com/goods/12345678/L",
    link: "https://www.yes24.com/product/goods/12345678",
    pages: 320,
    contentDetail: { bookIntroduction: "책 소개" },
  }]);

  assertEquals(response.item, [{
    title: "인간동력",
    author: "이상훈",
    cover: "https://image.yes24.com/goods/12345678/L",
    isbn: "899123456X",
    isbn13: "9788991234567",
    publisher: "샘플출판사",
    categoryName: "국내도서",
    link: "https://www.yes24.com/product/goods/12345678",
    description: "책 소개",
    priceStandard: 18000,
    priceSales: 16200,
    subInfo: { itemPage: 320 },
  }]);
  assertEquals(response.books, [{
    title: "인간동력",
    author: "이상훈",
    cover: "https://image.yes24.com/goods/12345678/L",
    isbn: "9788991234567",
    publisher: "샘플출판사",
    genre: "국내도서",
    link: "https://www.yes24.com/product/goods/12345678",
    totalPages: 320,
    price: 16200,
    description: "책 소개",
  }]);
});

Deno.test("YES24 response limits results to ten", () => {
  const response = createBookSearchResponse(
    Array.from({ length: 15 }, (_, index) => ({ title: `Book ${index + 1}` })),
  );

  assertEquals(response.item.length, 10);
  assertEquals(response.books.length, 10);
});
