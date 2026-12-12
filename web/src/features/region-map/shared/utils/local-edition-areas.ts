import { MUNICIPALITY_MAP_SHAPES } from "../municipality-map-shapes";
import { isMuseUrl } from "./is-muse-url";

type MapMunicipality = {
  id: string;
  status: string;
  href?: string;
};

/**
 * みらい議会地方版（このサイト内のページ・有志の方のサイト）を公開している市町村か。
 * MUSE（muse.ai）で公開しているものは含めない。
 */
export function isLocalEdition(municipality: MapMunicipality): boolean {
  const href = municipality.href?.trim();
  return municipality.status === "live" && Boolean(href) && !isMuseUrl(href);
}

const shapeIdSets = new Map<string, ReadonlySet<string>>();

function shapeIds(imageSrc: string): ReadonlySet<string> {
  let ids = shapeIdSets.get(imageSrc);
  if (!ids) {
    ids = new Set(MUNICIPALITY_MAP_SHAPES[imageSrc]?.ids ?? []);
    shapeIdSets.set(imageSrc, ids);
  }
  return ids;
}

/** 地図上でその市町村の形に色を付けるか（みらい議会地方版があり、形を取り出せている）。 */
export function hasLocalEditionArea(
  imageSrc: string,
  municipality: MapMunicipality
): boolean {
  return (
    isLocalEdition(municipality) && shapeIds(imageSrc).has(municipality.id)
  );
}

/** 地図上で色を付ける市町村の ID。データの並び順のまま返す。 */
export function localEditionAreaIds(
  imageSrc: string,
  municipalities: readonly MapMunicipality[]
): string[] {
  return municipalities
    .filter((municipality) => hasLocalEditionArea(imageSrc, municipality))
    .map((municipality) => municipality.id);
}
