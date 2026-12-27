import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

interface BudgetHeroProps {
  backHref: Route;
  backLabel: string;
  siteLabel: string;
  title: string;
  subtitle: string;
  lead: ReactNode;
}

/** 予算ページの最上部。小さな棒の飾りと、大きな見出し・要約 */
export function BudgetHero({
  backHref,
  backLabel,
  siteLabel,
  title,
  subtitle,
  lead,
}: BudgetHeroProps) {
  return (
    <div className="space-y-4">
      <Link
        href={backHref}
        className="text-sm font-bold text-budget-ink underline underline-offset-2 hover:opacity-80"
      >
        ← {backLabel}
      </Link>
      <div className="overflow-hidden rounded-3xl bg-white">
        <div className="h-2 bg-budget-ink" />
        <div className="flex items-end gap-6 p-6 md:p-10">
          <div aria-hidden="true" className="hidden items-end gap-2 sm:flex">
            <span className="block h-14 w-5 rounded-md bg-budget-general" />
            <span className="block h-20 w-5 rounded-md bg-budget-grant" />
            <span className="block h-10 w-5 rounded-md bg-budget-bond" />
            <span className="block h-24 w-5 rounded-md bg-budget-ink" />
          </div>
          <div className="space-y-2">
            <p className="inline-block rounded-full bg-budget-surface px-3 py-1 text-xs font-bold text-budget-ink">
              {siteLabel}
            </p>
            <h1 className="text-[26px] font-bold leading-tight text-budget-ink sm:text-3xl md:text-4xl">
              {title}
            </h1>
            <p className="text-lg font-bold text-mirai-text-secondary">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
      <div className="text-[15px] leading-7 text-black">{lead}</div>
    </div>
  );
}
