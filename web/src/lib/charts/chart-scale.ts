/**
 * グラフの目盛りと位置を計算する純粋関数。
 * 目盛りは 1・2・2.5・5 × 10のべき乗 の切りのよい間隔にそろえる。
 */

function niceStep(span: number, targetCount: number): number {
  const raw = span / Math.max(1, targetCount);
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const normalized = raw / magnitude;
  const nice =
    normalized <= 1
      ? 1
      : normalized <= 2
        ? 2
        : normalized <= 2.5
          ? 2.5
          : normalized <= 5
            ? 5
            : 10;
  return nice * magnitude;
}

/** min〜max を含む切りのよい目盛りの配列(昇順)。 */
export function niceTicks(min: number, max: number, targetCount = 5): number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [0];
  let low = Math.min(min, max);
  let high = Math.max(min, max);
  if (low === high) {
    if (low === 0) return [0, 1];
    const pad = Math.abs(low) * 0.1;
    low -= pad;
    high += pad;
  }
  const step = niceStep(high - low, targetCount);
  const start = Math.floor(low / step) * step;
  const end = Math.ceil(high / step) * step;
  const ticks: number[] = [];
  const count = Math.round((end - start) / step);
  for (let i = 0; i <= count; i++) {
    ticks.push(Number((start + step * i).toPrecision(12)));
  }
  return ticks;
}

/** 値が軸の範囲のどこにあるか(0〜100%)。範囲外は端にそろえる。 */
export function positionPercent(
  value: number,
  domainMin: number,
  domainMax: number
): number {
  if (domainMax === domainMin) return 0;
  const ratio = ((value - domainMin) / (domainMax - domainMin)) * 100;
  return Math.min(100, Math.max(0, Math.round(ratio * 100) / 100));
}

/**
 * 「平成29年度」→「H29」、「令和元年度」→「R1」、「令和4年度末」→「R4」。
 * 和暦の年度でないラベルはそのまま返す。
 */
export function shortFiscalYearLabel(label: string): string {
  const match = label.match(/^(平成|令和)(元|\d+)年度/);
  if (!match) return label;
  const era = match[1] === "平成" ? "H" : "R";
  const year = match[2] === "元" ? "1" : match[2];
  return `${era}${year}`;
}

/** 円を億円単位の目盛り表記に(例: 200000000000 → "2,000億")。 */
export function formatOkuTick(amountYen: number): string {
  const oku = Math.round(amountYen / 100_000_000);
  return oku === 0 ? "0" : `${oku.toLocaleString("ja-JP")}億`;
}
