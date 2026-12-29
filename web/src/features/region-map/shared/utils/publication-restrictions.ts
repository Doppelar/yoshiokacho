export const NEEDS_CONFIRMATION_LABEL = "二次利用の確認中";

export type PublicationRestriction = {
  label: typeof NEEDS_CONFIRMATION_LABEL;
  /** 市町村名に続けて表示する説明 */
  description: string;
};

/**
 * 議会の会議録などの利用規約で無断引用を明示的に禁止している市町村（都道府県 id ごと）。
 * 確認が取れるまでみらい議会は掲載せず（二次利用の確認中）、掲載率の分母（全国・都道府県の市町村数）からも外す。
 */
export const QUOTATION_PROHIBITED_MUNICIPALITIES: Readonly<
  Record<string, readonly string[]>
> = {
  fukushima: ["郡山市", "棚倉町"],
  ibaraki: ["鹿嶋市"],
  tochigi: ["宇都宮市", "栃木市", "益子町"],
  nagano: ["富士見町"],
  gifu: ["大垣市", "池田町"],
  kyoto: ["精華町", "久御山町"],
  hyogo: ["太子町"],
  tottori: ["南部町"],
  saga: ["唐津市"],
  kumamoto: ["山鹿市"],
  kagoshima: ["中種子町"],
};

/**
 * 利用規約で事前の相談・許可を求めている市町村（適法な引用を認める例外の記載がない）。
 * 確認が取れるまでみらい議会は掲載しない（二次利用の確認中）が、掲載率の分母には残す。
 */
export const NEEDS_CONFIRMATION_MUNICIPALITIES: Readonly<
  Record<string, readonly string[]>
> = {
  yamagata: ["尾花沢市", "河北町", "中山町"],
  tochigi: ["佐野市"],
  ishikawa: ["白山市"],
  fukui: ["若狭町"],
  nagano: ["飯島町"],
  shizuoka: ["長泉町"],
  tokushima: ["徳島市"],
};

const QUOTATION_PROHIBITED: PublicationRestriction = {
  label: NEEDS_CONFIRMATION_LABEL,
  description:
    "は議会の資料の無断引用を禁止しているため、確認が取れるまでみらい議会の掲載を控えています。",
};

const NEEDS_CONFIRMATION: PublicationRestriction = {
  label: NEEDS_CONFIRMATION_LABEL,
  description:
    "は議会の資料の利用に事前の相談・許可が必要なため、確認が取れるまでみらい議会の掲載を控えています。",
};

function isListed(
  list: Readonly<Record<string, readonly string[]>>,
  prefectureId: string,
  name: string
): boolean {
  return list[prefectureId]?.includes(name.trim()) ?? false;
}

/** 掲載を控えている市町村なら、その理由を返す。 */
export function getPublicationRestriction(
  prefectureId: string | undefined,
  name: string
): PublicationRestriction | undefined {
  if (!prefectureId) return undefined;
  if (isListed(QUOTATION_PROHIBITED_MUNICIPALITIES, prefectureId, name)) {
    return QUOTATION_PROHIBITED;
  }
  if (isListed(NEEDS_CONFIRMATION_MUNICIPALITIES, prefectureId, name)) {
    return NEEDS_CONFIRMATION;
  }
  return undefined;
}

/** 無断引用禁止の市町村の数。都道府県 id を省略すると全国の合計。 */
export function countQuotationProhibited(prefectureId?: string): number {
  if (prefectureId) {
    return QUOTATION_PROHIBITED_MUNICIPALITIES[prefectureId]?.length ?? 0;
  }
  return Object.values(QUOTATION_PROHIBITED_MUNICIPALITIES).reduce(
    (sum, names) => sum + names.length,
    0
  );
}

/**
 * 利用規約で、議会の資料などの二次利用を積極的に認めている自治体（都道府県 id ごと）。
 * 都道府県名は県（道）そのもの。まだ公開していない市町村は一覧のボタンを青くして示す。
 */
export const ACTIVE_REUSE_MUNICIPALITIES: Readonly<
  Record<string, readonly string[]>
> = {
  hokkaido: [
    "北海道",
    "上砂川町",
    "函館市",
    "士別市",
    "室蘭市",
    "当麻町",
    "森町",
  ],
  aomori: ["平川市"],
  iwate: ["二戸市"],
  miyagi: ["大衡村"],
  fukushima: ["三春町", "平田村"],
  ibaraki: ["八千代町", "古河市", "牛久市"],
  saitama: ["嵐山町", "志木市"],
  tokyo: ["千代田区", "昭島市", "武蔵野市"],
  fukui: ["福井市"],
  nagano: ["東御市"],
  aichi: ["名古屋市", "武豊町"],
  shiga: ["多賀町", "豊郷町"],
  osaka: ["大阪市"],
  hyogo: ["神戸市"],
  wakayama: ["和歌山県", "紀美野町"],
  tottori: ["鳥取市"],
  shimane: ["隠岐の島町"],
  yamaguchi: ["上関町"],
  kagawa: ["丸亀市"],
  ehime: ["久万高原町"],
  kochi: ["いの町", "田野町", "馬路村"],
  kumamoto: ["菊池市"],
  oita: ["日出町"],
  kagoshima: ["南九州市"],
};

/** 二次利用を積極的に認めている自治体かどうか。 */
export function isActiveReuseAllowed(
  prefectureId: string | undefined,
  name: string
): boolean {
  if (!prefectureId) return false;
  return isListed(ACTIVE_REUSE_MUNICIPALITIES, prefectureId, name);
}

/**
 * 自治体の公式サイトが停止・メンテナンス中で、資料を確かめられない自治体（都道府県 id ごと）。
 * まだ公開していない市町村だけ、準備中の代わりにこの旨を案内する。
 */
export const OFFICIAL_SITE_SUSPENDED: Readonly<
  Record<string, Readonly<Record<string, string>>>
> = {
  gifu: { 東白川村: "セキュリティ調査のため一時停止中" },
  hiroshima: { 江田島市: "緊急メンテナンス中（新しいサイトは2月末の予定）" },
  saga: {
    みやき町: "不正アクセスによる改ざんの疑いで公開停止中（再開は未定）",
  },
};

export const OFFICIAL_SITE_SUSPENDED_LABEL = "公式サイト停止中";

/** まだ公開していない市町村で、公式サイトが停止中ならその理由を返す。 */
export function getOfficialSiteSuspension(
  prefectureId: string | undefined,
  municipality: { name: string; href?: string }
): string | undefined {
  if (!prefectureId || municipality.href) return undefined;
  return OFFICIAL_SITE_SUSPENDED[prefectureId]?.[municipality.name.trim()];
}
