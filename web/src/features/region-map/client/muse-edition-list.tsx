"use client";

import { MUSE_LABEL } from "../shared/components/muse-mark";
import {
  type EditionLinkFields,
  listDuplicateMuseEditions,
} from "../shared/utils/muse-editions";
import { isProvisionalEdition } from "../shared/utils/provisional-edition";
import { MapChoiceChip } from "./map-hotspot";

/** 「みらい議会地方版」の一覧の下に出す、地方版と重複する MUSE 版の一覧 */
export function MuseEditionList({
  prefectureCode,
  municipalities,
}: {
  prefectureCode: string;
  municipalities: readonly EditionLinkFields[];
}) {
  const links = listDuplicateMuseEditions(municipalities);
  if (links.length === 0) return null;
  const headingId = `muse-edition-list-${prefectureCode}`;
  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="mb-1 text-lg font-bold">
        MUSE版
      </h2>
      <p className="mb-3 text-sm text-mirai-text-secondary">
        {MUSE_LABEL}
        されたページです。上の一覧で地方版を案内している市町村のMUSE版を載せています。
      </p>
      <div className="flex flex-wrap gap-2">
        {links.map((link) => (
          <MapChoiceChip
            key={link.id}
            name={link.name}
            selected={false}
            href={link.href}
            external
            provisional={isProvisionalEdition(prefectureCode, link.href)}
            onSelect={() => {}}
          />
        ))}
      </div>
    </section>
  );
}
