/**
 * 検索エンジンや共有カードに載せる、このサイトの正しいURLを決める。
 *
 * Vercel の VERCEL_URL はデプロイごとに変わる使い捨てのURL
 * （web-xxxx-doppelars-projects.vercel.app）なので、これを sitemap や
 * canonical に使うと、Googleに毎回ちがうURLを伝えることになる。
 * 本番ドメインを表す VERCEL_PROJECT_PRODUCTION_URL を先に使い、
 * VERCEL_URL はプレビュー環境のための最後の手段として残す。
 */

export type SiteUrlSource = {
  /** 明示的に設定した公開URL。設定されていればこれを最優先する */
  NEXT_PUBLIC_WEB_URL?: string;
  /** Vercel が入れる本番ドメイン（ホスト名のみ） */
  VERCEL_PROJECT_PRODUCTION_URL?: string;
  /** Vercel が入れるデプロイごとのURL（ホスト名のみ） */
  VERCEL_URL?: string;
};

const LOCAL_URL = "http://localhost:3000";

/** 末尾のスラッシュを落として、`https://example.com` の形にそろえる */
function normalize(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  return /^https?:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function resolveSiteUrl(source: SiteUrlSource): string {
  return (
    normalize(source.NEXT_PUBLIC_WEB_URL ?? "") ||
    normalize(source.VERCEL_PROJECT_PRODUCTION_URL ?? "") ||
    normalize(source.VERCEL_URL ?? "") ||
    LOCAL_URL
  );
}

/** このサイトの正しいURL（末尾にスラッシュなし） */
export const SITE_URL = resolveSiteUrl({
  // NEXT_PUBLIC_* はビルド時に置き換わるため、プロパティ参照で書く必要がある
  NEXT_PUBLIC_WEB_URL: process.env.NEXT_PUBLIC_WEB_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
  VERCEL_URL: process.env.VERCEL_URL,
});
