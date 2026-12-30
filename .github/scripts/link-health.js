// 市町村地図などに載せている外部リンクが、今も開けるかを確かめる。
//
// 使い方: node .github/scripts/link-health.js [--report <file>] [--status <file>]
// 切れたリンクがあれば終了コード 1。--report を付けると Markdown の報告を書き出す。
// --status を付けると、管理ページ（/japan/link-status）が読む JSON を書き出す。
// 同じファイルに前回までの結果があれば、履歴として引き継ぐ。

const DATA_FILE =
  /^web\/src\/features\/[^/]+\/shared\/(municipalities|prefectures|region-links)\.ts$/;

// muse.ai は消えた共有ページでも 200 を返し、題名だけがサービス名になる。
const MUSE_GENERIC_TITLE = "Muse — Your Personal AI Agent";

/** データの source から、外部リンクと、その持ち主（市町村名など）を取り出す。 */
function findLinks(source) {
  const links = [];
  const blocks = source.split(/\n\s*\{\n/);
  let owner = "";
  for (const block of blocks) {
    // 追加サイト（additionalSites）は名前を持たないので、持ち主の市町村名を使う。
    const own = block.match(/\bname:\s*"([^"]+)"/)?.[1];
    const label = block.match(/\blabel:\s*"([^"]+)"/)?.[1];
    if (own) owner = own;
    const name = own ?? (label ? `${owner}（${label}）` : owner);
    const underConstruction = /\bunderConstruction:\s*true\b/.test(block);
    for (const match of block.matchAll(
      /\bhref:\s*"(https:\/\/[^"\\\r\n]+)"/g
    )) {
      links.push({ name, url: match[1], underConstruction });
    }
  }
  // 地方名からの案内先（region-links.ts）は「東北: "https://…"」の形。
  for (const match of source.matchAll(
    /^\s*(?!href:)([^\s:"/]+):\s*"(https:\/\/[^"\\\r\n]+)",?\s*$/gm
  )) {
    links.push({ name: match[1], url: match[2], underConstruction: false });
  }
  return links;
}

/**
 * 自動チェック（GitHub のサーバー＝海外のデータセンター）からは断られても、
 * 人がブラウザで開けば見られることが多い応答。切れているとは数えず、
 * 「確認できなかった」として分けて案内する。
 */
const UNVERIFIED_STATUSES = new Set([401, 403, 429]);

/** 名前を引いてもサーバーが見つからない＝ドメインがなくなっている */
const VERCEL_FIREWALL_ACTIONS = new Set(["challenge", "deny"]);
const DNS_NOT_FOUND = new Set(["ENOTFOUND", "EAI_NONAME"]);

/**
 * 1つのリンクを開いた結果から、切れているかを判断する。
 * ok: 開けた / unverified: 自動チェックでは確かめられなかった（切れているとは数えない）
 */
function classifyLinkResponse({
  url,
  status,
  finalUrl,
  body,
  mitigated = "",
  errorCode = "",
}) {
  // Vercel のファイアウォールが応答している（確認画面 challenge / 接続元での拒否 deny）。
  // 止められたサイト（402 など）はこのヘッダーを付けないので、サイト自体は動いている。
  if (VERCEL_FIREWALL_ACTIONS.has(mitigated)) return { ok: true, reason: "" };
  if (status === 0) {
    if (DNS_NOT_FOUND.has(errorCode)) {
      return { ok: false, reason: "ドメインが見つからない" };
    }
    return {
      ok: false,
      unverified: true,
      reason:
        "自動チェックからはつながらない（海外からの接続を断っている可能性）",
    };
  }
  if (UNVERIFIED_STATUSES.has(status)) {
    return {
      ok: false,
      unverified: true,
      reason: `自動チェックからのアクセスを断られた（HTTP ${status}）`,
    };
  }
  if (status >= 400) return { ok: false, reason: `HTTP ${status}` };
  const final = new URL(finalUrl || url);
  if (final.hostname === "vercel.com" && final.pathname.startsWith("/login")) {
    return {
      ok: false,
      reason: "Vercel のログインが必要（非公開になっている）",
    };
  }
  const requested = new URL(url);
  if (
    requested.hostname === "muse.ai" &&
    requested.pathname.startsWith("/s/")
  ) {
    const title = body.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() ?? "";
    if (!title || title === MUSE_GENERIC_TITLE) {
      return { ok: false, reason: "muse.ai の共有ページが見つからない" };
    }
    if (body.includes('deployment_status\\":\\"failed')) {
      return { ok: false, reason: "muse.ai の公開に失敗している" };
    }
  }
  return { ok: true, reason: "" };
}

/** 切れたリンクの一覧を Markdown にする。 */
function formatReport({ broken, skipped, unverified = [], checked }) {
  const lines = [
    `確認したリンク: ${checked} 件 ／ 切れているリンク: ${broken.length} 件`,
    "",
  ];
  if (broken.length) {
    lines.push("| 名前 | 理由 | リンク | データ |", "|---|---|---|---|");
    for (const item of broken) {
      lines.push(
        `| ${item.name || "（名前なし）"} | ${item.reason} | ${item.url} | \`${item.file}\` |`
      );
    }
    lines.push("");
  }
  if (skipped.length) {
    lines.push(
      "工事中として案内しているため、数に入れていないもの:",
      ...skipped.map((item) => `- ${item.name}: ${item.reason}（${item.url}）`),
      ""
    );
  }
  if (unverified.length) {
    lines.push(
      "自動チェックでは確かめられなかったため、数に入れていないもの（ブラウザで開けるかを確かめてください）:",
      ...unverified.map(
        (item) =>
          `- ${item.name || "（名前なし）"}: ${item.reason}（${item.url}）`
      ),
      ""
    );
  }
  return lines.join("\n");
}

/** 履歴に残す回数。毎朝1回なので、おおよそ2か月分。 */
const STATUS_HISTORY_LIMIT = 60;

/** データファイルの場所から都道府県の ID を取り出す（gunma-map → gunma）。 */
function prefectureIdOf(file) {
  const dir = file.match(/^web\/src\/features\/([^/]+)\//)?.[1] ?? "";
  if (!dir.endsWith("-map") || dir === "japan-map" || dir === "region-map") {
    return "";
  }
  return dir.slice(0, -"-map".length);
}

function statusItem(item) {
  return {
    name: item.name || "",
    reason: item.reason,
    url: item.url,
    prefectureId: prefectureIdOf(item.file),
  };
}

/**
 * 前回の結果から、いまも開けないリンクを初めて確認した日時を引き継ぐ。
 * 前回は開けていた（一覧になかった）リンクは今回が初めてになるので、
 * いったん直ったリンクがまた切れたときは、その日から数え直す。
 */
function firstBrokenAtOf(previous, url, checkedAt) {
  // 切れている・工事中・確かめられなかった の間で移っても、開けない状態が続いていれば引き継ぐ。
  const earlier = ["broken", "skipped", "unverified"]
    .flatMap((key) =>
      Array.isArray(previous?.latest?.[key]) ? previous.latest[key] : []
    )
    .find((item) => item?.url === url);
  return typeof earlier?.firstBrokenAt === "string" && earlier.firstBrokenAt
    ? earlier.firstBrokenAt
    : checkedAt;
}

/**
 * 管理ページ用の JSON を組み立てる。
 * previous は前回までのファイルの中身（なければ null）。
 */
function buildStatus({
  broken,
  skipped,
  unverified = [],
  checked,
  checkedAt,
  runUrl,
  previous,
}) {
  const withFirstBrokenAt = (item) => ({
    ...statusItem(item),
    firstBrokenAt: firstBrokenAtOf(previous, item.url, checkedAt),
  });
  const latest = {
    checkedAt,
    runUrl,
    checked,
    broken: broken.map(withFirstBrokenAt),
    skipped: skipped.map(withFirstBrokenAt),
    unverified: unverified.map(withFirstBrokenAt),
  };
  const earlier = Array.isArray(previous?.history) ? previous.history : [];
  const history = [
    {
      checkedAt,
      runUrl,
      checked,
      broken: broken.length,
      skipped: skipped.length,
    },
    ...earlier,
  ].slice(0, STATUS_HISTORY_LIMIT);
  return { version: 1, latest, history };
}

async function fetchOnce(url) {
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
      headers: { "User-Agent": "mirai-gikai-link-check" },
    });
    const type = response.headers.get("content-type") ?? "";
    const body = type.includes("text/html") ? await response.text() : "";
    return {
      url,
      status: response.status,
      finalUrl: response.url,
      body,
      mitigated: response.headers.get("x-vercel-mitigated") ?? "",
    };
  } catch (error) {
    const errorCode = error?.cause?.code ?? error?.code ?? "";
    return { url, status: 0, finalUrl: url, body: "", errorCode };
  }
}

async function check(url) {
  let result = classifyLinkResponse(await fetchOnce(url));
  // 一時的な失敗かもしれないので、少し待ってもう一度だけ試す。
  if (!result.ok) {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    result = classifyLinkResponse(await fetchOnce(url));
  }
  return result;
}

async function main() {
  const { execFileSync } = require("node:child_process");
  const { readFileSync, writeFileSync } = require("node:fs");
  const files = execFileSync("git", ["ls-files", "web/src/features"], {
    encoding: "utf8",
  })
    .split("\n")
    .filter((file) => DATA_FILE.test(file));

  const byUrl = new Map();
  for (const file of files) {
    for (const link of findLinks(readFileSync(file, "utf8"))) {
      if (!byUrl.has(link.url)) byUrl.set(link.url, { ...link, file });
    }
  }

  const links = [...byUrl.values()];
  const results = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      while (next < links.length) {
        const link = links[next++];
        results.push({ ...link, ...(await check(link.url)) });
      }
    })
  );

  const failed = results.filter((item) => !item.ok);
  const broken = failed.filter(
    (item) => !item.underConstruction && !item.unverified
  );
  const skipped = failed.filter((item) => item.underConstruction);
  const unverified = failed.filter(
    (item) => !item.underConstruction && item.unverified
  );
  const report = formatReport({
    broken,
    skipped,
    unverified,
    checked: links.length,
  });
  console.log(report);
  const reportIndex = process.argv.indexOf("--report");
  if (reportIndex > 0) writeFileSync(process.argv[reportIndex + 1], report);
  const statusIndex = process.argv.indexOf("--status");
  if (statusIndex > 0) {
    const statusFile = process.argv[statusIndex + 1];
    let previous = null;
    try {
      previous = JSON.parse(readFileSync(statusFile, "utf8"));
    } catch {
      // 初回や壊れているときは、履歴なしで書き直す。
    }
    const status = buildStatus({
      broken,
      skipped,
      unverified,
      checked: links.length,
      checkedAt: new Date().toISOString(),
      runUrl: process.env.RUN_URL ?? "",
      previous,
    });
    writeFileSync(statusFile, `${JSON.stringify(status, null, 2)}\n`);
  }
  process.exitCode = broken.length ? 1 : 0;
}

if (require.main === module) main();

module.exports = {
  findLinks,
  classifyLinkResponse,
  formatReport,
  buildStatus,
  prefectureIdOf,
  MUSE_GENERIC_TITLE,
};
