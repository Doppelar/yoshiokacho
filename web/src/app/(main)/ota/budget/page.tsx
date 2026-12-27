import type { Metadata } from "next";
import { OtaBudgetPage } from "@/features/ota-budget/server/components/ota-budget-page";

export const metadata: Metadata = {
  title: "太田市の予算まるわかり | みらい議会＠太田市",
  description:
    "太田市の当初予算・決算の公表資料をもとに、お金の流れと人口・予算の推移を図で見えるようにしたページです。",
};

export default function Page() {
  return <OtaBudgetPage />;
}
