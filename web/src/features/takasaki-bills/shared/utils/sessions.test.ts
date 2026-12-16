import { describe, expect, it } from "vitest";
import { TAKASAKI_SESSIONS } from "../sessions";
import { findTakasakiItem, findTakasakiSession } from "./sessions";
import {
  formatResult,
  isUnanimityConfirmed,
  tallyRollCall,
  tallySessionResults,
} from "./votes";

describe("高崎市の令和2年からの会期", () => {
  it("公式一覧の令和2年から令和8年第6回定例会までの全36会期を公開し、詳細IDの衝突を防ぐ", () => {
    expect(TAKASAKI_SESSIONS).toHaveLength(36);
    expect(TAKASAKI_SESSIONS.map((s) => s.items.length)).toEqual([
      22, 31, 46, 7, 49, 4, 52, 36, 22, 5, 64, 40, 31, 24, 6, 75, 43, 28, 44, 9,
      60, 35, 32, 17, 14, 50, 28, 23, 36, 9, 72, 50, 28, 52, 10, 53,
    ]);
    const ids = TAKASAKI_SESSIONS.flatMap((s) => s.items.map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
    expect(findTakasakiItem("gian-92")?.session.id).toBe("r8-5");
    expect(findTakasakiItem("r5-3-gian-94")?.item.title).toBe(
      "高崎市農業委員会委員の任命同意について"
    );
    expect(findTakasakiItem("r2-3-gian-70")?.item.title).toBe(
      "高崎市農業委員会委員の任命同意について"
    );
    expect(findTakasakiItem("r7-1-gian-1")?.item.title).toBe(
      "市の区域内の字の区域の廃止について"
    );
  });
  it("選択会期と既定会期を解決し、不明の議案は見つからない", () => {
    expect(findTakasakiSession("r7-5").id).toBe("r7-5");
    expect(findTakasakiSession("missing").id).toBe("r8-6");
    expect(findTakasakiSession().id).toBe("r8-6");
    expect(findTakasakiItem("missing")).toBeUndefined();
  });
  it("未転記の賛否を全会一致と推測しない", () => {
    const session = findTakasakiSession("r8-4");
    const item = session.items.find((i) => i.id === "r8-4-gian-59")!;
    expect(formatResult(session, item)).toBe("原案可決（賛成多数）");
    expect(tallyRollCall(session, item)).toBeNull();
    const unanimousUnknown = session.items.find(
      (i) => i.id === "r8-4-gian-53"
    )!;
    expect(formatResult(session, unanimousUnknown)).toBe("原案可決");
    const absentResult = findTakasakiItem("r7-5-seigan-6")!;
    expect(formatResult(absentResult.session, absentResult.item)).toBe(
      "資料に結果の記載なし"
    );
  });
  it("令和8年第6回定例会は公式の審議結果一覧の22件を持ち、全会一致と推測しない", () => {
    const session = findTakasakiSession("r8-6");
    expect(session.voteDetails).toBe("unconfirmed");
    const results = session.items.map((i) => i.result);
    expect(results.filter((r) => r === "原案可決")).toHaveLength(20);
    expect(results.filter((r) => r === "同意")).toHaveLength(1);
    expect(results.filter((r) => r === null)).toHaveLength(1);
    expect(session.items.every((i) => i.rollCall === undefined)).toBe(true);
    expect(isUnanimityConfirmed(session)).toBe(false);
    const tally = tallySessionResults(session.items);
    expect(tally).toMatchObject({
      total: 22,
      passed: 21,
      rejected: 0,
      reports: 1,
      undecided: 0,
    });
    const item = findTakasakiItem("r8-6-gian-123")!;
    expect(item.item.title).toBe("高崎市名誉市民の選定同意について");
    expect(formatResult(item.session, item.item)).toBe("同意");
    expect(tallyRollCall(item.session, item.item)).toBeNull();
  });
});
