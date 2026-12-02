import type { PrefectureRegion } from "../prefectures";
import type { CompletedRegion } from "./get-completed-regions";

/**
 * 地方ごと達成した県を、県単位の一覧から取り除く。
 *
 * 「中国地方は全5県で達成！」と書いてあるのに鳥取・島根・岡山・広島・山口の
 * カードが並ぶと同じことを二度言うことになるため、地方の表記だけを残す。
 */
export function excludeCompletedRegionPrefectures<
  T extends { region: PrefectureRegion },
>(
  prefectures: readonly T[],
  completedRegions: readonly CompletedRegion[]
): T[] {
  const regions = new Set(completedRegions.map((item) => item.region));
  return prefectures.filter((prefecture) => !regions.has(prefecture.region));
}
