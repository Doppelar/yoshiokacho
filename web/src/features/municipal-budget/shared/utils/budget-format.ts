/**
 * 円を「1,752.2」「億円」のように数値と単位に分ける(大きな数字の表示用)。
 * 1兆円以上は「1兆2,534.9」「億円」。1億円未満は万円単位。
 */
export function formatOkuParts(amountYen: number): {
  value: string;
  unit: string;
} {
  const sign = amountYen < 0 ? "-" : "";
  const abs = Math.abs(amountYen);
  if (abs < 100_000_000) {
    return {
      value: `${sign}${Math.round(abs / 10_000).toLocaleString("ja-JP")}`,
      unit: "万円",
    };
  }
  const okuTenths = Math.round(abs / 10_000_000);
  const cho = Math.floor(okuTenths / 100_000);
  const restOku = (okuTenths % 100_000) / 10;
  const okuText = restOku.toLocaleString("ja-JP", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  return {
    value: cho > 0 ? `${sign}${cho}兆${okuText}` : `${sign}${okuText}`,
    unit: "億円",
  };
}

/** 増減率を「+6.4%」「-0.3%」「±0%」で */
export function formatChangeRate(rate: number): string {
  if (rate === 0) return "±0%";
  return rate > 0 ? `+${rate}%` : `${rate}%`;
}

/** 円を「674.3億円」のように短く(図のラベル用) */
export function formatOkuShort(amountYen: number): string {
  const { value, unit } = formatOkuParts(amountYen);
  return `${value}${unit}`;
}

/** 前年度からの増減率(%)。小数第1位まで。前年度が0以下なら0 */
export function changeRatePercent(current: number, previous: number): number {
  if (previous <= 0) return 0;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

/** 1人あたりの金額を「44.1」「万円」に分ける。人口が0以下なら0 */
export function perCapitaManParts(
  amountYen: number,
  population: number
): { value: string; unit: string } {
  const yen = population > 0 ? amountYen / population : 0;
  return {
    value: (Math.round(yen / 1_000) / 10).toLocaleString("ja-JP"),
    unit: "万円",
  };
}
