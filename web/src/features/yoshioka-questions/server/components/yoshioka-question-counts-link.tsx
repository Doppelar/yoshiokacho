import { ArrowUpRight, MessagesSquare } from "lucide-react";
import Link from "next/link";
import { routes } from "@/lib/routes";

/** 吉岡町のトップから「議員ごとの質問回数と内容」ページへの入口 */
export function YoshiokaQuestionCountsLink({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Link
      href={routes.yoshiokaQuestionCounts()}
      className={`flex items-center justify-between gap-3 rounded-xl border border-primary-accent bg-mirai-brand-mint px-4 py-3 text-mirai-brand-teal-deep transition-colors hover:bg-mirai-gradient-end ${className}`}
    >
      <span className="inline-flex items-center gap-2 text-sm font-bold">
        <MessagesSquare className="size-4 shrink-0" aria-hidden="true" />
        議員ごとの質問回数と内容を見る
      </span>
      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
    </Link>
  );
}
