import { describe, expect, it } from "vitest";
import {
  layoutFlow,
  ribbonPath,
  stripParenthetical,
  toExpenseFlow,
  toRevenueFlow,
} from "./flow-layout";

const options = { height: 400, gap: 6, minSlot: 30 };

describe("layoutFlow", () => {
  const left = [
    { label: "市税", amountYen: 600 },
    { label: "国庫支出金", amountYen: 300 },
    { label: "市債", amountYen: 100 },
  ];
  const right = [
    { label: "民生費", amountYen: 700 },
    { label: "教育費", amountYen: 200 },
    { label: "議会費", amountYen: 10 },
    { label: "その他", amountYen: 90 },
  ];

  it("帯の太さは金額に比例し、左右で同じ倍率", () => {
    const layout = layoutFlow(left, right, options);
    const scaleLeft = layout.left[0].barHeight / 600;
    const scaleRight = layout.right[0].barHeight / 700;
    expect(scaleLeft).toBeCloseTo(scaleRight, 6);
    expect(layout.centerHeight).toBeCloseTo(scaleLeft * 1000, 6);
  });

  it("どの列も高さに収まり、ラベル枠は重ならない", () => {
    const layout = layoutFlow(left, right, options);
    for (const column of [layout.left, layout.right]) {
      for (let i = 1; i < column.length; i++) {
        const prev = column[i - 1];
        expect(column[i].slotTop).toBeGreaterThanOrEqual(
          prev.slotTop + prev.slotHeight
        );
      }
      const last = column.at(-1);
      expect(last && last.slotTop + last.slotHeight).toBeLessThanOrEqual(
        options.height + 1e-6
      );
    }
  });

  it("小さい項目にも最小の枠の高さを確保する", () => {
    const layout = layoutFlow(left, right, options);
    expect(layout.right[2].slotHeight).toBe(30);
    expect(layout.right[2].barHeight).toBeLessThan(30);
  });

  it("まん中の棒の中で、帯は順に積み重なる", () => {
    const layout = layoutFlow(left, right, options);
    expect(layout.left[0].centerTop).toBeCloseTo(layout.centerTop, 6);
    expect(layout.left[1].centerTop).toBeCloseTo(
      layout.centerTop + layout.left[0].barHeight,
      6
    );
  });

  it("金額がすべて0でも壊れない", () => {
    const layout = layoutFlow(
      [{ label: "a", amountYen: 0 }],
      [{ label: "b", amountYen: 0 }],
      options
    );
    expect(layout.centerHeight).toBe(0);
    expect(layout.left[0].barHeight).toBe(0);
  });
});

describe("ribbonPath", () => {
  it("左端から右端へ太さhの帯を描く", () => {
    expect(ribbonPath(10, 20, 5)).toBe(
      "M0,10 C50,10 50,20 100,20 L100,25 C50,25 50,15 0,15 Z"
    );
  });
});

describe("stripParenthetical", () => {
  it("括弧書きを外す", () => {
    expect(stripParenthetical("民生費（福祉・子育て）")).toBe("民生費");
    expect(stripParenthetical("公債費(借金の返済)")).toBe("公債費");
    expect(stripParenthetical("市税")).toBe("市税");
  });
});

describe("toRevenueFlow", () => {
  it("財源の種類の順、同じ種類は金額の多い順、その他は最後", () => {
    const groups: Record<string, "general" | "grant" | "bond"> = {
      市税: "general",
      地方交付税: "general",
      国庫支出金: "grant",
      市債: "bond",
    };
    const result = toRevenueFlow(
      [
        { label: "その他", amountYen: 50 },
        { label: "市債", amountYen: 10 },
        { label: "国庫支出金", amountYen: 300 },
        { label: "諸収入", amountYen: 40 },
        { label: "地方交付税", amountYen: 100 },
        { label: "市税", amountYen: 600 },
      ],
      (label) => groups[label]
    );
    expect(result.map((r) => r.label)).toEqual([
      "市税",
      "地方交付税",
      "国庫支出金",
      "市債",
      "諸収入",
      "その他",
    ]);
    expect(result[4].group).toBe("other");
  });
});

describe("toExpenseFlow", () => {
  it("金額の多い順、その他は最後", () => {
    expect(
      toExpenseFlow([
        { label: "その他", amountYen: 500 },
        { label: "教育費", amountYen: 100 },
        { label: "民生費", amountYen: 300 },
      ]).map((r) => r.label)
    ).toEqual(["民生費", "教育費", "その他"]);
  });
});
