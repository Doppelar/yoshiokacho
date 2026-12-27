/**
 * 歳入の財源の種類。色分けに使う。
 * general: 使い道が自由なお金(市税・地方交付税・各種交付金などの一般財源)
 * grant: 国・県から使い道を決めて交付されるお金(国庫支出金・県支出金)
 * bond: 借金(市債・町債)
 * other: 上記以外(手数料・基金の取り崩し・諸収入など)
 */
export type FundingGroup = "general" | "grant" | "bond" | "other";

export interface FlowItem {
  label: string;
  amountYen: number;
  group?: FundingGroup;
}
