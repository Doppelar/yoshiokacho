/**
 * web アプリの内部ルート定義
 *
 * app/ ディレクトリの page.tsx と 1:1 対応する。
 * Link href や router.push には必ずこのファイルの関数を使うこと。
 * 新しいページを追加したらここにもルートを追加し、テストを通すこと。
 */

export const routes = {
  // ── 静的ルート ──────────────────────────────────────
  home: () => "/" as const,
  yoshiokaBudget: () => "/budget" as const,
  yoshiokaQuestionCounts: () => "/questions" as const,
  japanMap: () => "/japan" as const,
  localEditionFeedback: (page = 1) =>
    page > 1
      ? (`/japan/feedback?page=${page}` as const)
      : ("/japan/feedback" as const),
  localEditionApplications: () => "/japan/local-edition-applications" as const,
  municipalityCoverageHistory: () => "/japan/coverage-history" as const,
  linkStatus: () => "/japan/link-status" as const,
  iryoForum: () => "/japan/iryo" as const,
  aomoriMap: () => "/aomori" as const,
  ehimeMap: () => "/ehime" as const,
  kochiMap: () => "/kochi" as const,
  nagasakiMap: () => "/nagasaki" as const,
  osakaMap: () => "/osaka" as const,
  mieMap: () => "/mie" as const,
  sagaMap: () => "/saga" as const,
  gunmaMap: () => "/gunma" as const,
  okayamaMap: () => "/okayama" as const,
  ishikawaMap: () => "/ishikawa" as const,
  naganoMap: () => "/nagano" as const,
  tochigiMap: () => "/tochigi" as const,
  yamaguchiMap: () => "/yamaguchi" as const,
  tottoriMap: () => "/tottori" as const,
  fukushimaMap: () => "/fukushima" as const,
  miyagiMap: () => "/miyagi" as const,
  hokkaidoMap: () => "/hokkaido" as const,
  toyamaMap: () => "/toyama" as const,
  shimaneMap: () => "/shimane" as const,
  kyotoMap: () => "/kyoto" as const,
  localEditionUpdates: () => "/updates" as const,
  tokyoMap: () => "/tokyo" as const,
  saitamaMap: () => "/saitama" as const,
  chibaMap: () => "/chiba" as const,
  shigaMap: () => "/shiga" as const,
  fukuokaMap: () => "/fukuoka" as const,
  shizuokaMap: () => "/shizuoka" as const,
  kanagawaMap: () => "/kanagawa" as const,
  naraMap: () => "/nara" as const,
  okinawaMap: () => "/okinawa" as const,
  oitaMap: () => "/oita" as const,
  hiroshimaMap: () => "/hiroshima" as const,
  aichiMap: () => "/aichi" as const,
  iwateMap: () => "/iwate" as const,
  gifuMap: () => "/gifu" as const,
  wakayamaMap: () => "/wakayama" as const,
  yamagataMap: () => "/yamagata" as const,
  fukuiMap: () => "/fukui" as const,
  hyogoMap: () => "/hyogo" as const,
  ibarakiMap: () => "/ibaraki" as const,
  kumamotoMap: () => "/kumamoto" as const,
  yamanashiMap: () => "/yamanashi" as const,
  otaHome: (sessionId?: string) =>
    sessionId
      ? (`/ota?session=${encodeURIComponent(sessionId)}` as const)
      : ("/ota" as const),
  otaBillDetail: (billId: string) => `/ota/bills/${billId}` as const,
  otaQuestionCounts: () => "/ota/questions" as const,
  otaBudget: () => "/ota/budget" as const,
  takasakiHome: (sessionId?: string) =>
    sessionId
      ? (`/takasaki?session=${encodeURIComponent(sessionId)}` as const)
      : ("/takasaki" as const),
  takasakiBillDetail: (itemId: string) => `/takasaki/bills/${itemId}` as const,
  takasakiQuestionCounts: () => "/takasaki/questions" as const,
  takasakiBudget: () => "/takasaki/budget" as const,
  terms: () => "/terms" as const,
  privacy: () => "/privacy" as const,
  developers: () => "/developers" as const,
  developersOpenDataApi: () => "/developers/open-data-api" as const,
  interviewDataTerms: () => "/developers/interview-data-terms" as const,

  // ── 議案 ──────────────────────────────────────────
  billsList: () => "/bills" as const,
  billDetail: (billId: string) => `/bills/${billId}` as const,
  billOpinions: (billId: string) => `/bills/${billId}/opinions` as const,
  billTopics: (billId: string) => `/bills/${billId}/topics` as const,
  billTopicDetail: (billId: string, topicId: string, filter?: string) =>
    filter && filter !== "all"
      ? (`/bills/${billId}/topics/${topicId}?filter=${encodeURIComponent(filter)}` as const)
      : (`/bills/${billId}/topics/${topicId}` as const),

  // ── インタビュー ──────────────────────────────────
  interviewLP: (billId: string) => `/bills/${billId}/interview` as const,
  interviewDisclosure: (billId: string) =>
    `/bills/${billId}/interview/disclosure` as const,
  interviewChat: (billId: string) => `/bills/${billId}/interview/chat` as const,

  // ── プレビュー（token 付き） ──────────────────────
  previewBillDetail: (billId: string, token: string) =>
    `/preview/bills/${billId}?token=${encodeURIComponent(token)}` as const,
  previewInterviewLP: (billId: string, token: string) =>
    `/preview/bills/${billId}/interview?token=${encodeURIComponent(token)}` as const,
  previewInterviewDisclosure: (billId: string, token: string) =>
    `/preview/bills/${billId}/interview/disclosure?token=${encodeURIComponent(token)}` as const,
  previewInterviewChat: (billId: string, token: string) =>
    `/preview/bills/${billId}/interview/chat?token=${encodeURIComponent(token)}` as const,

  // ── レポート ──────────────────────────────────────
  publicReport: (reportId: string) => `/report/${reportId}` as const,
  reportComplete: (reportId: string) => `/report/${reportId}/complete` as const,
  legacyReportChatLog: (reportId: string) =>
    `/report/${reportId}/chat-log` as const,

  // ── 国会セッション ────────────────────────────────
  kokkaiSessionBills: (slug: string) => `/kokkai/${slug}/bills` as const,
} as const;
