import { TAKASAKI_R8_5_CHAIR, TAKASAKI_R8_5_MEMBERS } from "./session-r8-5";
import type { TakasakiSession } from "./types";

/**
 * 令和8年第6回高崎市議会定例会（令和8年11月30日〜12月15日）
 *
 * 議案と議決結果は市の公式「議案等審議結果一覧」（令和8年12月15日更新）から転記。
 * 一覧には議員別の賛否がないため voteDetails を "unconfirmed" とし、
 * 全会一致かどうかは表示しない。一般質問は通告のみ（会議録の公開待ち）。
 *
 * 出典：高崎市議会「議案等の審議結果」
 * https://www.city.takasaki.gunma.jp/site/gikai/2436.html
 * 会期日程：https://takasaki.gijiroku.com/voices/g07_Nittei_Kaigi.asp?KaigiID=200
 * 議員と会派は第5回定例会（令和8年9月）の賛否一覧表のまま（任期中で変更なし）。
 */
export const TAKASAKI_R8_6_SOURCE_URL =
  "https://www.city.takasaki.gunma.jp/uploaded/attachment/45831.pdf";

export const TAKASAKI_SESSION_R8_6: TakasakiSession = {
  id: "r8-6",
  name: "令和8年第6回定例会",
  period: "令和8年11月30日〜12月15日",
  sourceUrl: TAKASAKI_R8_6_SOURCE_URL,
  members: TAKASAKI_R8_5_MEMBERS,
  chair: TAKASAKI_R8_5_CHAIR,
  voteDetails: "unconfirmed",
  items: [
    {
      id: "r8-6-hokoku-11",
      kind: "報告",
      number: 11,
      title: "専決処分の報告について",
      committee: null,
      result: null,
    },
    {
      id: "r8-6-gian-120",
      kind: "議案",
      number: 120,
      title: "市道路線の廃止について",
      committee: null,
      result: "原案可決",
    },
    {
      id: "r8-6-gian-121",
      kind: "議案",
      number: 121,
      title: "市道路線の認定について",
      committee: null,
      result: "原案可決",
    },
    {
      id: "r8-6-gian-122",
      kind: "議案",
      number: 122,
      title: "前橋市道の路線認定に係る承諾について",
      committee: null,
      result: "原案可決",
    },
    {
      id: "r8-6-gian-123",
      kind: "議案",
      number: 123,
      title: "高崎市名誉市民の選定同意について",
      committee: null,
      result: "同意",
    },
    {
      id: "r8-6-gian-124",
      kind: "議案",
      number: 124,
      title: "公の施設（高崎市金古運動広場）の指定管理者の指定について",
      committee: "総務",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-125",
      kind: "議案",
      number: 125,
      title: "公の施設（高崎市シルバーセンター田町）の指定管理者の指定について",
      committee: "教育福祉",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-126",
      kind: "議案",
      number: 126,
      title: "高崎市一般職の職員の給与に関する条例等の一部改正について",
      committee: "総務",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-127",
      kind: "議案",
      number: 127,
      title:
        "高崎市特別職の職員の期末手当の支給に関する条例及び高崎市教育委員会教育長の給与等に関する条例の一部改正について",
      committee: "総務",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-128",
      kind: "議案",
      number: 128,
      title: "高崎市自転車駐車場条例の一部改正について",
      committee: "市民経済",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-129",
      kind: "議案",
      number: 129,
      title: "高崎市道路占用料徴収条例の一部改正について",
      committee: "建設水道",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-130",
      kind: "議案",
      number: 130,
      title: "高崎市準用河川流水占用料等徴収条例の一部改正について",
      committee: "建設水道",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-131",
      kind: "議案",
      number: 131,
      title: "高崎市法定外公共物の管理に関する条例の一部改正について",
      committee: "建設水道",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-132",
      kind: "議案",
      number: 132,
      title: "令和8年度高崎市一般会計補正予算（第5号）",
      committee: "4常任委員会（子育て支援・都市集客）",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-133",
      kind: "議案",
      number: 133,
      title: "令和8年度高崎市国民健康保険事業特別会計補正予算（第2号）",
      committee: "市民経済",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-134",
      kind: "議案",
      number: 134,
      title: "令和8年度高崎市介護保険特別会計補正予算（第2号）",
      committee: "教育福祉",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-135",
      kind: "議案",
      number: 135,
      title: "令和8年度高崎市牛伏ドリームセンター事業特別会計補正予算（第1号）",
      committee: "総務",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-136",
      kind: "議案",
      number: 136,
      title: "令和8年度高崎市農業集落排水事業特別会計補正予算（第2号）",
      committee: "市民経済",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-137",
      kind: "議案",
      number: 137,
      title: "令和8年度高崎市水道事業会計補正予算（第1号）",
      committee: "建設水道",
      result: "原案可決",
    },
    {
      id: "r8-6-gian-138",
      kind: "議案",
      number: 138,
      title: "令和8年度高崎市公共下水道事業会計補正予算（第1号）",
      committee: "建設水道",
      result: "原案可決",
    },
    {
      id: "r8-6-giinteishutsu-2",
      kind: "議員提出",
      number: 2,
      title: "高崎市議会会議規則の一部改正について",
      committee: null,
      result: "原案可決",
    },
    {
      id: "r8-6-giinteishutsu-3",
      kind: "議員提出",
      number: 3,
      title: "高崎市議会個人情報保護条例の一部改正について",
      committee: null,
      result: "原案可決",
    },
  ],
};
