"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import {
  ActiveReuseLegend,
  hasUnpublishedActiveReuse,
} from "../shared/components/active-reuse-legend";
import { SecondaryUseLegend } from "../shared/components/secondary-use-mark";
import { UnderConstructionLegend } from "../shared/components/under-construction-mark";
import type { RegionMapConfig } from "../shared/types";
import { hasLocalEditionArea } from "../shared/utils/local-edition-areas";
import { toLocalEditionItem } from "../shared/utils/muse-editions";
import {
  countProvisionalEditions,
  isProvisionalEdition,
} from "../shared/utils/provisional-edition";
import {
  getOfficialSiteSuspension,
  getPublicationRestriction,
  isActiveReuseAllowed,
} from "../shared/utils/publication-restrictions";
import {
  LocalEditionAreaLegend,
  LocalEditionAreas,
} from "./local-edition-areas";
import { CodhMapAttribution } from "./map-attribution";
import { MapChoiceChip, MapHotspot } from "./map-hotspot";
import { MuseEditionList } from "./muse-edition-list";
import { ProvisionalLegend } from "./provisional-mark";

export function RegionMunicipalityMap({
  prefectureName,
  prefectureCode,
  imageSrc,
  municipalities,
}: RegionMapConfig) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const prefectureId = PREFECTURES.find(
    (item) => item.name === prefectureName
  )?.id;
  const selected = municipalities.find((item) => item.id === selectedId);
  const selectedRestriction =
    selected && getPublicationRestriction(prefectureId, selected.name);
  const selectedSuspension =
    selected && getOfficialSiteSuspension(prefectureId, selected.name);
  const listId = "municipality-list-" + prefectureCode;
  const hasProvisional =
    countProvisionalEditions(prefectureCode, municipalities) > 0;
  const hasUnderConstruction = municipalities.some(
    (item) => item.underConstruction
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-mirai-border bg-muted p-2 sm:p-3">
        <div className="relative">
          <Image
            src={imageSrc}
            alt={prefectureName + "の" + municipalities.length + "市町村の地図"}
            width={800}
            height={800}
            className="h-auto w-full"
            priority
          />
          <LocalEditionAreas
            imageSrc={imageSrc}
            municipalities={municipalities}
          />
          {municipalities.map((item) => (
            <MapHotspot
              key={item.id}
              name={item.name}
              mapX={item.mapX}
              mapY={item.mapY}
              selected={item.id === selectedId}
              href={item.href}
              areaFilled={hasLocalEditionArea(imageSrc, item)}
              external={item.external}
              provisional={isProvisionalEdition(prefectureCode, item.href)}
              underConstruction={item.underConstruction}
              restriction={getPublicationRestriction(prefectureId, item.name)}
              onSelect={() => setSelectedId(item.id)}
              showLabel={false}
            />
          ))}
        </div>
        <LocalEditionAreaLegend
          imageSrc={imageSrc}
          municipalities={municipalities}
        />
        <CodhMapAttribution prefectureCode={prefectureCode} />
      </div>
      <p className="text-sm text-mirai-text-secondary" aria-live="polite">
        {selected && !selected.href
          ? selectedRestriction
            ? selected.name + selectedRestriction.description
            : selectedSuspension
              ? `${selected.name}の公式サイトが${selectedSuspension}のため、議会の資料を確かめられず、みらい議会の作成・更新が難しい状態です。`
              : selected.name +
                "のみらい議会は準備中です。公開済みの市町村は、地図または一覧から開けます。"
          : "地図または一覧から市町村を選んでください。公開済みの市町村は、各リンクから開けます。"}
      </p>
      {hasProvisional && <ProvisionalLegend />}
      {hasUnderConstruction && <UnderConstructionLegend />}
      {municipalities.some((item) =>
        getPublicationRestriction(prefectureId, item.name)
      ) && <SecondaryUseLegend />}
      <section aria-labelledby={listId}>
        <h2 id={listId} className="mb-3 text-lg font-bold">
          みらい議会地方版
        </h2>
        {(["市", "町", "村"] as const).map((type) => {
          const items = municipalities
            .map(toLocalEditionItem)
            .filter((item) => item.type === type);
          if (items.length === 0) return null;
          return (
            <section key={type} className="mb-4">
              <h3 className="mb-2 text-sm font-semibold text-muted-foreground">
                {type}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <Fragment key={item.id}>
                    <MapChoiceChip
                      name={item.name}
                      selected={selectedId === item.id}
                      href={item.href}
                      external={item.external}
                      provisional={isProvisionalEdition(
                        prefectureCode,
                        item.href
                      )}
                      activeReuse={isActiveReuseAllowed(
                        prefectureId,
                        item.name
                      )}
                      officialSiteSuspended={Boolean(
                        getOfficialSiteSuspension(prefectureId, item.name)
                      )}
                      underConstruction={item.underConstruction}
                      restriction={getPublicationRestriction(
                        prefectureId,
                        item.name
                      )}
                      onSelect={() => setSelectedId(item.id)}
                    />
                    {item.additionalSites?.map((site) => (
                      <MapChoiceChip
                        key={site.href}
                        name={`${item.name}（${site.label}）`}
                        selected={false}
                        href={site.href}
                        external
                        provisional={isProvisionalEdition(
                          prefectureCode,
                          site.href
                        )}
                        onSelect={() => setSelectedId(item.id)}
                      />
                    ))}
                  </Fragment>
                ))}
              </div>
            </section>
          );
        })}
      </section>
      {municipalities.map((item) => {
        const suspension = getOfficialSiteSuspension(prefectureId, item.name);
        return (
          suspension && (
            <p key={item.id} className="text-sm text-mirai-text-secondary">
              {`${item.name}は、公式サイトが${suspension}のため、議会の資料を確かめられず、みらい議会の${item.href ? "更新" : "作成・更新"}が難しい状態です。`}
            </p>
          )
        );
      })}
      {hasUnpublishedActiveReuse(prefectureId, municipalities) && (
        <ActiveReuseLegend />
      )}
      <MuseEditionList
        prefectureCode={prefectureCode}
        municipalities={municipalities}
      />
    </div>
  );
}
