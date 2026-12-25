"use client";

import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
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
  PROVISIONAL_LABEL,
  ProvisionalLegend,
} from "@/features/region-map/client/provisional-mark";
import { MuseMark } from "@/features/region-map/shared/components/muse-mark";
import { isMuseUrl } from "@/features/region-map/shared/utils/is-muse-url";
import { hasLocalEditionArea } from "@/features/region-map/shared/utils/local-edition-areas";
import { toLocalEditionItem } from "@/features/region-map/shared/utils/muse-editions";
import {
  countProvisionalEditions,
  isProvisionalEdition,
} from "@/features/region-map/shared/utils/provisional-edition";
import { routes } from "@/lib/routes";
import {
  GUNMA_MUNICIPALITIES,
  type Municipality,
} from "../shared/municipalities";

export function GunmaMunicipalityMap() {
  const [selectedId, setSelectedId] = useState<string>("yoshioka");
  const selected =
    GUNMA_MUNICIPALITIES.find((item) => item.id === selectedId) ??
    GUNMA_MUNICIPALITIES.find((item) => item.id === "yoshioka");

  const cities = GUNMA_MUNICIPALITIES.map(toLocalEditionItem).filter(
    (item) => item.type === "市"
  );
  const towns = GUNMA_MUNICIPALITIES.map(toLocalEditionItem).filter(
    (item) => item.type !== "市"
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-mirai-border bg-muted p-2 sm:p-3">
        <div className="relative">
          <Image
            src="/img/gunma-municipality-map.svg"
            alt="群馬県の市町村地図"
            width={764}
            height={800}
            className="h-auto w-full"
            priority
          />
          <LocalEditionAreas
            imageSrc="/img/gunma-municipality-map.svg"
            municipalities={GUNMA_MUNICIPALITIES}
          />
          {GUNMA_MUNICIPALITIES.map((item) => (
            <MapHotspot
              key={item.id}
              name={item.name}
              mapX={item.mapX}
              mapY={item.mapY}
              selected={item.id === selectedId}
              href={item.href}
              areaFilled={hasLocalEditionArea(
                "/img/gunma-municipality-map.svg",
                item
              )}
              external={item.external}
              provisional={isProvisionalEdition("10", item.href)}
              onSelect={() => setSelectedId(item.id)}
              showLabel={false}
            />
          ))}
        </div>
        <LocalEditionAreaLegend
          imageSrc="/img/gunma-municipality-map.svg"
          municipalities={GUNMA_MUNICIPALITIES}
        />
        <CodhMapAttribution prefectureCode="10" />
      </div>

      {countProvisionalEditions("10", GUNMA_MUNICIPALITIES) > 0 && (
        <ProvisionalLegend />
      )}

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
          title="町村"
          items={towns}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </section>
      <MuseEditionList
        prefectureCode="10"
        municipalities={GUNMA_MUNICIPALITIES}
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
  items: readonly Municipality[];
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
              provisional={isProvisionalEdition("10", item.href)}
              onSelect={() => onSelect(item.id)}
            />
            {item.museHref && (
              <MapChoiceChip
                name={`${item.name}（MUSE版）`}
                selected={false}
                href={item.museHref}
                external
                onSelect={() => onSelect(item.id)}
              />
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function SelectedMunicipalityCard({
  municipality,
}: {
  municipality: Municipality;
}) {
  const live = municipality.status === "live";
  const provisional = isProvisionalEdition("10", municipality.href);
  return (
    <section className="rounded-2xl border bg-white p-5">
      <p className="text-sm text-muted-foreground">選択中</p>
      <h2 className="mt-1 text-2xl font-bold">
        みらい議会＠{municipality.name}
      </h2>
      {live ? (
        <>
          <p className="mt-2 text-sm">
            {municipality.external
              ? `${municipality.name}のページを開きます。`
              : `${municipality.name}の議会ページを開きます。`}
            {provisional &&
              `リンク先は${PROVISIONAL_LABEL}です。有志の方が作成した暫定版を紹介しており、掲載内容は保証できません。`}
          </p>
          <Button asChild className="mt-4">
            {municipality.external && municipality.href ? (
              <a
                href={municipality.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                みらい議会＠{municipality.name}を見る
              </a>
            ) : (
              <Link href={(municipality.href ?? routes.home()) as Route}>
                みらい議会＠{municipality.name}を見る
              </Link>
            )}
          </Button>
          {municipality.museHref && (
            <p className="mt-3 text-sm">
              <a
                href={municipality.museHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-2 hover:opacity-80"
              >
                みらい議会＠{municipality.name}（MUSE版）を見る
                {isMuseUrl(municipality.museHref) && <MuseMark />}
              </a>
            </p>
          )}
        </>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          {municipality.name}
          のみらい議会は準備中です。公開済みの市町村は、地図または一覧から開けます。
        </p>
      )}
    </section>
  );
}
