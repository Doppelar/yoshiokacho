import { cn } from "@/lib/utils";

export const UNDER_CONSTRUCTION_LABEL = "工事中";

/** 作成者の方のサイトが今は表示できないことを示す。 */
export function UnderConstructionMark() {
  return (
    <>
      <span
        aria-hidden="true"
        className="ml-1 inline-flex rounded border border-input bg-muted px-1 py-0.5 align-middle text-[10px] font-bold leading-none text-muted-foreground"
      >
        {UNDER_CONSTRUCTION_LABEL}
      </span>
      <span className="sr-only">（{UNDER_CONSTRUCTION_LABEL}）</span>
    </>
  );
}

/** 工事中の表示について補足する。 */
export function UnderConstructionLegend({ className }: { className?: string }) {
  return (
    <p className={cn("text-sm text-mirai-text-secondary", className)}>
      <UnderConstructionMark />
      の表示は、作成者の方のサイトが今は表示できないことを示します。リンクは残しているため、復旧すればそのまま開けます。
    </p>
  );
}
