/** 会期の議案等を、議決結果と賛否の分かれ方で数え分けた結果 */
export type SessionResultTally = {
  total: number;
  /** 可決・同意・承認・認定など */
  passed: number;
  /** 不採択・否決 */
  rejected: number;
  /** 採決のない報告 */
  reports: number;
  /** 継続審査など、この会期で結論が出ていないもの */
  undecided: number;
  /** 採決したもののうち、賛否が分かれた記録・記載がないもの */
  unanimous: number;
  /** 採決したもののうち賛否が分かれたもの */
  split: number;
};

/** 議案1件の議決結果の区分。report と undecided は採決していないものとして数える */
export type ItemOutcome = "passed" | "rejected" | "report" | "undecided";

/** 議案1件をどう数えるか。split は採決したもののみ見る */
export type ItemClassification = {
  outcome: ItemOutcome;
  /** 賛否が分かれた採決か */
  split: boolean;
};

/**
 * 会期の議案等を、可決・不採択・報告と、全会一致・賛否が分かれたものに数え分ける。
 * 議決結果の読み方は議会ごとに違うため、classify で1件ずつ区分だけを決める。
 */
export function tallyCouncilResults<T>(
  items: readonly T[],
  classify: (item: T) => ItemClassification
): SessionResultTally {
  const tally: SessionResultTally = {
    total: items.length,
    passed: 0,
    rejected: 0,
    reports: 0,
    undecided: 0,
    unanimous: 0,
    split: 0,
  };
  for (const item of items) {
    const { outcome, split } = classify(item);
    if (outcome === "report") {
      tally.reports++;
      continue;
    }
    if (outcome === "undecided") {
      tally.undecided++;
      continue;
    }
    if (outcome === "rejected") tally.rejected++;
    else tally.passed++;
    if (split) tally.split++;
    else tally.unanimous++;
  }
  return tally;
}
