import { OTA_MEMBER_VOTES } from "./member-votes-data";
import { OTA_OFFICIAL_SESSIONS } from "./official-sessions";
import type { OtaCouncilMember } from "./types/ota-bill";

/**
 * 今の議員名簿。いちばん新しい会期の、議員別賛否に載っている名簿を使う。
 * 議案データ（bills.ts）を読み込まずに名簿だけ使えるよう、別のモジュールに置いている。
 */
export const OTA_CURRENT_ROSTER: readonly OtaCouncilMember[] =
  OTA_MEMBER_VOTES[OTA_OFFICIAL_SESSIONS[0].id]?.members ?? [];
