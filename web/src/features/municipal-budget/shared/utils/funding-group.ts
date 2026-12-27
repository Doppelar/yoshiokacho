import type { FundingGroup } from "../types";

/**
 * 歳入の款名から財源の種類を判定する。
 * 一般財源(使い道が自由): 地方税(市税・町税)、地方譲与税、各種交付金、
 * 地方特例交付金、地方交付税。
 * 使い道が決まっているお金: 国庫支出金・県支出金。借金: 市債・町債。
 */
export function fundingGroupOf(label: string): FundingGroup {
  if (/^(市|町|村)税/.test(label)) return "general";
  if (/譲与税|交付金|地方交付税/.test(label)) {
    // 交通安全対策特別交付金は使途が交通安全施設に限られるが、一般財源に区分される
    return "general";
  }
  if (/国庫支出金|県支出金/.test(label)) return "grant";
  if (/^(市|町|村)債/.test(label)) return "bond";
  return "other";
}
