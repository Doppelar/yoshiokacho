import { ArrowUpRight, Banknote } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

interface BudgetPageLinkProps {
  href: Route;
  className?: string;
}

/** 各市町村のトップから「予算まるわかり」ページへの入口 */
export function BudgetPageLink({ href, className = "" }: BudgetPageLinkProps) {
  return (
    <Link
      href={href}
      className={`flex items-center justify-between gap-3 rounded-xl border border-primary-accent bg-mirai-brand-mint px-4 py-3 text-mirai-brand-teal-deep transition-colors hover:bg-mirai-gradient-end ${className}`}
    >
      <span className="inline-flex items-center gap-2 text-sm font-bold">
        <Banknote className="size-4 shrink-0" aria-hidden="true" />
        人口・予算まるわかりページを見る
      </span>
      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
    </Link>
  );
}
