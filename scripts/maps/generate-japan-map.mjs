// 全国の都道府県地図を CODH の境界データから生成する。
//
// 使い方:
//   curl -o jp_pref.c.topojson \
//     https://geoshape.ex.nii.ac.jp/city/topojson/20230101/jp_pref.c.topojson
//   node scripts/maps/generate-japan-map.mjs jp_pref.c.topojson [--apply]
//
// web/public/img/japan-prefecture-map.svg（地図）と
// web/public/img/japan-prefecture-shapes.svg（都道府県ごとの形。<path id="p-<都道府県ID>">）を書き出す。
// --apply を付けると prefectures.ts の mapX/mapY（点の位置、%）も更新する。
// 沖縄県は左上の別枠に描く。八丈島より南の伊豆諸島・小笠原諸島（東京都）、トカラ列島より南（鹿児島県）、
// 北方領土は、地図の枠を広げすぎるため描かない。
import { readFileSync, writeFileSync } from "node:fs";

const WIDTH = 800;
const PADDING = 12;
const PREFECTURES_TS = "web/src/features/japan-map/shared/prefectures.ts";
const SOURCE =
  "Based on Historical Administrative Areas Dataset beta (CODH), 2023-01-01. CC BY 4.0. https://geoshape.ex.nii.ac.jp/city/ doi:10.20676/00000447. Projected for this site.";

const [topojsonPath, flag] = process.argv.slice(2);
if (!topojsonPath) {
  console.error(
    "usage: node scripts/maps/generate-japan-map.mjs <topojson> [--apply]"
  );
  process.exit(1);
}

const topology = JSON.parse(readFileSync(topojsonPath, "utf8"));
const { scale, translate } = topology.transform;
const arcs = topology.arcs.map((arc) => {
  let x = 0;
  let y = 0;
  return arc.map(([dx, dy]) => {
    x += dx;
    y += dy;
    return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
  });
});

function ring(indexes) {
  const points = [];
  for (const index of indexes) {
    const arc = index >= 0 ? arcs[index] : [...arcs[~index]].reverse();
    points.push(...(points.length ? arc.slice(1) : arc));
  }
  return points;
}

// prefectures.ts の名前 → ID
const prefectureSource = readFileSync(PREFECTURES_TS, "utf8").replace(
  /\r\n/g,
  "\n"
);
const idByName = new Map(
  [...prefectureSource.matchAll(/id: "([^"]+)",\n\s+name: "([^"]+)",/g)].map(
    (m) => [m[2], m[1]]
  )
);

/** 島ごとの外周の緯度経度の範囲。 */
function polygonCenter(polygon) {
  const outer = polygon[0];
  let lon = 0;
  let lat = 0;
  for (const [x, y] of outer) {
    lon += x;
    lat += y;
  }
  return [lon / outer.length, lat / outer.length];
}

const features = Object.values(topology.objects)[0].geometries.map((g) => {
  const name = g.properties.N03_001;
  const id = idByName.get(name);
  if (!id) throw new Error(`prefectures.ts に ${name} がない`);
  const polygons = (g.type === "Polygon" ? [g.arcs] : g.arcs)
    .map((polygon) => polygon.map(ring))
    .filter((polygon) => {
      const [lon, lat] = polygonCenter(polygon);
      if (id === "tokyo") return lat > 33.5; // 八丈島より南の伊豆諸島・小笠原諸島
      if (id === "kagoshima") return lat > 30.2; // トカラ列島・奄美群島
      // 北方領土は北海道の市町村地図と同じく描かない（地図の枠を広げすぎるため）
      if (id === "hokkaido") return lon < 145.6 || lat < 43.2;
      return true;
    });
  return { id, name, polygons, inset: id === "okinawa" };
});

function ringArea(points) {
  let area = 0;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    area += points[j][0] * points[i][1] - points[i][0] * points[j][1];
  }
  return area / 2;
}

function contains(points, [x, y]) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function largestRing(polygons) {
  return polygons
    .map((polygon) => polygon[0])
    .sort((a, b) => Math.abs(ringArea(b)) - Math.abs(ringArea(a)))[0];
}

// 最大の島の重心。外れる形のときは重心の高さで最も広い内側区間の中点。
function labelPoint(polygons) {
  const outer = largestRing(polygons);
  const area = ringArea(outer);
  let cx = 0;
  let cy = 0;
  for (let i = 0, j = outer.length - 1; i < outer.length; j = i++) {
    const cross = outer[j][0] * outer[i][1] - outer[i][0] * outer[j][1];
    cx += (outer[j][0] + outer[i][0]) * cross;
    cy += (outer[j][1] + outer[i][1]) * cross;
  }
  const centroid = [cx / (6 * area), cy / (6 * area)];
  if (contains(outer, centroid)) return centroid;
  const crossings = [];
  for (let i = 0, j = outer.length - 1; i < outer.length; j = i++) {
    const [xi, yi] = outer[i];
    const [xj, yj] = outer[j];
    if (yi > centroid[1] !== yj > centroid[1]) {
      crossings.push(((xj - xi) * (centroid[1] - yi)) / (yj - yi) + xi);
    }
  }
  crossings.sort((a, b) => a - b);
  let best = centroid;
  let widest = 0;
  for (let i = 0; i + 1 < crossings.length; i += 2) {
    if (crossings[i + 1] - crossings[i] > widest) {
      widest = crossings[i + 1] - crossings[i];
      best = [(crossings[i] + crossings[i + 1]) / 2, centroid[1]];
    }
  }
  return best;
}

function range(values) {
  let min = Infinity;
  let max = -Infinity;
  for (const v of values) {
    if (v < min) min = v;
    if (v > max) max = v;
  }
  return [min, max];
}

function createProjection(fitFeatures, width, ox, oy, padding) {
  const points = fitFeatures.flatMap((f) => f.polygons.flat(2));
  const [minLat, maxLat] = range(points.map(([, lat]) => lat));
  const cosLat = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);
  const [minX, maxX] = range(points.map(([lon]) => lon * cosLat));
  const [minY, maxY] = range(points.map(([, lat]) => -lat));
  const k = (width - padding * 2) / (maxX - minX);
  const height = Math.ceil((maxY - minY) * k + padding * 2);
  const project = ([lon, lat]) => [
    (lon * cosLat - minX) * k + padding + ox,
    (-lat - minY) * k + padding + oy,
  ];
  return { project, height };
}

const fmt = (n) => n.toFixed(1);
const MIN_STEP = 0.8;

// 直前に残した点から MIN_STEP px 未満の点を省き、MIN_STEP px 未満の小島は描かない。
function thin(points) {
  const kept = [points[0]];
  for (const p of points.slice(1)) {
    const last = kept[kept.length - 1];
    if (Math.hypot(p[0] - last[0], p[1] - last[1]) >= MIN_STEP) kept.push(p);
  }
  const [minX, maxX] = range(kept.map(([x]) => x));
  const [minY, maxY] = range(kept.map(([, y]) => y));
  return kept.length >= 3 && Math.max(maxX - minX, maxY - minY) >= MIN_STEP
    ? kept
    : [];
}

function pathData(polygons, project) {
  return polygons
    .flat()
    .map((points) => thin(points.map(project)))
    .filter((points) => points.length)
    .map(
      (points) => `M${points.map(([x, y]) => `${fmt(x)},${fmt(y)}`).join("L")}Z`
    )
    .join("");
}

const mainFeatures = features.filter((f) => !f.inset);
const main = createProjection(mainFeatures, WIDTH, 0, 0, PADDING);
const HEIGHT = main.height;

// 沖縄県の別枠（左上の日本海側）。
const okinawa = features.find((f) => f.inset);
const BOX = { x: 8, y: 8, width: 220 };
const probe = createProjection([okinawa], BOX.width, 0, 0, 10);
BOX.height = probe.height + 16;
const inset = createProjection([okinawa], BOX.width, BOX.x, BOX.y + 16, 10);

// ページでは都道府県名の短い表記（群馬・東京など）をラベルとして点の位置に置く。
// 幅 REFERENCE_WIDTH px で表示したときに重ならないよう、ラベルを上下に押し分けた位置を点の位置にする。
const REFERENCE_WIDTH = 600;
const PX = WIDTH / REFERENCE_WIDTH;
const shortName = (name) => (name === "北海道" ? name : name.replace(/[都府県]$/, ""));

const shapes = [];
const labels = [];
for (const feature of features) {
  const { project } = feature.inset ? inset : main;
  shapes.push({ id: feature.id, d: pathData(feature.polygons, project) });
  const [x, y] = project(labelPoint(feature.polygons));
  labels.push({
    id: feature.id,
    x,
    y,
    w: (shortName(feature.name).length * 11 + 10) * PX,
    h: 17 * PX,
  });
}

// 重なる2つのラベルを、重なりの半分ずつ上下に離す。
for (let iteration = 0; iteration < 200; iteration++) {
  let moved = false;
  for (let i = 0; i < labels.length; i++) {
    for (let j = i + 1; j < labels.length; j++) {
      const a = labels[i];
      const b = labels[j];
      const overlapX = (a.w + b.w) / 2 - Math.abs(a.x - b.x);
      const overlapY = (a.h + b.h) / 2 - Math.abs(a.y - b.y);
      if (overlapX <= 0 || overlapY <= 0) continue;
      const shift = overlapY / 2 + 0.1;
      if (a.y <= b.y) {
        a.y -= shift;
        b.y += shift;
      } else {
        a.y += shift;
        b.y -= shift;
      }
      moved = true;
    }
  }
  if (!moved) break;
}

const positions = {};
for (const label of labels) {
  positions[label.id] = {
    mapX: Number(((label.x / WIDTH) * 100).toFixed(1)),
    mapY: Number(((label.y / HEIGHT) * 100).toFixed(1)),
  };
}

const box = `<rect x="${BOX.x}" y="${BOX.y}" width="${BOX.width}" height="${BOX.height}" fill="#f8fafc" stroke="black" stroke-width="1" stroke-dasharray="5 3"/><text x="${BOX.x + 6}" y="${BOX.y + 13}" font-size="11" font-family="sans-serif" fill="black">沖縄県（縮尺は本土と異なります）</text>`;
const header = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}"`;

writeFileSync(
  "web/public/img/japan-prefecture-map.svg",
  `${header} role="img"><title>日本の都道府県地図</title><metadata>${SOURCE}</metadata>${box}${shapes
    .map(
      (s) =>
        `<path d="${s.d}" fill="white" stroke="#64748b" stroke-width="0.8" stroke-linejoin="round" fill-rule="evenodd"/>`
    )
    .join("")}</svg>\n`
);
writeFileSync(
  "web/public/img/japan-prefecture-shapes.svg",
  `${header}>${shapes
    .map((s) => `<path id="p-${s.id}" d="${s.d}" fill-rule="evenodd"/>`)
    .join("")}</svg>\n`
);

if (flag === "--apply") {
  let updated = prefectureSource;
  for (const [id, p] of Object.entries(positions)) {
    const re = new RegExp(
      `(id: "${id}",\\n[\\s\\S]*?)mapX: [\\d.]+,\\n(\\s+)mapY: [\\d.]+,`
    );
    if (!re.test(updated)) throw new Error(`mapX/mapY がない: ${id}`);
    updated = updated.replace(
      re,
      (m, before, indent) =>
        `${before}mapX: ${p.mapX},\n${indent}mapY: ${p.mapY},`
    );
  }
  writeFileSync(PREFECTURES_TS, updated);
}

console.log(JSON.stringify({ width: WIDTH, height: HEIGHT, positions }));
