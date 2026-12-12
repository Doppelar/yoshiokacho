"use client";

import { ExternalLink } from "lucide-react";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  MapChoiceChip,
  MapHotspot,
} from "@/features/region-map/client/map-hotspot";
import { routes } from "@/lib/routes";
import {
  PREFECTURE_REGIONS,
  PREFECTURES,
  type Prefecture,
} from "../shared/prefectures";
import { REGION_LINKS } from "../shared/region-links";
import { shortPrefectureName } from "../shared/utils/short-prefecture-name";

/** 都道府県ごとの形（<path id="p-<都道府県ID>">）。scripts/maps/generate-japan-map.mjs が生成する。 */
const PREFECTURE_SHAPES_SRC = "/img/japan-prefecture-shapes.svg";
const MAP_WIDTH = 800;
const MAP_HEIGHT = 885;

type JapanPrefectureMapProps = {
  /** 全市町村の掲載を達成した都道府県。地図で形に色を付ける。 */
  completedPrefectureIds?: readonly string[];
};

export function JapanPrefectureMap({
  completedPrefectureIds = [],
}: JapanPrefectureMapProps) {
  const completed = new Set(completedPrefectureIds);
  const [selectedId, setSelectedId] = useState("gunma");
  const selected =
    PREFECTURES.find((item) => item.id === selectedId) ??
    PREFECTURES.find((item) => item.id === "gunma");

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-2xl border bg-[#c5d6ea] p-2 sm:p-3">
        <div className="relative">
          <Image
            src="/img/japan-prefecture-map.svg"
            alt="日本の都道府県地図"
            width={MAP_WIDTH}
            height={MAP_HEIGHT}
            className="h-auto w-full"
            priority
          />
          {completed.size > 0 && (
            <svg
              aria-hidden="true"
              data-testid="completed-prefecture-areas"
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full fill-primary-accent opacity-60 mix-blend-multiply"
            >
              {PREFECTURES.filter((item) => completed.has(item.id)).map(
                (item) => (
                  <use
                    key={item.id}
                    href={`${PREFECTURE_SHAPES_SRC}#p-${item.id}`}
                  />
                )
              )}
            </svg>
          )}
          {PREFECTURES.map((item) => (
            <MapHotspot
              key={item.id}
              name={item.name}
              mapX={item.mapX}
              mapY={item.mapY}
              selected={item.id === selectedId}
              href={item.href}
              areaFilled={completed.has(item.id)}
              label={shortPrefectureName(item.name)}
              labelOnly
              external={item.external}
              onSelect={() => setSelectedId(item.id)}
            />
          ))}
        </div>
        {completed.size > 0 && (
          <p className="flex items-center gap-2 px-1 pt-2 text-xs text-mirai-text-secondary">
            <span
              aria-hidden="true"
              className="inline-block h-3 w-3 rounded-sm bg-primary-accent opacity-60"
            />
            色の付いた都道府県は、全市町村の掲載を達成しています。
          </p>
        )}
        <p className="px-1 pt-1 text-right text-[10px] text-slate-700/80">
          地図：
          <a
            href="https://geoshape.ex.nii.ac.jp/city/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            『歴史的行政区域データセットβ版』（CODH作成）
          </a>
          を加工（CC BY 4.0）
        </p>
      </div>

      {selected && <SelectedPrefectureCard prefecture={selected} />}

      <section>
        <h2 className="mb-3 text-lg font-bold">都道府県を選ぶ</h2>
        {PREFECTURE_REGIONS.map((region) => (
          <PrefectureGroup
            key={region}
            title={region}
            href={REGION_LINKS[region]}
            items={PREFECTURES.filter((item) => item.region === region)}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        ))}
      </section>
    </div>
  );
}

function PrefectureGroup({
  title,
  href,
  items,
  selectedId,
  onSelect,
}: {
  title: string;
  href?: string;
  items: readonly Prefecture[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="mb-4">
      <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary underline underline-offset-2 hover:opacity-80"
          >
            {title}
            <ExternalLink className="size-3.5" aria-hidden="true" />
            <span className="sr-only">（新しいタブで開きます）</span>
          </a>
        ) : (
          title
        )}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <MapChoiceChip
            key={item.id}
            name={item.name}
            selected={selectedId === item.id}
            href={item.href}
            external={item.external}
            onSelect={() => onSelect(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

function SelectedPrefectureCard({ prefecture }: { prefecture: Prefecture }) {
  const live = prefecture.status === "live";
  return (
    <section className="rounded-2xl border bg-white p-5">
      <p className="text-sm text-muted-foreground">選択中</p>
      <h2 className="mt-1 text-2xl font-bold">{prefecture.name}</h2>
      {live ? (
        <>
          <p className="mt-2 text-sm">
            {prefecture.external
              ? `${prefecture.name}のみらい議会を開きます。`
              : `${prefecture.name}の市町村地図を開きます。`}
          </p>
          <Button asChild className="mt-4">
            {prefecture.external && prefecture.href ? (
              <a
                href={prefecture.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {prefecture.name}のみらい議会を見る
              </a>
            ) : (
              <Link href={(prefecture.href ?? routes.gunmaMap()) as Route}>
                {prefecture.name}の市町村を見る
              </Link>
            )}
          </Button>
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          {prefecture.name}
          のみらい議会は準備中です。公開済みの都道府県は、地図または一覧から選べます。
        </p>
      )}
    </section>
  );
}
