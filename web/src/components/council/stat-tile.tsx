/** 集計のまとめに並べる、ラベルと数字のタイル */
export function CouncilStatTile({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-mirai-border bg-mirai-surface-grouped p-3">
      <p className="text-xs text-mirai-text-secondary">{label}</p>
      <p className="mt-1 text-xl font-bold text-mirai-text">{value}</p>
    </div>
  );
}
