import type { Metadata } from "next";
import { YoshiokaQuestionCounts } from "@/features/yoshioka-questions/server/components/yoshioka-question-counts";
import { YOSHIOKA_TERM_LABEL } from "@/features/yoshioka-questions/shared/question-sources";

export const metadata: Metadata = {
  title: "議員ごとの質問回数と内容 | みらい議会＠吉岡町",
  description: `吉岡町議会で${YOSHIOKA_TERM_LABEL}に行われた一般質問を、議員ごとの回数と質問した項目でまとめたページです。`,
};

export default function Page() {
  return <YoshiokaQuestionCounts />;
}
