/**
 * 円単位の金額を「◯億◯万円」形式の日本語表記に変換する。
 * 万円未満は切り捨てる(出典資料も万円未満四捨五入のため、端数表示は行わない)。
 */
export function formatYenInOku(amountYen: number): string {
  const sign = amountYen < 0 ? "-" : "";
  const abs = Math.floor(Math.abs(amountYen) / 10_000) * 10_000;

  const oku = Math.floor(abs / 100_000_000);
  const man = Math.floor((abs % 100_000_000) / 10_000);

  if (oku === 0 && man === 0) return `${sign}0円`;
  if (oku === 0) return `${sign}${man.toLocaleString("ja-JP")}万円`;
  if (man === 0) return `${sign}${oku.toLocaleString("ja-JP")}億円`;
  return `${sign}${oku.toLocaleString("ja-JP")}億${man.toLocaleString("ja-JP")}万円`;
}

/** 構成比(%)。小数第1位まで。 */
export function toPercentageOfTotal(
  amountYen: number,
  totalYen: number
): number {
  if (totalYen === 0) return 0;
  return Math.round((amountYen / totalYen) * 1000) / 10;
}
