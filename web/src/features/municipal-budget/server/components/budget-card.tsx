import type { ReactNode } from "react";

interface BudgetCardProps {
  id?: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
}

/** 白いカードに見出し・説明・中身をまとめる */
export function BudgetCard({
  id,
  title,
  description,
  children,
}: BudgetCardProps) {
  return (
    <section
      id={id}
      className="scroll-mt-24 space-y-5 rounded-3xl bg-white p-5 md:p-8"
    >
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-budget-ink">{title}</h2>
        {description && (
          <div className="text-xs leading-relaxed text-mirai-text-note">
            {description}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}

interface BudgetDetailsProps {
  summary: string;
  children: ReactNode;
}

/** くわしい表などを折りたたんでおく */
export function BudgetDetails({ summary, children }: BudgetDetailsProps) {
  return (
    <details className="group rounded-2xl border border-border">
      <summary className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 text-sm font-bold text-budget-ink">
        {summary}
        <span
          aria-hidden="true"
          className="shrink-0 text-xs text-mirai-text-note group-open:hidden"
        >
          ひらく
        </span>
        <span
          aria-hidden="true"
          className="hidden shrink-0 text-xs text-mirai-text-note group-open:inline"
        >
          とじる
        </span>
      </summary>
      <div className="space-y-5 border-t border-border px-4 py-4">
        {children}
      </div>
    </details>
  );
}
