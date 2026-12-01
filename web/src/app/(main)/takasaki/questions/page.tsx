import type { Metadata } from "next";
import { TakasakiQuestionCounts } from "@/features/takasaki-bills/server/components/takasaki-question-counts";
import { TAKASAKI_QUESTION_COUNT_YEAR } from "@/features/takasaki-bills/shared/utils/question-counts";

export const metadata: Metadata = {
  title: `議員ごとの質問回数（${TAKASAKI_QUESTION_COUNT_YEAR}） | みらい議会＠高崎市`,
  description: `高崎市議会で${TAKASAKI_QUESTION_COUNT_YEAR}に行われた一般質問・総括質疑を、議員ごとの回数と質問項目の数でまとめたページです。`,
};

export default function Page() {
  return <TakasakiQuestionCounts />;
}
