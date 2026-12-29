"use client";

import type { Route } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { MUSE_LABEL, MuseMark } from "../shared/components/muse-mark";
import { SecondaryUseMark } from "../shared/components/secondary-use-mark";
import {
  UNDER_CONSTRUCTION_LABEL,
  UnderConstructionMark,
} from "../shared/components/under-construction-mark";
import { isMuseUrl } from "../shared/utils/is-muse-url";
import {
  OFFICIAL_SITE_SUSPENDED_LABEL,
  type PublicationRestriction,
} from "../shared/utils/publication-restrictions";
import { PROVISIONAL_LABEL, ProvisionalStatus } from "./provisional-mark";

type MapHotspotProps = {
  showLabel?: boolean;
  name: string;
  mapX: number;
  mapY: number;
  selected: boolean;
  href?: string;
  external?: boolean;
  /** 有志の方が作成した暫定版（運営者募集中） */
  provisional?: boolean;
  /** 作成者の方のサイトが今は表示できない状態 */
  underConstruction?: boolean;
  /** 議会の資料の二次利用を確認中で、みらい議会の掲載を控えている理由 */
  restriction?: PublicationRestriction;
  /** 市町村の形に色を付けているときは、黒い点を出さずに形で示す */
  areaFilled?: boolean;
  /** 地図に出す名前。省略時は name（全国地図では「群馬」のような短い表記を渡す） */
  label?: string;
  /** 公開済みは点を出さず、名前のラベルそのものを点の位置の目印にする（全国地図） */
  labelOnly?: boolean;
  onSelect: () => void;
};

export function MapHotspot({
  name,
  showLabel = true,
  mapX,
  mapY,
  selected,
  href,
  external,
  provisional = false,
  underConstruction = false,
  restriction,
  areaFilled = false,
  label: labelText = name,
  labelOnly = false,
  onSelect,
}: MapHotspotProps) {
  const live = Boolean(href);
  const editionLabel = provisional
    ? `${name}のみらい議会（${PROVISIONAL_LABEL}）`
    : `${name}のみらい議会`;
  const museLabel = isMuseUrl(href)
    ? `${editionLabel}（${MUSE_LABEL}）`
    : editionLabel;
  const ariaLabel = underConstruction
    ? `${museLabel}（${UNDER_CONSTRUCTION_LABEL}）`
    : museLabel;
  const style = { left: `${mapX}%`, top: `${mapY}%` };
  const wrapperClass = cn(
    "absolute -translate-x-1/2 -translate-y-1/2",
    // 選んだものは、近くの点やラベルに隠れないよう一番手前に出す
    selected ? "z-30" : live ? "z-20" : "z-10"
  );
  const dotClass = cn(
    // 全国地図は、スマートフォンでは点、それより広い画面ではラベルを目印にする
    labelOnly && live && "sm:opacity-0",
    "rounded-full border-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black",
    live
      ? labelOnly
        ? "h-3.5 w-3.5"
        : "h-5 w-5 sm:h-6 sm:w-6"
      : "h-3.5 w-3.5 sm:h-4 sm:w-4",
    live && areaFilled
      ? selected
        ? "border-[#f4c430] bg-transparent"
        : "border-transparent bg-transparent"
      : selected
        ? "border-[#f4c430] bg-black"
        : live
          ? "border-white bg-black"
          : restriction
            ? "border-white bg-map-needs-confirmation"
            : "border-white bg-[#8aa399]/80"
  );

  if (live && href) {
    const label = (
      <span
        className={cn(
          "absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black px-1.5 py-0.5 text-[10px] font-bold leading-none text-white shadow",
          labelOnly
            ? cn(
                "sm:top-1/2 sm:-translate-y-1/2 sm:mt-0 sm:text-xs",
                selected
                  ? "top-full mt-1 ring-2 ring-[#f4c430]"
                  : "hidden sm:inline-block"
              )
            : "top-full mt-1"
        )}
      >
        {labelText}
        {provisional && <ProvisionalStatus />}
        {underConstruction && <UnderConstructionMark />}
      </span>
    );

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={wrapperClass}
          style={style}
        >
          <span className={cn(dotClass, "block")} />
          {showLabel && label}
        </a>
      );
    }

    return (
      <Link
        href={href as Route}
        aria-label={ariaLabel}
        className={wrapperClass}
        style={style}
      >
        <span className={cn(dotClass, "block")} />
        {showLabel && label}
      </Link>
    );
  }

  return (
    <button
      type="button"
      aria-label={restriction ? `${name}（${restriction.label}）` : name}
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(wrapperClass, dotClass)}
      style={style}
    />
  );
}

type MapChoiceChipProps = {
  name: string;
  selected: boolean;
  href?: string;
  external?: boolean;
  /** 有志の方が作成した暫定版（運営者募集中） */
  provisional?: boolean;
  /** 作成者の方のサイトが今は表示できない状態 */
  underConstruction?: boolean;
  /** 議会の資料の二次利用を確認中で、みらい議会の掲載を控えている理由 */
  restriction?: PublicationRestriction;
  /** 二次利用を積極的に認めている自治体（まだ公開していなければ青く示す） */
  activeReuse?: boolean;
  /** 自治体の公式サイトが停止中（ボタンを赤くする） */
  officialSiteSuspended?: boolean;
  onSelect: () => void;
};

export function MapChoiceChip({
  name,
  selected,
  href,
  external,
  provisional = false,
  underConstruction = false,
  restriction,
  activeReuse = false,
  officialSiteSuspended = false,
  onSelect,
}: MapChoiceChipProps) {
  const live = Boolean(href);
  const content = (
    <>
      {name}
      {provisional && <ProvisionalStatus />}
      {isMuseUrl(href) && <MuseMark />}
      {underConstruction && <UnderConstructionMark />}
      {officialSiteSuspended && `（${OFFICIAL_SITE_SUSPENDED_LABEL}）`}
    </>
  );
  const className = cn(
    "rounded-full border px-3 py-1.5 text-sm font-medium",
    selected
      ? "border-black bg-black text-white"
      : officialSiteSuspended
        ? "border-stance-against bg-stance-against-bg text-stance-against"
        : live
          ? "border-black bg-white underline decoration-transparent hover:decoration-current"
          : restriction
            ? "border-map-needs-confirmation-border bg-map-needs-confirmation-bg text-muted-foreground"
            : activeReuse
              ? "border-map-active-reuse-border bg-map-active-reuse-bg text-mirai-text"
              : "border-input bg-white text-muted-foreground"
  );

  if (live && href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href as Route} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onSelect} className={className}>
      {name}
      {restriction ? (
        <SecondaryUseMark />
      ) : officialSiteSuspended ? (
        `（${OFFICIAL_SITE_SUSPENDED_LABEL}）`
      ) : (
        "（準備中）"
      )}
    </button>
  );
}
