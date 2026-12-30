import type { OtaCouncilMember } from "@/features/ota-bills/shared/types/ota-bill";

/**
 * 今の議員名簿（議席番号順）。吉岡町議会の「町議会議員名簿」による。
 * 吉岡町議会は会派ではなく党派を載せているので、faction には党派を入れる。
 * 出典: https://www.town.yoshioka.lg.jp/gikai/meibo.html
 */
export const YOSHIOKA_CURRENT_ROSTER: readonly OtaCouncilMember[] = [
  { name: "山﨑守人", faction: "無所属" },
  { name: "春山和久", faction: "無所属" },
  { name: "藤多ゆかり", faction: "無所属" },
  { name: "大井俊一", faction: "無所属" },
  { name: "秋山光浩", faction: "無所属" },
  { name: "宮内正晴", faction: "無所属" },
  { name: "小林静弥", faction: "無所属" },
  { name: "冨岡栄一", faction: "無所属" },
  { name: "飯塚憲治", faction: "無所属" },
  { name: "廣嶋隆", faction: "無所属" },
  { name: "坂田一広", faction: "無所属" },
  { name: "飯島衛", faction: "公明党" },
  { name: "小池春雄", faction: "無所属" },
  { name: "富岡大志", faction: "無所属" },
];
