import type { ReactNode } from "react";
import { Container } from "@/components/layouts/container";

/** 予算ページ全体の背景(うすい青灰色)と余白 */
export function BudgetPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-budget-surface">
      <Container className="space-y-6 pt-24 pb-16 md:pt-12">
        {children}
      </Container>
    </div>
  );
}
