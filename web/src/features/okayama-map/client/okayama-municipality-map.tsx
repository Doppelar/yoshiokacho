"use client";

import Image from "next/image";
import { useState } from "react";
import {
  LocalEditionAreaLegend,
  LocalEditionAreas,
} from "@/features/region-map/client/local-edition-areas";
import {
  MapChoiceChip,
  MapHotspot,
} from "@/features/region-map/client/map-hotspot";
import { MuseEditionList } from "@/features/region-map/client/muse-edition-list";
import { ProvisionalLegend } from "@/features/region-map/client/provisional-mark";
import { hasLocalEditionArea } from "@/features/region-map/shared/utils/local-edition-areas";
import { toLocalEditionItem } from "@/features/region-map/shared/utils/muse-editions";
import {
  countProvisionalEditions,
  isProvisionalEdition,
} from "@/features/region-map/shared/utils/provisional-edition";
import { OKAYAMA_MUNICIPALITIES } from "../shared/municipalities";

export function OkayamaMunicipalityMap() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = OKAYAMA_MUNICIPALITIES.find(
    (item) => item.id === selectedId
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-mirai-border bg-muted p-2 sm:p-3">
        <div className="relative">
          <Image
            src="/img/okayama-municipality-map.svg"
            alt="岡山県の27市町村の地図"
            width={800}
            height={800}
            className="h-auto w-full"
            priority
          />
          <LocalEditionAreas
            imageSrc="/img/okayama-municipality-map.svg"
            municipalities={OKAYAMA_MUNICIPALITIES}
          />
          {OKAYAMA_MUNICIPALITIES.map((item) => (
            <MapHotspot
              key={item.id}
              name={item.name}
              mapX={item.mapX}
              mapY={item.mapY}
              selected={item.id === selectedId}
              href={item.href}
              areaFilled={hasLocalEditionArea(
                "/img/okayama-municipality-map.svg",
                item
              )}
              external={item.external}
              provisional={isProvisionalEdition("33", item.href)}
              onSelect={() => setSelectedId(item.id)}
            />
          ))}
        </div>
        <LocalEditionAreaLegend
          imageSrc="/img/okayama-municipality-map.svg"
          municipalities={OKAYAMA_MUNICIPALITIES}
        />
        <p className="mt-2 text-xs text-mirai-text-secondary">
          地図：
          <a
            href="https://geoshape.ex.nii.ac.jp/city/choropleth/33_city_dc.html"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            『歴史的行政区域データセットβ版』（CODH作成）
          </a>
          を加工（CC BY 4.0）
        </p>
      </div>

      <p className="text-sm text-mirai-text-secondary">
        {selected && !selected.href
          ? `${selected.name}のみらい議会は準備中です。27市町村の公開ページを開けます。`
          : "地図または一覧から市町村を選んでください。各市町村の公開ページを別タブで開きます。"}
      </p>
      {countProvisionalEditions("33", OKAYAMA_MUNICIPALITIES) > 0 && (
        <ProvisionalLegend />
      )}

      <section aria-labelledby="okayama-municipality-list">
        <h2 id="okayama-municipality-list" className="mb-3 text-lg font-bold">
          みらい議会地方版
        </h2>
        {(["市", "町", "村"] as const).map((type) => (
          <section key={type} className="mb-4">
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
              {type}
            </h3>
            <div className="flex flex-wrap gap-2">
              {OKAYAMA_MUNICIPALITIES.map(toLocalEditionItem)
                .filter((item) => item.type === type)
                .map((item) => (
                  <MapChoiceChip
                    key={item.id}
                    name={item.name}
                    selected={selectedId === item.id}
                    href={item.href}
                    external={item.external}
                    provisional={isProvisionalEdition("33", item.href)}
                    onSelect={() => setSelectedId(item.id)}
                  />
                ))}
            </div>
          </section>
        ))}
      </section>
      <MuseEditionList
        prefectureCode="33"
        municipalities={OKAYAMA_MUNICIPALITIES}
      />
    </div>
  );
}
