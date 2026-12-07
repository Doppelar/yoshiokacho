import type { Metadata } from "next";
import { CoverageHistoryBoard } from "@/features/japan-map/server/components/coverage-history-board";

export const metadata: Metadata = {
  title: "掲載自治体数の推移 | みらい議会",
  description:
    "みらい議会を公開している市区町村の数が、どのように増えてきたかをMUSE版と専用サイトに分けて記録しています。",
};

export default function Page() {
  return <CoverageHistoryBoard />;
}
