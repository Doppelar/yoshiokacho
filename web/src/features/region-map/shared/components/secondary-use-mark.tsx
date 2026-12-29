import { Copyright } from "lucide-react";
import { cn } from "@/lib/utils";
import { NEEDS_CONFIRMATION_LABEL } from "../utils/publication-restrictions";

/** 議会の資料の二次利用について、利用規約を確認中であることを示す。 */
export function SecondaryUseMark() {
  return (
    <>
      <Copyright
        aria-hidden="true"
        className="ml-1 inline size-3.5 align-[-2px] text-stance-against-light"
      />
      <span className="sr-only">（{NEEDS_CONFIRMATION_LABEL}）</span>
    </>
  );
}

/** 二次利用の確認中の表示について補足する。 */
export function SecondaryUseLegend({ className }: { className?: string }) {
  return (
    <p className={cn("text-sm text-mirai-text-secondary", className)}>
      <SecondaryUseMark />
      の付いた市町村は、議会の資料の二次利用について利用規約を確認しているため、確認が取れるまで掲載を控えています。
    </p>
  );
}
