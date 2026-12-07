// 全国の掲載自治体数の推移を、production ブランチの履歴から数え直す。
//
// 使い方:
//   node scripts/coverage/generate-coverage-history.mjs            # 標準出力に TypeScript を書く
//   node scripts/coverage/generate-coverage-history.mjs --apply    # データファイルを書き換える
//
// 日ごとに「その日の最後のコミット」を見て、公開リンクのある市区町村を数える。
// 数え方は calculateMunicipalityCoverage と同じで、都道府県ごとに市区町村名で重複を除く。
// MUSE（muse.ai）で公開されているものと、それ以外（専用サイト・このサイト内のページ）を
// 分けて数える。
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const BRANCH = process.env.COVERAGE_HISTORY_REF ?? "origin/production";
const OUTPUT =
  "web/src/features/japan-map/shared/municipality-coverage-history.ts";

function git(args) {
  return execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  });
}

/** その日の最後のコミットを、古い順に返す。 */
function lastCommitPerDay() {
  const lines = git([
    "log",
    BRANCH,
    "--format=%H %ad",
    "--date=format-local:%Y-%m-%d",
  ])
    .trim()
    .split("\n");
  const byDate = new Map();
  for (const line of lines) {
    const [sha, date] = line.split(" ");
    // log は新しい順なので、最初に出てきたものがその日の最後のコミット。
    if (!byDate.has(date)) byDate.set(date, sha);
  }
  return [...byDate.entries()].reverse();
}

function municipalityFiles(sha) {
  return git(["ls-tree", "-r", "--name-only", sha, "web/src/features/"])
    .split("\n")
    .filter((path) => /-map\/shared\/municipalities\.ts$/.test(path));
}

function readBlob(sha, path) {
  try {
    return execFileSync("git", ["show", `${sha}:${path}`], {
      encoding: "utf8",
      maxBuffer: 256 * 1024 * 1024,
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    // そのコミットにそのファイルがない場合。
    return null;
  }
}

/** muse.ai のURLか。web 側の isMuseUrl と同じ判定。 */
function isMuseUrl(href) {
  try {
    const url = new URL(href);
    return (
      (url.protocol === "https:" || url.protocol === "http:") &&
      (url.hostname === "muse.ai" || url.hostname === "www.muse.ai")
    );
  } catch {
    return false;
  }
}

/**
 * 市区町村データのエントリから、公開済みのもの（status が live で href がある）を取り出す。
 * href が routes.home() のようにコードで書かれている場合も公開済みとして数える。
 */
function liveEntries(source) {
  const entries = [];
  for (const block of source.split(/\n {2}\{\n/).slice(1)) {
    const body = block.split(/\n {2}\},?/)[0];
    if (!/\n {4}status: "live",/.test(body)) continue;
    const name = body.match(/\n {4}name: "([^"]+)",/)?.[1];
    if (!name) continue;
    const href = body.match(/\n {4}href: (?:"([^"]*)"|([^\n]+?)),/);
    if (!href || !(href[1] ?? href[2]).trim()) continue;
    entries.push({ name: name.trim(), muse: isMuseUrl(href[1]?.trim() ?? "") });
  }
  return entries;
}

/** 宝塚市は市区町村データを持たず、全国地図の兵庫県から直接公開している。 */
function takarazukaIsLive(sha) {
  const source = readBlob(sha, "web/src/features/japan-map/shared/prefectures.ts");
  if (!source) return null;
  const hyogo = source
    .split(/\n {2}\{\n/)
    .slice(1)
    .find((block) => /^ {4}id: "hyogo",$/m.test(block));
  if (!hyogo) return null;
  if (!/\n {4}status: "live",/.test(hyogo)) return null;
  if (!/\n {4}external: true,/.test(hyogo)) return null;
  const href = hyogo.match(/\n {4}href: "([^"]+)",/)?.[1];
  if (!href) return null;
  return { muse: isMuseUrl(href) };
}

function countAt(sha) {
  const published = new Map();
  for (const path of municipalityFiles(sha)) {
    const prefecture = path.match(/features\/([^/]+)-map\//)?.[1];
    const source = readBlob(sha, path);
    if (!prefecture || !source) continue;
    for (const entry of liveEntries(source)) {
      const key = `${prefecture}:${entry.name}`;
      published.set(key, entry.muse && published.get(key) !== false);
    }
  }
  const takarazuka = takarazukaIsLive(sha);
  if (takarazuka) {
    const key = "hyogo:宝塚市";
    published.set(key, takarazuka.muse && published.get(key) !== false);
  }

  let muse = 0;
  for (const isMuse of published.values()) if (isMuse) muse += 1;
  return { total: published.size, muse, localEdition: published.size - muse };
}

const points = [];
for (const [date, sha] of lastCommitPerDay()) {
  const counts = countAt(sha);
  if (counts.total === 0) continue;
  const previous = points.at(-1);
  if (
    previous &&
    previous.total === counts.total &&
    previous.muse === counts.muse
  ) {
    continue;
  }
  points.push({ date, ...counts });
}

const body = points
  .map(
    (point) =>
      `    { date: "${point.date}", muse: ${point.muse}, localEdition: ${point.localEdition} },`
  )
  .join("\n");

const file = `import type { MunicipalityCoveragePoint } from "./utils/build-coverage-history";

/**
 * 全国の掲載自治体数の推移。掲載数が変わった日だけを、古い順に並べる。
 * \`scripts/coverage/generate-coverage-history.mjs\` が production の履歴から生成する。
 * 数え方は calculateMunicipalityCoverage と同じ（都道府県ごとに市区町村名で重複を除く）。
 */
export const MUNICIPALITY_COVERAGE_HISTORY: readonly MunicipalityCoveragePoint[] =
  [
${body}
  ];
`;

if (process.argv.includes("--apply")) {
  writeFileSync(OUTPUT, file);
  process.stderr.write(`${OUTPUT} を更新しました（${points.length}点）\n`);
} else {
  process.stdout.write(file);
}
