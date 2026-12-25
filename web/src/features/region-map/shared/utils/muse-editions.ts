import { isMuseUrl } from "./is-muse-url";

/** 一覧の振り分けに使う、市町村ごとのリンクの項目 */
export type EditionLinkFields = {
  id: string;
  name: string;
  href?: string;
  external?: boolean;
  additionalSites?: readonly { label: string; href: string }[];
  /** 群馬県など、MUSE 版を別の項目で持つ県のための MUSE 版リンク */
  museHref?: string;
};

export type MuseEditionLink = {
  id: string;
  name: string;
  href: string;
};

/**
 * 「みらい議会地方版」の一覧に出す形にする。MUSE 版のリンクは外し、
 * 地方版のリンクだけを残す（地方版が無ければリンクの無い項目になる）。
 * 代表リンクが MUSE 版で、別サイトに地方版があるときはそれを代表にする。
 */
export function toLocalEditionItem<T extends EditionLinkFields>(item: T): T {
  const localSites = (item.additionalSites ?? []).filter(
    (site) => !isMuseUrl(site.href)
  );
  const rest = {
    museHref: undefined,
    additionalSites: localSites.length > 0 ? localSites : undefined,
  };
  if (item.href && !isMuseUrl(item.href)) return { ...item, ...rest };
  const [first, ...others] = localSites;
  if (first) {
    return {
      ...item,
      ...rest,
      href: first.href,
      external: true,
      additionalSites: others.length > 0 ? others : undefined,
    };
  }
  return {
    ...item,
    ...rest,
    href: undefined,
    external: undefined,
    additionalSites: undefined,
  };
}

/** 「MUSE版」の一覧に出すリンク。MUSE 版がある市町村だけを、データの並び順で返す */
export function listMuseEditions(
  items: readonly EditionLinkFields[]
): MuseEditionLink[] {
  return items.flatMap((item) => {
    const hrefs = [
      item.href,
      item.museHref,
      ...(item.additionalSites ?? []).map((site) => site.href),
    ].filter((href): href is string => isMuseUrl(href));
    return [...new Set(hrefs)].map((href, index) => ({
      id: index === 0 ? item.id : `${item.id}-${index + 1}`,
      name: index === 0 ? item.name : `${item.name}（${index + 1}）`,
      href,
    }));
  });
}
