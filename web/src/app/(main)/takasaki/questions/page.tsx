import type { Metadata } from "next";
import { TakasakiQuestionCounts } from "@/features/takasaki-bills/server/components/takasaki-question-counts";
import { TAKASAKI_TERM_LABEL } from "@/features/takasaki-bills/shared/utils/question-counts";

export const metadata: Metadata = {
  title: "議員ごとの質問回数と内容 | みらい議会＠高崎市",
  description: `高崎市議会で${TAKASAKI_TERM_LABEL}に行われた一般質問・総括質疑を、議員ごとの回数と質問した項目でまとめたページです。`,
};

export default function Page() {
  return <TakasakiQuestionCounts />;
}
