// scrape-ota-questions.mjs の出力から、今の任期ぶんのデータファイルを作る。
import { readFileSync, writeFileSync } from "node:fs";

/** 太田市議会議員一般選挙の投票日。この日より後の一般質問を今の任期とする */
const TERM_START = "2023-04-23";

const SOURCE_URL = "http://ota.gijiroku.com/voices/g07_Shitsumon.asp";

const all = JSON.parse(readFileSync("ota-questions.json", "utf8"));

const toHalfWidth = (s) =>
  s.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));

/** 「令和８年 ９月定例会」→「令和8年12月定例会」 */
const normalizeSession = (s) => toHalfWidth(s).replace(/\s+/g, "");

/** 会議録の表記ゆれを議員名簿の表記に寄せる */
const NAME_ALIASES = { 高野博善: "髙野博善" };
const normalizeName = (s) => {
  const packed = s.replace(/\s+/g, "");
  return NAME_ALIASES[packed] ?? packed;
};

const q = (s) => `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;

const rows = all
  .filter((x) => x.date > TERM_START)
  .sort((a, b) =>
    a.date === b.date ? a.order - b.order : b.date.localeCompare(a.date)
  )
  .map((x) => ({
    sessionName: normalizeSession(x.session),
    date: x.date,
    member: normalizeName(x.name),
    minutesUrl: x.minutesUrl,
    topics: x.topics,
  }));

const topicLines = (topic) =>
  topic.subTopics.length === 0
    ? `      { title: ${q(topic.title)} },`
    : `      {
        title: ${q(topic.title)},
        subTopics: [${topic.subTopics.map((s) => `\n          ${q(s)},`).join("")}
        ],
      },`;

const body = rows
  .map(
    (r) => `  {
    sessionName: ${q(r.sessionName)},
    date: "${r.date}",
    member: ${q(r.member)},${r.minutesUrl ? `\n    minutesUrl: ${q(r.minutesUrl)},` : ""}
    topics: [
${r.topics.map(topicLines).join("\n")}
    ],
  },`
  )
  .join("\n");

const file = `import type { OtaGeneralQuestion } from "./types/ota-bill";

/**
 * 太田市議会の一般質問。今の任期（令和5年4月23日の選挙から）ぶんを、
 * 市議会の会議録検索システムの「質問者」一覧から写した。
 * 出典: ${SOURCE_URL}
 *
 * scripts/scrape-ota-questions.mjs と scripts/gen-ota-questions.mjs で生成している。
 * 新しい日付から順に並べ、同じ日は質問の順番どおりに並べている。
 */
export const OTA_GENERAL_QUESTIONS: readonly OtaGeneralQuestion[] = [
${body}
];
`;

writeFileSync("general-questions.ts", file, "utf8");
console.error(
  `${rows.length} entries, ${new Set(rows.map((r) => r.member)).size} members, ${new Set(rows.map((r) => r.sessionName)).size} sessions, ${rows.reduce((s, r) => s + r.topics.length, 0)} topics`
);
