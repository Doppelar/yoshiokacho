import { describe, expect, it } from "vitest";
import { resolveSiteUrl } from "./site-url";

describe("サイトの正しいURL", () => {
  it("明示的に設定した公開URLを最優先する", () => {
    expect(
      resolveSiteUrl({
        NEXT_PUBLIC_WEB_URL: "https://example.com",
        VERCEL_PROJECT_PRODUCTION_URL: "prod.vercel.app",
        VERCEL_URL: "deploy-abc.vercel.app",
      })
    ).toBe("https://example.com");
  });

  it("デプロイごとのURLより本番ドメインを使う", () => {
    expect(
      resolveSiteUrl({
        VERCEL_PROJECT_PRODUCTION_URL: "prod.vercel.app",
        VERCEL_URL: "deploy-abc.vercel.app",
      })
    ).toBe("https://prod.vercel.app");
  });

  it("本番ドメインがなければデプロイごとのURLを使う", () => {
    expect(resolveSiteUrl({ VERCEL_URL: "deploy-abc.vercel.app" })).toBe(
      "https://deploy-abc.vercel.app"
    );
  });

  it("何もなければローカルのURLにする", () => {
    expect(resolveSiteUrl({})).toBe("http://localhost:3000");
    expect(resolveSiteUrl({ NEXT_PUBLIC_WEB_URL: "  " })).toBe(
      "http://localhost:3000"
    );
  });

  it("末尾のスラッシュを落とし、スキームがなければhttpsを足す", () => {
    expect(
      resolveSiteUrl({ NEXT_PUBLIC_WEB_URL: "https://example.com/" })
    ).toBe("https://example.com");
    expect(resolveSiteUrl({ NEXT_PUBLIC_WEB_URL: "example.com" })).toBe(
      "https://example.com"
    );
    expect(
      resolveSiteUrl({ NEXT_PUBLIC_WEB_URL: "http://localhost:3000/" })
    ).toBe("http://localhost:3000");
  });
});
