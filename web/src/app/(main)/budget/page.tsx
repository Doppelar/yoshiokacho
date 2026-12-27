import type { Metadata } from "next";
import { YoshiokaBudgetPage } from "@/features/yoshioka-budget/server/components/yoshioka-budget-page";

export const metadata: Metadata = {
  title: "吉岡町の予算まるわかり | みらい議会＠吉岡町",
  description:
    "吉岡町の当初予算・決算の公表資料をもとに、お金の流れと人口・予算の推移を図で見えるようにしたページです。",
};

export default function Page() {
  return <YoshiokaBudgetPage />;
}
