export const NEEDS_CONFIRMATION_LABEL = "要確認";

export type PublicationRestriction = {
  label: typeof NEEDS_CONFIRMATION_LABEL;
  /** 市町村名に続けて表示する説明 */
  description: string;
};

/**
 * 議会の会議録などの利用規約で無断引用を明示的に禁止している市町村（都道府県 id ごと）。
 * 確認が取れるまでみらい議会は掲載せず（要確認）、掲載率の分母（全国・都道府県の市町村数）からも外す。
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
 * 確認が取れるまでみらい議会は掲載しない（要確認）が、掲載率の分母には残す。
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

export type RestrictedMunicipality = {
  prefectureId: string;
  name: string;
  /** 利用規約の書き方。無断引用禁止は分母から外し、事前相談型は分母に残す */
  reason: "無断引用禁止" | "事前相談・許可が必要";
};

/**
 * 要確認の市町村を全国分まとめて返す。都道府県は prefectureOrder の順に並べ、
 * 同じ県の中では無断引用禁止、事前相談型の順にする。
 */
export function listRestrictedMunicipalities(
  prefectureOrder: readonly string[]
): RestrictedMunicipality[] {
  const entries = (
    [
      [QUOTATION_PROHIBITED_MUNICIPALITIES, "無断引用禁止"],
      [NEEDS_CONFIRMATION_MUNICIPALITIES, "事前相談・許可が必要"],
    ] as const
  ).flatMap(([list, reason]) =>
    Object.entries(list).flatMap(([prefectureId, names]) =>
      names.map((name) => ({ prefectureId, name, reason }))
    )
  );
  const rank = (prefectureId: string) => {
    const index = prefectureOrder.indexOf(prefectureId);
    return index === -1 ? prefectureOrder.length : index;
  };
  return entries
    .map((entry, index) => ({ entry, index }))
    .sort(
      (a, b) =>
        rank(a.entry.prefectureId) - rank(b.entry.prefectureId) ||
        a.index - b.index
    )
    .map(({ entry }) => entry);
}
