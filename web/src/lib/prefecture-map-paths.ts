import { routes } from "./routes";

/**
 * 都道府県の市町村地図ページ（routes の `*Map`）のパス一覧。
 *
 * 県を追加すると routes にも `*Map` が増えるので、ここは自動で追従する。
 * 全国版かどうかの判定（page-layout-utils）と sitemap の両方がこれを使う。
 */
export const PREFECTURE_MAP_PATHS: readonly string[] = Object.entries(routes)
  // japanMap は全国地図で、都道府県ではないので外す
  .filter(([name]) => name.endsWith("Map") && name !== "japanMap")
  // *Map のルートはすべて引数なし
  .map(([, route]) => (route as () => string)());

export const PREFECTURE_MAP_PATH_SET: ReadonlySet<string> = new Set(
  PREFECTURE_MAP_PATHS
);
