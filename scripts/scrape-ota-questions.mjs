// 太田市議会 会議録検索システムの「質問者」一覧から、一般質問の質問者と質問項目を集める。
// 出典: http://ota.gijiroku.com/voices/g07_Shitsumon.asp
import { writeFileSync } from "node:fs";

const BASE =
  "http://ota.gijiroku.com/voices/g07_Shitsumon.asp?exp=&smode=0&nenfrom=&nento=&kword1=&kword2=&giin1=&giin2=&jsection=&kensu=50&kaigi=&kubun=&party=&amode=0&Sflg=1&Kmode=0&FBKEY1=&FBKEY2=&TITL=&FYY=&FMM=&FDD=&TYY=&TMM=&TDD=&NAME=&iPageNum=";

const decoder = new TextDecoder("shift_jis");

async function fetchPage(page) {
  const res = await fetch(`${BASE}${page}`);
  if (!res.ok) throw new Error(`page ${page}: HTTP ${res.status}`);
  return decoder.decode(await res.arrayBuffer());
}

const stripTags = (html) =>
  html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/[　]/g, " ")
    .trim();

/** 「令和8年11月30日一般質問」→ 2026-11-30 */
function parseDate(text) {
  const m = text.match(/(令和|平成)(元|\d+)年(\d+)月(\d+)日/);
  if (!m) return null;
  const [, era, y, mo, d] = m;
  const year = (era === "令和" ? 2018 : 1988) + (y === "元" ? 1 : Number(y));
  return `${year}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function parseRows(html) {
  const body = html.slice(html.indexOf("<tbody>"));
  const rows = [...body.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => m[1]);
  const entries = [];
  let session = null;
  let date = null;

  for (const row of rows) {
    if (row.includes("kaigi_midashi2")) {
      date = parseDate(stripTags(row));
      continue;
    }
    if (row.includes("kaigi_midashi")) {
      session = stripTags(row);
      date = null;
      continue;
    }
    const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(
      (m) => m[1]
    );
    if (cells.length < 3) continue;

    const order = Number(stripTags(cells[0]));
    const nameCell = cells[1].match(/<strong>([\s\S]*?)<\/strong>/);
    if (!nameCell) continue;
    const name = stripTags(nameCell[1]).replace(/\s+/g, " ");

    // その議員のその日の会議録へのリンク（会議録が未公開の回には無い）
    const minutes = cells[1].match(
      /<a href='(g07_Shitsumon\.asp\?Kmode=1[^']*)'>会議録を表示<\/a>/
    );
    const minutesUrl = minutes
      ? `http://ota.gijiroku.com/voices/${minutes[1].replace(/&amp;/g, "&")}`
      : undefined;

    // 質問内容は <div class='comment4'> の並び。
    // 「〇 大項目」「（１）小項目」「【答弁者】…」が順に並ぶ
    const blocks = [
      ...cells[2].matchAll(/<div class='comment4'>([\s\S]*?)<\/div>/g),
    ]
      .map((m) => stripTags(m[1]))
      .filter((text) => text !== "");
    const topics = [];
    for (const block of blocks) {
      if (block.startsWith("【答弁者】")) continue;
      if (/^[（(]/.test(block)) {
        // 小項目。直前の大項目の内訳として入れる
        if (topics.length > 0) topics[topics.length - 1].subTopics.push(block);
        else topics.push({ title: block, subTopics: [] });
        continue;
      }
      // 「１　xxx」「〇 xxx」の見出し番号を落とす
      const title = block
        .replace(/^[0-9０-９]+\s*/, "")
        .replace(/^[〇○]\s*/, "")
        .replace(/^[一二三四五六七八九十]+\s*/, "")
        .trim();
      if (title) topics.push({ title, subTopics: [] });
    }
    if (topics.length === 0) continue;
    entries.push({ session, date, order, name, minutesUrl, topics });
  }
  return entries;
}

const all = [];
for (let page = 1; page <= 17; page++) {
  const html = await fetchPage(page);
  const rows = parseRows(html);
  console.error(`page ${page}: ${rows.length} entries`);
  all.push(...rows);
  await new Promise((r) => setTimeout(r, 800));
}

console.error(`total ${all.length} entries`);
writeFileSync("ota-questions.json", JSON.stringify(all, null, 2), "utf8");
