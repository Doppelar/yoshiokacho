import "server-only";

import { LINK_STATUS_JSON_URL } from "../../shared/link-status-source";
import type { LinkStatus } from "../../shared/types";
import { parseLinkStatus } from "../../shared/utils/parse-link-status";

/** 結果を読み直す間隔（秒）。確認は1日1回なので短すぎなくてよい。 */
export const LINK_STATUS_REVALIDATE_SECONDS = 300;

/** 毎朝のリンク確認の結果を読む。まだない・読めないときは null。 */
export async function loadLinkStatus(): Promise<LinkStatus | null> {
  try {
    const response = await fetch(LINK_STATUS_JSON_URL, {
      next: { revalidate: LINK_STATUS_REVALIDATE_SECONDS },
    });
    if (!response.ok) return null;
    return parseLinkStatus(await response.json());
  } catch {
    return null;
  }
}
