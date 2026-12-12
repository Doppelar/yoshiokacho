// 市町村地図の SVG から、市町村ごとの形を ID 付きで取り出す。
//
// 使い方:
//   node scripts/maps/generate-municipality-shapes.mjs
//
// 地図画像（web/public/img/*-map.svg）は市町村ごとに1つの path で描かれているが、ID を持たない。
// 各市町村の点（municipalities.ts の mapX/mapY）を含む path を、その市町村の形とみなし、
// web/public/img/<地図名>-shapes.svg に <path id="m-<市町村ID>"> として書き出す。
// ページは、みらい議会地方版のある市町村の形をこのファイルから <use> で重ねて色を付ける。
// 地図や市町村データを作り直したら、このスクリプトも実行し直す。
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const IMG = "web/public/img";
const FEATURES = "web/src/features";
const MANIFEST =
  "web/src/features/region-map/shared/municipality-map-shapes.ts";

/** 地図画像と、その上に点を置く市町村データの組。 */
function mapSources() {
  const sources = readdirSync(IMG)
    .filter((file) => file.endsWith("-municipality-map.svg"))
    .map((file) => {
      const slug = file.replace("-municipality-map.svg", "");
      return {
        image: file,
        data: `${FEATURES}/${slug}-map/shared/municipalities.ts`,
        include: () => true,
      };
    });
  // 東京都は本土図（市・町村）と23区の拡大図（区）の2枚に分かれる。
  const tokyo = `${FEATURES}/tokyo-map/shared/municipalities.ts`;
  sources.push(
    {
      image: "tokyo-mainland-map.svg",
      data: tokyo,
      include: (entry) => entry.group === "市" || entry.group === "町村",
    },
    {
      image: "tokyo-23-wards-map.svg",
      data: tokyo,
      include: (entry) => entry.group === "区",
    }
  );
  return sources.sort((a, b) => a.image.localeCompare(b.image));
}

function readEntries(path) {
  const source = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
  return source
    .split(/\n {2}\{\n/)
    .slice(1)
    .map((block) => ({
      id: block.match(/^ {4}id: "([^"]+)",/m)?.[1],
      group: block.match(/^ {4}group: "([^"]+)",/m)?.[1],
      mapX: Number(block.match(/^ {4}mapX: ([\d.]+),/m)?.[1]),
      mapY: Number(block.match(/^ {4}mapY: ([\d.]+),/m)?.[1]),
    }))
    .filter(
      (entry) =>
        entry.id && Number.isFinite(entry.mapX) && Number.isFinite(entry.mapY)
    );
}

/** SVG の path を、属する clip-path（離島の別枠）と一緒に順に取り出す。 */
function readPaths(svg) {
  const paths = [];
  const clipStack = [];
  const tokens = svg.matchAll(/<g\b([^>]*)>|<\/g>|<path\b([^>]*?)\/?>/g);
  for (const token of tokens) {
    if (token[0].startsWith("</g")) {
      clipStack.pop();
    } else if (token[0].startsWith("<g")) {
      clipStack.push(token[1].match(/clip-path="url\(#([^)]+)\)"/)?.[1]);
    } else {
      const d = token[2].match(/\bd="([^"]+)"/)?.[1];
      if (!d) continue;
      const rings = d
        .split(/[Zz]/)
        .map((part) =>
          [...part.matchAll(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g)].map((m) => [
            Number(m[1]),
            Number(m[2]),
          ])
        )
        .filter((ring) => ring.length >= 3);
      paths.push({
        d,
        rings,
        clip: clipStack.findLast((clip) => clip),
      });
    }
  }
  return paths;
}

function ringContains(ring, [x, y]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

// 地図は fill-rule="evenodd" なので、点を囲む輪の数が奇数なら内側。
function pathContains(path, point) {
  let count = 0;
  for (const ring of path.rings) if (ringContains(ring, point)) count += 1;
  return count % 2 === 1;
}

function ringArea(ring) {
  let area = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    area += ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
  }
  return Math.abs(area / 2);
}

function distanceToPath(path, [x, y]) {
  let best = Infinity;
  for (const ring of path.rings) {
    for (const [px, py] of ring) best = Math.min(best, Math.hypot(px - x, py - y));
  }
  return best;
}

// 点の近さで選ぶのは、点が境界のすぐ外に置かれているときの保険。
const MAX_SNAP_DISTANCE = 12;

const manifest = {};
const problems = [];

for (const source of mapSources()) {
  const svg = readFileSync(`${IMG}/${source.image}`, "utf8");
  const [, , width, height] = svg
    .match(/viewBox="([^"]+)"/)[1]
    .split(/\s+/)
    .map(Number);
  const paths = readPaths(svg);
  const clips = [...svg.matchAll(/<clipPath\b[\s\S]*?<\/clipPath>/g)].map(
    (m) => m[0]
  );
  const shapes = [];
  const ids = [];
  const used = new Map();
  for (const entry of readEntries(source.data).filter(source.include)) {
    const point = [(entry.mapX / 100) * width, (entry.mapY / 100) * height];
    const inside = paths
      .filter((path) => pathContains(path, point))
      .sort(
        (a, b) =>
          a.rings.reduce((s, r) => s + ringArea(r), 0) -
          b.rings.reduce((s, r) => s + ringArea(r), 0)
      );
    let path = inside[0];
    if (!path) {
      const nearest = paths
        .map((candidate) => ({
          candidate,
          distance: distanceToPath(candidate, point),
        }))
        .sort((a, b) => a.distance - b.distance)[0];
      if (nearest && nearest.distance <= MAX_SNAP_DISTANCE) {
        path = nearest.candidate;
      } else {
        problems.push(`${source.image}: ${entry.id} の点を含む形がない`);
        continue;
      }
    }
    if (used.has(path)) {
      problems.push(
        `${source.image}: ${entry.id} と ${used.get(path)} が同じ形を指す`
      );
      continue;
    }
    used.set(path, entry.id);
    ids.push(entry.id);
    const clip = path.clip ? ` clip-path="url(#${path.clip})"` : "";
    shapes.push(`<path id="m-${entry.id}" d="${path.d}"${clip}/>`);
  }
  const shapesFile = source.image.replace(/-map\.svg$/, "-shapes.svg");
  const defs = clips.length ? `<defs>${clips.join("")}</defs>` : "";
  writeFileSync(
    `${IMG}/${shapesFile}`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${defs}${shapes.join("")}</svg>\n`
  );
  manifest[`/img/${source.image}`] = {
    src: `/img/${shapesFile}`,
    width,
    height,
    ids,
  };
}

const entries = Object.entries(manifest)
  .map(
    ([image, shape]) =>
      `  "${image}": {\n    src: "${shape.src}",\n    width: ${shape.width},\n    height: ${shape.height},\n    ids: [${shape.ids.map((id) => `"${id}"`).join(", ")}],\n  },`
  )
  .join("\n");

writeFileSync(
  MANIFEST,
  `// このファイルは scripts/maps/generate-municipality-shapes.mjs が生成する。手で編集しない。

export type MunicipalityMapShapes = {
  /** 市町村ごとの形（<path id="m-<市町村ID>">）を収めた SVG */
  src: string;
  width: number;
  height: number;
  /** 形を取り出せた市町村の ID */
  ids: readonly string[];
};

/** 地図画像のパスごとの、市町村の形のファイル。 */
export const MUNICIPALITY_MAP_SHAPES: Readonly<
  Record<string, MunicipalityMapShapes>
> = {
${entries}
};
`
);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
}
console.log(
  `${Object.keys(manifest).length}枚の地図から形を書き出しました（問題 ${problems.length}件）`
);
