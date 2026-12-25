"use client";

import Image from "next/image";
import { useState } from "react";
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
import { UnderConstructionLegend } from "@/features/region-map/shared/components/under-construction-mark";
import { hasLocalEditionArea } from "@/features/region-map/shared/utils/local-edition-areas";
import { toLocalEditionItem } from "@/features/region-map/shared/utils/muse-editions";
import {
  OKINAWA_MUNICIPALITIES,
  type OkinawaMunicipality,
} from "../shared/municipalities";

export function OkinawaMunicipalityMap() {
  const [selectedId, setSelectedId] = useState("ishigaki");
  const selected =
    OKINAWA_MUNICIPALITIES.find((item) => item.id === selectedId) ??
    OKINAWA_MUNICIPALITIES.find((item) => item.id === "ishigaki");

  const cities = OKINAWA_MUNICIPALITIES.map(toLocalEditionItem).filter(
    (item) => item.type === "市"
  );
  const towns = OKINAWA_MUNICIPALITIES.map(toLocalEditionItem).filter(
    (item) => item.type === "町"
  );
  const villages = OKINAWA_MUNICIPALITIES.map(toLocalEditionItem).filter(
    (item) => item.type === "村"
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-mirai-border bg-muted p-2 sm:p-3">
        <div className="relative">
          <Image
            src="/img/okinawa-municipality-map.svg"
            alt="沖縄県の市町村地図"
            width={648}
            height={798}
            className="h-auto w-full"
            priority
          />
          <LocalEditionAreas
            imageSrc="/img/okinawa-municipality-map.svg"
            municipalities={OKINAWA_MUNICIPALITIES}
          />
          {OKINAWA_MUNICIPALITIES.map((item) => (
            <MapHotspot
              key={item.id}
              name={item.name}
              mapX={item.mapX}
              mapY={item.mapY}
              selected={item.id === selectedId}
              href={item.href}
              areaFilled={hasLocalEditionArea(
                "/img/okinawa-municipality-map.svg",
                item
              )}
              external={item.external}
              underConstruction={item.underConstruction}
              onSelect={() => setSelectedId(item.id)}
              showLabel={false}
            />
          ))}
        </div>
        <LocalEditionAreaLegend
          imageSrc="/img/okinawa-municipality-map.svg"
          municipalities={OKINAWA_MUNICIPALITIES}
        />
        <CodhMapAttribution prefectureCode="47" />
      </div>

      {selected && <SelectedMunicipalityCard municipality={selected} />}

      {OKINAWA_MUNICIPALITIES.some((item) => item.underConstruction) && (
        <UnderConstructionLegend />
      )}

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
      <MuseEditionList
        prefectureCode="47"
        municipalities={OKINAWA_MUNICIPALITIES}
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
  items: readonly OkinawaMunicipality[];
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
          <MapChoiceChip
            key={item.id}
            name={item.name}
            selected={selectedId === item.id}
            href={item.href}
            external={item.external}
            underConstruction={item.underConstruction}
            onSelect={() => onSelect(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

function SelectedMunicipalityCard({
  municipality,
}: {
  municipality: OkinawaMunicipality;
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
            {municipality.underConstruction
              ? `${municipality.name}のページは工事中で、今は開けない場合があります。`
              : `${municipality.name}の議会ページを開きます。`}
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
          のみらい議会は準備中です。現在は石垣市を公開しています。
        </p>
      )}
    </section>
  );
}
