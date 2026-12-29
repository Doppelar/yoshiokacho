import { cn } from "@/lib/utils";
import { isActiveReuseAllowed } from "../utils/publication-restrictions";

/** まだ公開していない市町村のうち、二次利用を積極的に認めている自治体があるか。 */
export function hasUnpublishedActiveReuse(
  prefectureId: string | undefined,
  municipalities: readonly { name: string; href?: string }[]
): boolean {
  return municipalities.some(
    (item) => !item.href && isActiveReuseAllowed(prefectureId, item.name)
  );
}

/** 青いボタンの意味を補足する。 */
export function ActiveReuseLegend({ className }: { className?: string }) {
  return (
    <p className={cn("text-sm text-mirai-text-secondary", className)}>
      <span
        aria-hidden="true"
        className="mr-1 inline-block h-3 w-5 rounded-full border border-map-active-reuse-border bg-map-active-reuse-bg align-middle"
      />
      青いボタンの市町村は、利用規約で資料の二次利用を積極的に認めている自治体です（みらい議会は準備中）。
    </p>
  );
}
