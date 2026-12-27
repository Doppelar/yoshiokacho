import type { FlowItem } from "../types";

export interface FlowNode extends FlowItem {
  /** ラベル枠の上端(px) */
  slotTop: number;
  slotHeight: number;
  /** 棒(帯)の上端と高さ(px)。金額に比例する */
  barTop: number;
  barHeight: number;
  /** まん中の棒の中で、この項目の帯がつながる上端(px) */
  centerTop: number;
}

export interface FlowLayout {
  left: FlowNode[];
  right: FlowNode[];
  centerTop: number;
  centerHeight: number;
}

interface LayoutOptions {
  height: number;
  gap: number;
  /** ラベル(名前と金額の2行)が重ならないための最小の枠の高さ */
  minSlot: number;
}

/** 1列の項目が高さに収まる、金額→px の最大の倍率 */
function columnScale(
  values: readonly number[],
  { height, gap, minSlot }: LayoutOptions
): number {
  const available = height - gap * Math.max(0, values.length - 1);
  const small = new Set<number>();
  let scale = 0;
  for (let i = 0; i <= values.length; i++) {
    const largeSum = values.reduce(
      (sum, v, index) => (small.has(index) ? sum : sum + v),
      0
    );
    const rest = available - minSlot * small.size;
    if (largeSum <= 0 || rest <= 0) return Math.max(0, scale);
    scale = rest / largeSum;
    let changed = false;
    values.forEach((v, index) => {
      if (!small.has(index) && v * scale < minSlot) {
        small.add(index);
        changed = true;
      }
    });
    if (!changed) return scale;
  }
  return scale;
}

function placeColumn(
  items: readonly FlowItem[],
  scale: number,
  centerTop: number,
  { height, gap, minSlot }: LayoutOptions
): FlowNode[] {
  const slots = items.map((item) => Math.max(minSlot, item.amountYen * scale));
  const used = slots.reduce((a, b) => a + b, 0) + gap * (items.length - 1);
  let top = Math.max(0, (height - used) / 2);
  let center = centerTop;
  return items.map((item, index) => {
    const barHeight = item.amountYen * scale;
    const node: FlowNode = {
      ...item,
      slotTop: top,
      slotHeight: slots[index],
      barTop: top + (slots[index] - barHeight) / 2,
      barHeight,
      centerTop: center,
    };
    top += slots[index] + gap;
    center += barHeight;
    return node;
  });
}

/**
 * 「入るお金 → 一般会計 → 使いみち」の流れ図の配置を計算する。
 * 帯の太さは左右・まん中で同じ倍率(金額に比例)にそろえ、
 * 小さい項目もラベルが読めるよう最小の枠の高さを確保する。
 */
export function layoutFlow(
  left: readonly FlowItem[],
  right: readonly FlowItem[],
  options: LayoutOptions
): FlowLayout {
  const total = Math.max(
    left.reduce((s, i) => s + i.amountYen, 0),
    right.reduce((s, i) => s + i.amountYen, 0)
  );
  const scale = Math.min(
    columnScale(
      left.map((i) => i.amountYen),
      options
    ),
    columnScale(
      right.map((i) => i.amountYen),
      options
    ),
    total > 0 ? options.height / total : 0
  );
  const centerHeight = total * scale;
  const centerTop = (options.height - centerHeight) / 2;
  return {
    left: placeColumn(left, scale, centerTop, options),
    right: placeColumn(right, scale, centerTop, options),
    centerTop,
    centerHeight,
  };
}

/**
 * 左端 y0 から右端 y1 へ、太さ h の帯を描く SVG パス(横幅は 0〜100)。
 */
export function ribbonPath(y0: number, y1: number, h: number): string {
  const r = (n: number) => Math.round(n * 100) / 100;
  return [
    `M0,${r(y0)}`,
    `C50,${r(y0)} 50,${r(y1)} 100,${r(y1)}`,
    `L100,${r(y1 + h)}`,
    `C50,${r(y1 + h)} 50,${r(y0 + h)} 0,${r(y0 + h)}`,
    "Z",
  ].join(" ");
}

/** 「民生費（福祉・子育て）」→「民生費」。図のラベル用に括弧書きを外す */
export function stripParenthetical(label: string): string {
  return label.replace(/[（(].*?[）)]/g, "").trim() || label;
}

const GROUP_ORDER = ["general", "grant", "bond", "other"] as const;

/**
 * 歳入の款に財源の種類を付け、種類の順(自由なお金→補助金→借金→その他)、
 * 同じ種類の中は金額の多い順に並べる。「その他」という名前の款は最後に置く。
 */
export function toRevenueFlow(
  categories: readonly { label: string; amountYen: number }[],
  groupOf: (label: string) => FlowItem["group"]
): FlowItem[] {
  const rank = (item: FlowItem) =>
    item.label === "その他"
      ? GROUP_ORDER.length
      : GROUP_ORDER.indexOf(item.group ?? "other");
  return categories
    .map((c) => ({ ...c, group: groupOf(c.label) ?? "other" }))
    .sort((a, b) => rank(a) - rank(b) || b.amountYen - a.amountYen);
}

/** 歳出の款を金額の多い順に。「その他」は最後に置く */
export function toExpenseFlow(
  categories: readonly { label: string; amountYen: number }[]
): FlowItem[] {
  return [...categories].sort((a, b) => {
    if (a.label === "その他") return 1;
    if (b.label === "その他") return -1;
    return b.amountYen - a.amountYen;
  });
}
