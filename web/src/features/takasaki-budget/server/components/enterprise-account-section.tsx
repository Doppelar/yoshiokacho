import type { EnterpriseAccountRow } from "../../shared/types";
import { formatYenInOku } from "../../shared/utils/format-yen";

interface EnterpriseAccountSectionProps {
  title: string;
  rows: EnterpriseAccountRow[];
}

/** 公営企業(上水道・下水道事業)の令和8年度上半期執行状況と財産の状況 */
export function EnterpriseAccountSection({
  title,
  rows,
}: EnterpriseAccountSectionProps) {
  return (
    <div className="space-y-5">
      <h3 className="text-sm font-bold text-black">{title}</h3>
      {rows.map((row) => (
        <div key={row.label} className="space-y-3 rounded-xl border p-4">
          <p className="text-sm font-bold text-black">{row.label}</p>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="font-bold text-mirai-text-note">収入</p>
              <p className="text-black">
                予算額 {formatYenInOku(row.budgetRevenueYen)}
              </p>
              <p className="text-black">
                収入済額 {formatYenInOku(row.revenueYen)}（{row.revenueRate}%）
              </p>
            </div>
            <div>
              <p className="font-bold text-mirai-text-note">支出</p>
              <p className="text-black">
                予算額 {formatYenInOku(row.budgetExpenseYen)}
              </p>
              <p className="text-black">
                支出済額 {formatYenInOku(row.expenseYen)}（{row.expenseRate}%）
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-1 border-t pt-3 text-xs text-mirai-text-note">
            <p>固定資産 {formatYenInOku(row.finance.fixedAssetsYen)}</p>
            <p>固定負債 {formatYenInOku(row.finance.fixedLiabilitiesYen)}</p>
            <p>流動資産 {formatYenInOku(row.finance.currentAssetsYen)}</p>
            <p>流動負債 {formatYenInOku(row.finance.currentLiabilitiesYen)}</p>
            <p>資本金 {formatYenInOku(row.finance.capitalYen)}</p>
            <p>繰延収益 {formatYenInOku(row.finance.deferredRevenueYen)}</p>
            <p>剰余金 {formatYenInOku(row.finance.surplusYen)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
