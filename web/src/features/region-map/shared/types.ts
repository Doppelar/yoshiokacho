export type RegionMunicipality = {
  id: string;
  name: string;
  type: "市" | "町" | "村";
  mapX: number;
  mapY: number;
  status: "live" | "upcoming";
  href?: string;
  external?: boolean;
  /**
   * 作成者の方のサイトが今は表示できない状態。リンクは残したまま工事中と案内する。
   */
  underConstruction?: boolean;
  /**
   * 同じ市町村について、別の方が作成した版が複数あるときの2つ目以降のリンク。
   * 代表として `href` を1つ選び、残りをここに並べる。
   */
  additionalSites?: readonly { label: string; href: string }[];
};

export type RegionMapConfig = {
  prefectureName: string;
  portalHref?: string;
  prefectureCode: string;
  imageSrc: string;
  municipalities: readonly RegionMunicipality[];
};
