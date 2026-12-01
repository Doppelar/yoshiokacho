import type { Prefecture, PrefectureRegion } from "../prefectures";

export type CompletedRegion = {
  region: PrefectureRegion;
  /** 「中国地方」のように見出しへそのまま出せる表記 */
  label: string;
  /** その地方の県数 */
  total: number;
};

/** 「北海道地方」とは言わないので、地方名がそのまま通じるものはそのまま使う */
function toRegionLabel(region: PrefectureRegion) {
  return region === "北海道" ? region : `${region}地方`;
}

/**
 * 所属する都道府県がすべて全市町村掲載を達成した地方を返す。
 *
 * 北海道のように1県しかない地方は「全県達成」と言っても情報が増えないため
 * 対象外とし、2県以上の地方だけを返す。
 */
export function getCompletedRegions(
  prefectures: readonly Prefecture[],
  completedPrefectureIds: readonly string[]
): CompletedRegion[] {
  const completed = new Set(completedPrefectureIds);
  const byRegion = new Map<PrefectureRegion, Prefecture[]>();
  for (const prefecture of prefectures) {
    const members = byRegion.get(prefecture.region) ?? [];
    members.push(prefecture);
    byRegion.set(prefecture.region, members);
  }

  return [...byRegion].flatMap(([region, members]) =>
    members.length >= 2 && members.every((item) => completed.has(item.id))
      ? [{ region, label: toRegionLabel(region), total: members.length }]
      : []
  );
}
