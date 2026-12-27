import type { SpecialAccountRow } from "../../shared/types";
import { formatYenInOku } from "../../shared/utils/format-yen";

interface SpecialAccountTableProps {
  title: string;
  rows: SpecialAccountRow[];
  /** budgetYen を持つ行があれば「予算額」列も出す(令和8年度上半期データ用) */
  showBudget?: boolean;
}

export function SpecialAccountTable({
  title,
  rows,
  showBudget = false,
}: SpecialAccountTableProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-black">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-xs">
          <thead>
            <tr className="border-b text-left text-mirai-text-note">
              <th className="py-2 pr-2 font-bold">区分</th>
              {showBudget && <th className="py-2 pr-2 font-bold">予算額</th>}
              <th className="py-2 pr-2 font-bold">
                {showBudget ? "収入済額" : "歳入"}
              </th>
              <th className="py-2 font-bold">
                {showBudget ? "支出済額" : "歳出"}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b last:border-b-0">
                <td className="py-2 pr-2 font-bold text-black">{row.label}</td>
                {showBudget && (
                  <td className="py-2 pr-2 text-mirai-text-note">
                    {row.budgetYen !== undefined
                      ? formatYenInOku(row.budgetYen)
                      : "—"}
                  </td>
                )}
                <td className="py-2 pr-2 text-mirai-text-note">
                  {formatYenInOku(row.revenueYen)}
                </td>
                <td className="py-2 text-mirai-text-note">
                  {formatYenInOku(row.expenseYen)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
