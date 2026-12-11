import type { PrefectureRegion } from "./prefectures";

/**
 * 地方ごとのまとめサイト。全国地図の「都道府県を選ぶ」で、地方名からここへ案内する。
 */
export const REGION_LINKS: Partial<Record<PrefectureRegion, string>> = {
  東北: "https://mirai-gikai-okiba-tohoku-masa-61a0.vercel.app/",
};
