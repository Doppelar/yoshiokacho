import type { ReactNode } from "react";

interface KpiTileProps {
  label: string;
  value: string;
  unit: string;
  note?: ReactNode;
}

/** 見出し・大きな数字(単位は小さく)・補足の3段で1つの値を示すカード */
export function KpiTile({ label, value, unit, note }: KpiTileProps) {
  return (
    <div className="rounded-2xl bg-white p-4 md:p-5">
      <p className="text-xs font-bold text-mirai-text-note">{label}</p>
      <p className="mt-1 text-budget-ink">
        <span className="text-2xl font-bold tabular-nums md:text-3xl">
          {value}
        </span>
        <span className="ml-0.5 text-sm font-bold">{unit}</span>
      </p>
      {note && (
        <p className="mt-1 text-xs leading-relaxed text-mirai-text-note">
          {note}
        </p>
      )}
    </div>
  );
}
