/**
 * 任期のはじまり。吉岡町議会議員の任期は令和5年4月30日から（町議会議員名簿による）。
 * YOSHIOKA_GENERAL_QUESTIONS はこの日より後のものだけを載せているため、
 * ここでは絞り込まず、データがそうなっていることをテストで確かめる。
 */
export const YOSHIOKA_TERM_START_DATE = "2023-04-30";

/** 集計期間の見出しに使う表記 */
export const YOSHIOKA_TERM_LABEL = "今の任期（令和5年4月の選挙から）";

/** 一般質問の通告一覧（質問者・質問事項の出典）。定例会ごとのPDF */
export const YOSHIOKA_QUESTION_NOTICE_URLS: Readonly<Record<string, string>> = {
  令和5年第2回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippanshitsumon_r5_2t_1.pdf",
  令和5年第3回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippannshitsumon_r5_3t_1.pdf",
  令和5年第4回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippannshitsumon_r5_4t_2.pdf",
  令和6年第1回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/5_ippanshitsumon_r6_1t_2.pdf",
  令和6年第2回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippanshitsumon_r6_2t_1.pdf",
  令和6年第3回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippanshitsumon_r6_3t_1.pdf",
  令和6年第4回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippannshitsumon_r6_4t_2.pdf",
  令和7年第1回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/5_ippannshitsumon_r7_1t.pdf",
  令和7年第2回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippanshitsumon_r7_2t.pdf",
  令和7年第3回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippanshitsumon_r7_2t_1.pdf",
  令和7年第4回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippanshitsumon_r7_4t.pdf",
  令和8年第1回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/5_ippannshitsumon_r8_1t.pdf",
  令和8年第2回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippannshitsumon_r8_2t.pdf",
  令和8年第3回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippannshitsumon_r8_3t.pdf",
  令和8年第4回定例会:
    "https://www.town.yoshioka.lg.jp/gikai/kaigi/pdf/3_ippanshitsumon_r8_4t.pdf",
};
