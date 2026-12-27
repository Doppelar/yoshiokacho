import type { Metadata } from "next";
import { TakasakiBudgetPage } from "@/features/takasaki-budget/server/components/takasaki-budget-page";

export const metadata: Metadata = {
  title: "高崎市の人口・予算まるわかり | みらい議会＠高崎市",
  description:
    "高崎市議会だよりに掲載された決算・予算のデータをもとに、高崎市の人口の推移とお金の流れを図で見えるようにしたページです。",
};

export default function Page() {
  return <TakasakiBudgetPage />;
}
