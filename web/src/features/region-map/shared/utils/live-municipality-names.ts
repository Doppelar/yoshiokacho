/**
 * 公開済み（live）の市町村名を、地図データの並びどおりに「、」でつないで返す。
 * ページ本文の「〜は公開中です。」をデータから作り、手書きの列挙がずれるのを防ぐ。
 */
export function formatLiveMunicipalityNames(
  municipalities: readonly { name: string; status: "live" | "upcoming" }[]
): string {
  return municipalities
    .filter((municipality) => municipality.status === "live")
    .map((municipality) => municipality.name)
    .join("、");
}
