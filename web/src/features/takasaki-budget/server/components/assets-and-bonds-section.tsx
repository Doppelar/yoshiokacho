import {
  FISCAL_2025_MUNICIPAL_ASSETS,
  FISCAL_2025_MUNICIPAL_BONDS,
} from "../../shared/data/fiscal-2025-settlement";
import { formatYenInOku } from "../../shared/utils/format-yen";

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border p-4">
      <p className="text-xs font-bold text-mirai-text-note">{label}</p>
      <p className="mt-1 text-lg font-bold text-black">{value}</p>
    </div>
  );
}

/** 市の保有財産・市債残高(長期借入金) */
export function AssetsAndBondsSection() {
  return (
    <section className="space-y-4 rounded-2xl border bg-white p-6">
      <h2 className="text-xl font-bold text-black">市の保有財産・市債残高</h2>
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
