const test = require("node:test");
const assert = require("node:assert/strict");
const {
  findLinks,
  classifyLinkResponse,
  formatReport,
  buildStatus,
  prefectureIdOf,
  MUSE_GENERIC_TITLE,
} = require("./link-health.js");

test("市町村データから名前・リンク・工事中かどうかを取り出す", () => {
  const source = `export const DATA = [
  {
    id: "a",
    name: "石垣市",
    status: "live",
    href: "https://one.example/",
    underConstruction: true,
  },
  {
    id: "b",
    name: "宮古島市",
    status: "live",
    href: routes.okinawaMap(),
  },
  {
    id: "c",
    name: "相模原市",
    href: "https://two.example/",
    additionalSites: [
      {
        label: "別サイト",
        href: "https://three.example/",
      },
    ],
  },
];`;
  assert.deepEqual(findLinks(source), [
    { name: "石垣市", url: "https://one.example/", underConstruction: true },
    { name: "相模原市", url: "https://two.example/", underConstruction: false },
    {
      name: "相模原市（別サイト）",
      url: "https://three.example/",
      underConstruction: false,
    },
  ]);
});

test("地方名からの案内先も取り出す", () => {
  const source = `export const REGION_LINKS = {
  東北: "https://tohoku.example/",
};`;
  assert.deepEqual(findLinks(source), [
    { name: "東北", url: "https://tohoku.example/", underConstruction: false },
  ]);
});

test("コメントに残した前の URL は調べない", () => {
  const source = `  {
    name: "仙台市",
    // https://muse.ai/s/old/Key
    href: "https://new.example/",
  },`;
  assert.deepEqual(
    findLinks(source).map((link) => link.url),
    ["https://new.example/"]
  );
});

const page = (title) => `<html><head><title>${title}</title></head></html>`;

test("開けるページは問題なし", () => {
  assert.deepEqual(
    classifyLinkResponse({
      url: "https://site.example/",
      status: 200,
      finalUrl: "https://site.example/",
      body: page("みらい議会＠郡山市"),
    }),
    { ok: true, reason: "" }
  );
});

test("自動チェックだけが断られる応答は、切れているとは数えない", () => {
  const url = "https://a.example/";
  for (const status of [401, 403, 429]) {
    const result = classifyLinkResponse({
      url,
      status,
      finalUrl: url,
      body: "",
    });
    assert.equal(result.ok, false);
    assert.equal(result.unverified, true);
  }
  // 時間切れ・接続を切られた（海外からの接続を断っているサイトでよく起きる）
  const timeout = classifyLinkResponse({
    url,
    status: 0,
    finalUrl: url,
    body: "",
    errorCode: "UND_ERR_CONNECT_TIMEOUT",
  });
  assert.equal(timeout.unverified, true);
});

test("Vercel のファイアウォールが海外からの接続を断っているサイトは、開けたものとして扱う", () => {
  const url = "https://a.example/";
  assert.deepEqual(
    classifyLinkResponse({
      url,
      status: 403,
      finalUrl: url,
      body: "Forbidden",
      mitigated: "deny",
    }),
    { ok: true, reason: "" }
  );
});

test("Vercel のボット対策の確認画面は、開けたものとして扱う", () => {
  const url = "https://a.example/";
  assert.deepEqual(
    classifyLinkResponse({
      url,
      status: 429,
      finalUrl: url,
      body: "",
      mitigated: "challenge",
    }),
    { ok: true, reason: "" }
  );
});

test("ドメインがない・ページがない・止められているサイトは切れている", () => {
  assert.deepEqual(
    classifyLinkResponse({
      url: "https://a.example/",
      status: 0,
      finalUrl: "",
      body: "",
      errorCode: "ENOTFOUND",
    }),
    { ok: false, reason: "ドメインが見つからない" }
  );
  assert.deepEqual(
    classifyLinkResponse({
      url: "https://a.example/",
      status: 402,
      finalUrl: "https://a.example/",
      body: "",
    }),
    { ok: false, reason: "HTTP 402" }
  );
  assert.deepEqual(
    classifyLinkResponse({
      url: "https://a.example/",
      status: 404,
      finalUrl: "https://a.example/",
      body: "",
    }),
    { ok: false, reason: "HTTP 404" }
  );
});

test("Vercel のログイン画面に飛ばされたら切れている", () => {
  const result = classifyLinkResponse({
    url: "https://ishigaki.example.vercel.app/",
    status: 200,
    finalUrl: "https://vercel.com/login?next=%2Fsso-api",
    body: page("Login – Vercel"),
  });
  assert.equal(result.ok, false);
  assert.match(result.reason, /ログイン/);
});

test("muse.ai は題名がサービス名だけなら共有ページが消えている", () => {
  const url = "https://muse.ai/s/mirai-gikai-x/Key";
  assert.equal(
    classifyLinkResponse({
      url,
      status: 200,
      finalUrl: url,
      body: page(MUSE_GENERIC_TITLE),
    }).ok,
    false
  );
  assert.equal(
    classifyLinkResponse({
      url,
      status: 200,
      finalUrl: url,
      body: page("みらい議会＠甲府市"),
    }).ok,
    true
  );
});

test("muse.ai の公開に失敗しているページは切れている", () => {
  const url = "https://muse.ai/s/mirai-gikai-x/Key";
  const body = `${page("みらい議会＠甲府市")}<script>{\\"deployment_status\\":\\"failed\\"}</script>`;
  assert.deepEqual(
    classifyLinkResponse({ url, status: 200, finalUrl: url, body }),
    { ok: false, reason: "muse.ai の公開に失敗している" }
  );
});

test("報告には切れたリンクと、工事中で除いたものを分けて書く", () => {
  const report = formatReport({
    checked: 3,
    broken: [
      {
        name: "A市",
        reason: "HTTP 404",
        url: "https://a.example/",
        file: "x.ts",
      },
    ],
    skipped: [
      {
        name: "石垣市",
        reason: "Vercel のログインが必要",
        url: "https://b.example/",
      },
    ],
  });
  assert.match(report, /確認したリンク: 3 件 ／ 切れているリンク: 1 件/);
  assert.match(
    report,
    /\| A市 \| HTTP 404 \| https:\/\/a\.example\/ \| `x\.ts` \|/
  );
  assert.match(report, /- 石垣市: Vercel のログインが必要/);
});

test("データファイルの場所から都道府県の ID を取り出す", () => {
  assert.equal(
    prefectureIdOf("web/src/features/gunma-map/shared/municipalities.ts"),
    "gunma"
  );
  assert.equal(
    prefectureIdOf("web/src/features/japan-map/shared/prefectures.ts"),
    ""
  );
  assert.equal(
    prefectureIdOf("web/src/features/region-map/shared/region-links.ts"),
    ""
  );
});

test("管理ページ用の結果を組み立て、前回までの履歴を新しい順に引き継ぐ", () => {
  const broken = [
    {
      name: "吉岡町",
      reason: "HTTP 404",
      url: "https://a.example/",
      file: "web/src/features/gunma-map/shared/municipalities.ts",
    },
  ];
  const previous = {
    version: 1,
    history: [
      {
        checkedAt: "2026-12-13T09:00:00.000Z",
        runUrl: "r1",
        checked: 500,
        broken: 0,
        skipped: 0,
      },
    ],
  };
  const status = buildStatus({
    broken,
    skipped: [],
    checked: 510,
    checkedAt: "2026-12-14T09:00:00.000Z",
    runUrl: "r2",
    previous,
  });
  assert.deepEqual(status.latest, {
    checkedAt: "2026-12-14T09:00:00.000Z",
    runUrl: "r2",
    checked: 510,
    broken: [
      {
        name: "吉岡町",
        reason: "HTTP 404",
        url: "https://a.example/",
        prefectureId: "gunma",
        firstBrokenAt: "2026-12-14T09:00:00.000Z",
      },
    ],
    skipped: [],
    unverified: [],
  });
  assert.deepEqual(
    status.history.map((item) => [item.checkedAt, item.broken]),
    [
      ["2026-12-14T09:00:00.000Z", 1],
      ["2026-12-13T09:00:00.000Z", 0],
    ]
  );
});

test("開けないリンクを初めて確認した日時を引き継ぎ、直ったら数え直す", () => {
  const item = (url) => ({
    name: url,
    reason: "HTTP 404",
    url,
    file: "web/src/features/gunma-map/shared/municipalities.ts",
  });
  const run = (broken, checkedAt, previous) =>
    buildStatus({
      broken,
      skipped: [],
      checked: 10,
      checkedAt,
      runUrl: "",
      previous,
    });

  // 1日目: a が切れる
  const day1 = run(
    [item("https://a.example/")],
    "2026-12-24T01:00:00.000Z",
    null
  );
  // 2日目: a はまだ切れていて、b が新しく切れる
  const day2 = run(
    [item("https://a.example/"), item("https://b.example/")],
    "2026-12-25T01:00:00.000Z",
    day1
  );
  assert.deepEqual(
    day2.latest.broken.map((b) => [b.url, b.firstBrokenAt]),
    [
      ["https://a.example/", "2026-12-24T01:00:00.000Z"],
      ["https://b.example/", "2026-12-25T01:00:00.000Z"],
    ]
  );
  // 3日目: a は直った
  const day3 = run(
    [item("https://b.example/")],
    "2026-12-26T01:00:00.000Z",
    day2
  );
  // 4日目: a がまた切れたら、その日から数え直す
  const day4 = run(
    [item("https://a.example/"), item("https://b.example/")],
    "2026-12-27T01:00:00.000Z",
    day3
  );
  assert.deepEqual(
    day4.latest.broken.map((b) => [b.url, b.firstBrokenAt]),
    [
      ["https://a.example/", "2026-12-27T01:00:00.000Z"],
      ["https://b.example/", "2026-12-25T01:00:00.000Z"],
    ]
  );
});

test("切れていたリンクを工事中にしても、初めて確認した日時は引き継ぐ", () => {
  const item = {
    name: "中央区",
    reason: "HTTP 402",
    url: "https://chuo.example/",
    file: "web/src/features/tokyo-map/shared/municipalities.ts",
  };
  const base = { checked: 3, runUrl: "" };
  const day1 = buildStatus({
    ...base,
    broken: [item],
    skipped: [],
    checkedAt: "2026-12-28T00:00:00.000Z",
    previous: null,
  });
  const day2 = buildStatus({
    ...base,
    broken: [],
    skipped: [item],
    checkedAt: "2026-12-30T00:00:00.000Z",
    previous: day1,
  });
  assert.equal(
    day2.latest.skipped[0].firstBrokenAt,
    "2026-12-28T00:00:00.000Z"
  );
  const day3 = buildStatus({
    ...base,
    broken: [],
    skipped: [],
    unverified: [item],
    checkedAt: "2026-12-31T00:00:00.000Z",
    previous: day2,
  });
  assert.equal(
    day3.latest.unverified[0].firstBrokenAt,
    "2026-12-28T00:00:00.000Z"
  );
});

test("確かめられなかったリンクは、開けないリンクとは別に書き出す", () => {
  const status = buildStatus({
    broken: [],
    skipped: [],
    unverified: [
      {
        name: "大分市",
        reason: "自動チェックからのアクセスを断られた（HTTP 403）",
        url: "https://oita.example/",
        file: "web/src/features/oita-map/shared/municipalities.ts",
      },
    ],
    checked: 3,
    checkedAt: "2026-12-30T00:00:00.000Z",
    runUrl: "",
    previous: null,
  });
  assert.deepEqual(status.latest.broken, []);
  assert.deepEqual(
    status.latest.unverified.map((item) => [item.name, item.prefectureId]),
    [["大分市", "oita"]]
  );
  assert.equal(status.history[0].broken, 0);
});

test("前回のファイルがなくても、履歴1件で組み立てる", () => {
  const status = buildStatus({
    broken: [],
    skipped: [],
    checked: 3,
    checkedAt: "2026-12-14T09:00:00.000Z",
    runUrl: "",
    previous: null,
  });
  assert.equal(status.history.length, 1);
  assert.equal(status.latest.broken.length, 0);
});
