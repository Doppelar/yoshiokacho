interface StatTileProps {
  label: string;
  value: string;
  note?: string;
}

/** 見出し・大きな数値・補足の3段で1つの値を示すタイル */
export function StatTile({ label, value, note }: StatTileProps) {
  return (
    <div className="rounded-xl border p-4">
      <p className="text-xs font-bold text-mirai-text-note">{label}</p>
      <p className="mt-1 text-lg font-bold text-black">{value}</p>
      {note && <p className="text-xs text-mirai-text-note">{note}</p>}
    </div>
  );
}
