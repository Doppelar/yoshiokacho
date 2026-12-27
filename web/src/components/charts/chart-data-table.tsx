interface ChartDataTableProps {
  columns: readonly string[];
  rows: readonly { label: string; cells: readonly string[] }[];
}

/** グラフと同じ数値を表で確認できるよう、折りたたみの表を添える */
export function ChartDataTable({ columns, rows }: ChartDataTableProps) {
  return (
    <details className="rounded-xl border px-3 py-2">
      <summary className="cursor-pointer text-xs font-bold text-mirai-text-note">
        数値を表で見る
      </summary>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b text-mirai-text-note">
              <th className="py-1 pr-2 text-left font-medium">年度</th>
              {columns.map((column) => (
                <th key={column} className="py-1 pl-2 text-right font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b last:border-b-0">
                <th className="py-1 pr-2 text-left font-bold text-black">
                  {row.label}
                </th>
                {row.cells.map((cell, index) => (
                  <td
                    key={columns[index]}
                    className="py-1 pl-2 text-right text-black tabular-nums"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
