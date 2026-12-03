import {
  type ItemOutcome,
  type SessionResultTally,
  tallyCouncilResults,
} from "@/lib/council/session-tally";
import type { OtaBill } from "../types/ota-bill";

/** 公式の議決一覧で、全会一致の採決に添えられる記載 */
const UNANIMOUS_VOTE = "賛成全員";
/** 否決された議決結果 */
const REJECTED_RESULT = "否決";

/**
 * 賛否が分かれた（全会一致でなかった）採決か。
 * 太田市の公式議決一覧は採決のあったものすべてに「賛成全員」「賛成多数」
 * 「賛成少数」を記載しているため、その記載で判断できる。
 */
export function isOtaSplitVote(bill: Pick<OtaBill, "vote">): boolean {
  return bill.vote !== null && bill.vote !== UNANIMOUS_VOTE;
}

/**
 * 会期の議案等を、可決・否決・報告と、全会一致・賛否が分かれたものに数え分ける。
 * 太田市の公式議決一覧には継続審査の記載がないため、undecided は常に0になる。
 */
export function tallyOtaSessionResults(
  bills: readonly Pick<OtaBill, "vote" | "status">[]
): SessionResultTally {
  return tallyCouncilResults(bills, (bill) => ({
    outcome: classifyOtaOutcome(bill),
    split: isOtaSplitVote(bill),
  }));
}

/** 公式議決一覧の記載から、議決結果の区分を決める。採決の記載がないものは報告 */
function classifyOtaOutcome(
  bill: Pick<OtaBill, "vote" | "status">
): ItemOutcome {
  if (bill.vote === null) return "report";
  return bill.status === REJECTED_RESULT ? "rejected" : "passed";
}
