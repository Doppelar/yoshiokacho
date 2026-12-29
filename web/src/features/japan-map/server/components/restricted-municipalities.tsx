import "server-only";
import { listRestrictedMunicipalities } from "@/features/region-map/shared/utils/publication-restrictions";
import { PREFECTURES } from "../../shared/prefectures";

/** 議会の資料の利用規約のため、掲載を控えている（要確認の）市町村の全国一覧。 */
export function RestrictedMunicipalities() {
  const items = listRestrictedMunicipalities(PREFECTURES.map((p) => p.id));
  if (items.length === 0) return null;
  const prefectureNames = new Map(PREFECTURES.map((p) => [p.id, p.name]));
  const byPrefecture = new Map<string, typeof items>();
  for (const item of items) {
    byPrefecture.set(item.prefectureId, [
      ...(byPrefecture.get(item.prefectureId) ?? []),
      item,
    ]);
  }
  const prohibitedCount = items.filter(
    (item) => item.reason === "無断引用禁止"
  ).length;

  return (
    <section
      aria-labelledby="restricted-municipalities"
      className="mt-5 border-t border-border pt-5"
    >
      <h2
        id="restricted-municipalities"
        className="text-sm font-bold text-mirai-text"
      >
        要確認の自治体（全国{items.length}自治体）
      </h2>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        議会の資料の利用規約で、無断引用を禁止している{prohibitedCount}
        自治体と、事前の相談・許可を求めている
        {items.length - prohibitedCount}
        自治体です。確認が取れるまで、みらい議会の掲載を控えています。無断引用禁止の自治体は掲載率の分母からも除いています。
      </p>
      <dl className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1 text-sm sm:grid-cols-2">
        {[...byPrefecture].map(([prefectureId, municipalities]) => (
          <div key={prefectureId} className="flex gap-2">
            <dt className="shrink-0 font-bold">
              {prefectureNames.get(prefectureId) ?? prefectureId}
            </dt>
            <dd className="text-mirai-text-secondary">
              {municipalities
                .map((item) =>
                  item.reason === "無断引用禁止"
                    ? item.name
                    : `${item.name}（事前相談）`
                )
                .join("・")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
