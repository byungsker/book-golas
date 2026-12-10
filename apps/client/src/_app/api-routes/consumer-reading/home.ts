import { NextResponse } from "next/server";
import { fetchOwnedBooks } from "@/widgets/home-book-list/index.server";
import { productErrorResponse } from "@/shared/api/product/index.server";
import { unauthorizedError, unavailableError } from "@/shared/api/product/errors";

export async function getConsumerHome() {
  const result = await fetchOwnedBooks();
  if (result.code === "unauthenticated") return productErrorResponse(unauthorizedError());
  if (result.code !== "ok") return productErrorResponse(unavailableError());

  return NextResponse.json(
    { books: result.books },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
