import type { Metadata } from "next";
import { OtaQuestionCounts } from "@/features/ota-bills/server/components/ota-question-counts";
import { OTA_TERM_LABEL } from "@/features/ota-bills/shared/utils/question-counts";

export const metadata: Metadata = {
  title: "議員ごとの質問回数と内容 | みらい議会＠太田市",
  description: `太田市議会で${OTA_TERM_LABEL}に行われた一般質問を、議員ごとの回数と質問した項目でまとめたページです。`,
};

export default function Page() {
  return <OtaQuestionCounts />;
}
