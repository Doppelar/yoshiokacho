"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  LocalEditionAreaLegend,
  LocalEditionAreas,
} from "@/features/region-map/client/local-edition-areas";
import { CodhMapAttribution } from "@/features/region-map/client/map-attribution";
import {
  MapChoiceChip,
  MapHotspot,
} from "@/features/region-map/client/map-hotspot";
import { MuseEditionList } from "@/features/region-map/client/muse-edition-list";
import {
  ActiveReuseLegend,
  hasUnpublishedActiveReuse,
} from "@/features/region-map/shared/components/active-reuse-legend";
import { formatLiveMunicipalityNames } from "@/features/region-map/shared/utils/live-municipality-names";
import { hasLocalEditionArea } from "@/features/region-map/shared/utils/local-edition-areas";
import { toLocalEditionItem } from "@/features/region-map/shared/utils/muse-editions";
import { isActiveReuseAllowed } from "@/features/region-map/shared/utils/publication-restrictions";
import {
  SAITAMA_MUNICIPALITIES,
  type SaitamaMunicipality,
} from "../shared/municipalities";

export function SaitamaMunicipalityMap() {
  const [selectedId, setSelectedId] = useState("tokorozawa");
  const selected =
    SAITAMA_MUNICIPALITIES.find((item) => item.id === selectedId) ??
    SAITAMA_MUNICIPALITIES.find((item) => item.id === "tokorozawa");

  const cities = SAITAMA_MUNICIPALITIES.map(toLocalEditionItem).filter(
    (item) => item.type === "市"
  );
  const towns = SAITAMA_MUNICIPALITIES.map(toLocalEditionItem).filter(
    (item) => item.type === "町"
  );
  const villages = SAITAMA_MUNICIPALITIES.map(toLocalEditionItem).filter(
    (item) => item.type === "村"
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-mirai-border bg-muted p-2 sm:p-3">
        <div className="relative">
          <Image
            src="/img/saitama-municipality-map.svg"
            alt="埼玉県の市町村地図"
            width={800}
            height={463}
            className="h-auto w-full"
            priority
          />
          <LocalEditionAreas
            imageSrc="/img/saitama-municipality-map.svg"
            municipalities={SAITAMA_MUNICIPALITIES}
          />
          {SAITAMA_MUNICIPALITIES.map((item) => (
            <MapHotspot
              key={item.id}
              name={item.name}
              mapX={item.mapX}
              mapY={item.mapY}
              selected={item.id === selectedId}
              href={item.href}
              areaFilled={hasLocalEditionArea(
                "/img/saitama-municipality-map.svg",
                item
              )}
              external={item.external}
              onSelect={() => setSelectedId(item.id)}
              showLabel={false}
            />
          ))}
        </div>
        <LocalEditionAreaLegend
          imageSrc="/img/saitama-municipality-map.svg"
          municipalities={SAITAMA_MUNICIPALITIES}
        />
        <CodhMapAttribution prefectureCode="11" />
      </div>

      {selected && <SelectedMunicipalityCard municipality={selected} />}

      <section>
        <h2 className="mb-3 text-lg font-bold">みらい議会地方版</h2>
        <MunicipalityGroup
          title="市"
          items={cities}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        <MunicipalityGroup
          title="町"
          items={towns}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        <MunicipalityGroup
          title="村"
          items={villages}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </section>
      {hasUnpublishedActiveReuse("saitama", SAITAMA_MUNICIPALITIES) && (
        <ActiveReuseLegend />
      )}
      <MuseEditionList
        prefectureCode="11"
        municipalities={SAITAMA_MUNICIPALITIES}
      />
    </div>
  );
}

function MunicipalityGroup({
  title,
  items,
  selectedId,
  onSelect,
}: {
  title: string;
  items: readonly SaitamaMunicipality[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="mb-4">
      <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Fragment key={item.id}>
            <MapChoiceChip
              name={item.name}
              selected={selectedId === item.id}
              href={item.href}
              external={item.external}
              activeReuse={isActiveReuseAllowed("saitama", item.name)}
              onSelect={() => onSelect(item.id)}
            />
            {item.additionalSites?.map((site) => (
              <MapChoiceChip
                key={site.href}
                name={`${item.name}（${site.label}）`}
                selected={false}
                href={site.href}
                external
                onSelect={() => onSelect(item.id)}
              />
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function SelectedMunicipalityCard({
  municipality,
}: {
  municipality: SaitamaMunicipality;
}) {
  const live = municipality.status === "live" && municipality.href;
  return (
    <section className="rounded-2xl border bg-white p-5">
      <p className="text-sm text-muted-foreground">選択中</p>
      <h2 className="mt-1 text-2xl font-bold">
        みらい議会＠{municipality.name}
      </h2>
      {live ? (
        <>
          <p className="mt-2 text-sm">
            {municipality.name}の議会ページを開きます。
          </p>
          <Button asChild className="mt-4">
            <a
              href={municipality.href}
              target={municipality.external ? "_blank" : undefined}
              rel={municipality.external ? "noopener noreferrer" : undefined}
            >
              みらい議会＠{municipality.name}を見る
            </a>
          </Button>
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          {municipality.name}
          のみらい議会は準備中です。現在は
          {formatLiveMunicipalityNames(SAITAMA_MUNICIPALITIES)}
          を公開しています。
        </p>
      )}
    </section>
  );
}
