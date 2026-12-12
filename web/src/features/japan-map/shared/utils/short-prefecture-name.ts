/** 地図のラベル用の短い都道府県名（群馬県→群馬、東京都→東京）。北海道はそのまま。 */
export function shortPrefectureName(name: string): string {
  return name === "北海道" ? name : name.replace(/[都府県]$/, "");
}
