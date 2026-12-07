import { TAKASAKI_R8_5_CHAIR, TAKASAKI_R8_5_MEMBERS } from "./session-r8-5";
import type { TakasakiSession } from "./types";

/**
 * 令和8年第6回高崎市議会定例会（令和8年11月30日〜12月15日）
 *
 * 会期中のため、議案と議決結果は閉会後に公式の「議案等の審議結果」が
 * 公開されてから追加する。いまは一般質問の通告のみを掲載している。
 *
 * 出典：高崎市議会 会期日程
 * https://takasaki.gijiroku.com/voices/g07_Nittei_Kaigi.asp?KaigiID=200
 * 議員と会派は第5回定例会（令和8年9月）の賛否一覧表のまま（任期中で変更なし）。
 */
export const TAKASAKI_R8_6_SOURCE_URL =
  "https://takasaki.gijiroku.com/voices/g07_Nittei_Kaigi.asp?KaigiID=200";

export const TAKASAKI_SESSION_R8_6: TakasakiSession = {
  id: "r8-6",
  name: "令和8年第6回定例会",
  period: "令和8年11月30日〜12月15日",
  sourceUrl: TAKASAKI_R8_6_SOURCE_URL,
  members: TAKASAKI_R8_5_MEMBERS,
  chair: TAKASAKI_R8_5_CHAIR,
  items: [],
};
