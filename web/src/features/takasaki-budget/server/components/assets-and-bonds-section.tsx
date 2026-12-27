import {
  FISCAL_2025_MUNICIPAL_ASSETS,
  FISCAL_2025_MUNICIPAL_BONDS,
} from "../../shared/data/fiscal-2025-settlement";
import { formatYenInOku } from "../../shared/utils/format-yen";
import { StatTile } from "./stat-tile";

/** 市の保有財産・市債残高(長期借入金) */
export function AssetsAndBondsSection() {
  return (
    <section
      id="assets"
      className="space-y-4 scroll-mt-24 rounded-3xl bg-white p-5 md:p-8"
    >
      <h2 className="text-xl font-bold text-budget-ink">
        市の保有財産・市債残高
      </h2>
      <div className="grid grid-cols-2 gap-3">
        <StatTile
          label="土地"
          value={`${(FISCAL_2025_MUNICIPAL_ASSETS.landSqm / 10_000).toLocaleString("ja-JP")}万m²`}
        />
        <StatTile
          label="建物"
          value={`${(FISCAL_2025_MUNICIPAL_ASSETS.buildingSqm / 10_000).toLocaleString("ja-JP")}万m²`}
        />
        <StatTile
          label="基金"
          value={formatYenInOku(FISCAL_2025_MUNICIPAL_ASSETS.fundsYen)}
        />
        <StatTile
          label="有価証券ほか"
          value={formatYenInOku(FISCAL_2025_MUNICIPAL_ASSETS.securitiesEtcYen)}
        />
        <StatTile
          label="市債残高（一般会計）"
          value={formatYenInOku(FISCAL_2025_MUNICIPAL_BONDS.generalAccountYen)}
        />
        <StatTile
          label="市債残高（特別会計）"
          value={formatYenInOku(FISCAL_2025_MUNICIPAL_BONDS.specialAccountYen)}
        />
      </div>
      <p className="text-xs leading-relaxed text-mirai-text-note">
        土地・建物の面積は山林や公園、学校・公営住宅などを含む市保有分。市債は長期借入金。
      </p>
    </section>
  );
}
