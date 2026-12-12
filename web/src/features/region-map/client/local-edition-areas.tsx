import { MUNICIPALITY_MAP_SHAPES } from "../shared/municipality-map-shapes";
import { localEditionAreaIds } from "../shared/utils/local-edition-areas";

type LocalEditionAreasProps = {
  /** 下に敷いている地図画像のパス。形のファイルを引くのに使う。 */
  imageSrc: string;
  municipalities: readonly { id: string; status: string; href?: string }[];
};

/**
 * みらい議会地方版のある市町村の形を、地図画像の上に色で重ねる。
 * 乗算で重ねるので、地図の境界線と地名はそのまま読める。
 */
export function LocalEditionAreas({
  imageSrc,
  municipalities,
}: LocalEditionAreasProps) {
  const shapes = MUNICIPALITY_MAP_SHAPES[imageSrc];
  const ids = localEditionAreaIds(imageSrc, municipalities);
  if (!shapes || ids.length === 0) return null;
  return (
    <svg
      aria-hidden="true"
      data-testid="local-edition-areas"
      viewBox={`0 0 ${shapes.width} ${shapes.height}`}
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full fill-primary-accent opacity-60 mix-blend-multiply"
    >
      {ids.map((id) => (
        <use key={id} href={`${shapes.src}#m-${id}`} />
      ))}
    </svg>
  );
}

/** 地図の色の意味を、地図の下に添える。色を付けた市町村がないときは出さない。 */
export function LocalEditionAreaLegend({
  imageSrc,
  municipalities,
}: LocalEditionAreasProps) {
  if (localEditionAreaIds(imageSrc, municipalities).length === 0) return null;
  return (
    <p className="mt-2 flex items-center gap-2 text-xs text-mirai-text-secondary">
      <span
        aria-hidden="true"
        className="inline-block h-3 w-3 rounded-sm bg-primary-accent opacity-60"
      />
      色の付いた市町村は、みらい議会地方版（このサイト内のページ・有志の方のサイト）があります。
    </p>
  );
}
