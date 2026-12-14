const REPOSITORY = "Doppelar/yoshiokacho";

/** 毎朝のリンク確認が結果を置く場所（link-status ブランチ）。 */
export const LINK_STATUS_JSON_URL = `https://raw.githubusercontent.com/${REPOSITORY}/link-status/link-status.json`;

/** リンク確認の実行記録。「Run workflow」からすぐに確認を始められる。 */
export const LINK_CHECK_WORKFLOW_URL = `https://github.com/${REPOSITORY}/actions/workflows/link-check.yml`;
