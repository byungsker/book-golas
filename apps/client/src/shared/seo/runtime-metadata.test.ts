import { afterEach, describe, expect, it, vi } from "vitest";
import { runtimeSeoMetadata } from "./runtime-metadata";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("runtimeSeoMetadata", () => {
  it("중앙 설정을 페이지 메타데이터에 반영하고 런타임 연결을 표시한다", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({
      override: {
        title: "수정된 북골라스 제목",
        description: "수정된 설명",
        canonical: "https://bookgolas.byungsker.com/",
        robots: "index, follow",
        ogTitle: "공유 제목",
        ogDescription: "공유 설명",
      },
    }), { status: 200, headers: { "content-type": "application/json" } }));
    vi.stubGlobal("fetch", fetchMock);

    const metadata = await runtimeSeoMetadata("/", {
      title: { absolute: "기본 제목" },
      description: "기본 설명",
      alternates: { canonical: "https://bookgolas.byungsker.com/" },
    });

    const url = new URL(fetchMock.mock.calls[0][0] as URL);
    expect(url.searchParams.get("site")).toBe("bookgolas");
    expect(url.searchParams.get("path")).toBe("/");
    expect(metadata.title).toEqual({ absolute: "수정된 북골라스 제목" });
    expect(metadata.description).toBe("수정된 설명");
    expect(metadata.robots).toBe("index, follow");
    expect(metadata.openGraph?.title).toBe("공유 제목");
    expect(metadata.openGraph?.description).toBe("공유 설명");
    expect(metadata.other?.["byungsker-seo-runtime"]).toBe("central-v1");
  });

  it("중앙 API 연결에 실패하면 기본 메타데이터를 유지하고 연결 상태를 표시하지 않는다", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    const metadata = await runtimeSeoMetadata("/en", {
      title: { absolute: "Bookgolas" },
      description: "Default description",
    });

    expect(metadata.title).toEqual({ absolute: "Bookgolas" });
    expect(metadata.description).toBe("Default description");
    expect(metadata.other?.["byungsker-seo-runtime"]).toBeUndefined();
  });
});
