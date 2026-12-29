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
import { SecondaryUseLegend } from "@/features/region-map/shared/components/secondary-use-mark";
import { hasLocalEditionArea } from "@/features/region-map/shared/utils/local-edition-areas";
import { toLocalEditionItem } from "@/features/region-map/shared/utils/muse-editions";
import {
  countProvisionalEditions,
  isProvisionalEdition,
} from "@/features/region-map/shared/utils/provisional-edition";
import { getPublicationRestriction } from "@/features/region-map/shared/utils/publication-restrictions";
import { NAGANO_MUNICIPALITIES } from "../shared/municipalities";

export function NaganoMunicipalityMap() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = NAGANO_MUNICIPALITIES.find((item) => item.id === selectedId);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-mirai-border bg-muted p-2 sm:p-3">
        <div className="relative">
          <Image
            src="/img/nagano-municipality-map.svg"
            alt="長野県の77市町村の地図"
            width={800}
            height={800}
            className="h-auto w-full"
            priority
          />
          <LocalEditionAreas
            imageSrc="/img/nagano-municipality-map.svg"
            municipalities={NAGANO_MUNICIPALITIES}
          />
          {NAGANO_MUNICIPALITIES.map((item) => (
            <MapHotspot
              key={item.id}
              name={item.name}
              mapX={item.mapX}
              mapY={item.mapY}
              selected={item.id === selectedId}
              href={item.href}
              areaFilled={hasLocalEditionArea(
                "/img/nagano-municipality-map.svg",
                item
              )}
              external={item.external}
              provisional={isProvisionalEdition("20", item.href)}
              restriction={getPublicationRestriction("nagano", item.name)}
              onSelect={() => setSelectedId(item.id)}
            />
          ))}
        </div>
        <LocalEditionAreaLegend
          imageSrc="/img/nagano-municipality-map.svg"
          municipalities={NAGANO_MUNICIPALITIES}
        />
        <p className="mt-2 text-xs text-mirai-text-secondary">
          地図：
          <a
            href="https://geoshape.ex.nii.ac.jp/city/choropleth/20_city_dc.html"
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
          ? getPublicationRestriction("nagano", selected.name)
            ? selected.name +
              getPublicationRestriction("nagano", selected.name)?.description
            : `${selected.name}のみらい議会は準備中です。公開済みの市町村は、地図または一覧から開けます。`
          : "地図または一覧から市町村を選んでください。公開済みの市町村は公開ページを別タブで開きます。"}
      </p>
      {countProvisionalEditions("20", NAGANO_MUNICIPALITIES) > 0 && (
        <ProvisionalLegend />
      )}
      {NAGANO_MUNICIPALITIES.some((item) =>
        getPublicationRestriction("nagano", item.name)
      ) && <SecondaryUseLegend />}

      <section aria-labelledby="nagano-municipality-list">
        <h2 id="nagano-municipality-list" className="mb-3 text-lg font-bold">
          みらい議会地方版
        </h2>
        {(["市", "町", "村"] as const).map((type) => (
          <section key={type} className="mb-4">
            <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
              {type}
            </h3>
            <div className="flex flex-wrap gap-2">
              {NAGANO_MUNICIPALITIES.map(toLocalEditionItem)
                .filter((item) => item.type === type)
                .map((item) => (
                  <MapChoiceChip
                    key={item.id}
                    name={item.name}
                    selected={selectedId === item.id}
                    href={item.href}
                    external={item.external}
                    provisional={isProvisionalEdition("20", item.href)}
                    restriction={getPublicationRestriction("nagano", item.name)}
                    onSelect={() => setSelectedId(item.id)}
                  />
                ))}
            </div>
          </section>
        ))}
      </section>
      <MuseEditionList
        prefectureCode="20"
        municipalities={NAGANO_MUNICIPALITIES}
      />
    </div>
  );
}
