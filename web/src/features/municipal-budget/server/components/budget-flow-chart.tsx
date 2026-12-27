import type { FlowItem, FundingGroup } from "../../shared/types";
import { formatOkuShort } from "../../shared/utils/budget-format";
import {
  layoutFlow,
  ribbonPath,
  stripParenthetical,
} from "../../shared/utils/flow-layout";

const GROUP_STYLES: Record<
  FundingGroup,
  { bar: string; fill: string; legend: string }
> = {
  general: {
    bar: "bg-budget-general",
    fill: "fill-budget-general",
    legend: "使い道が自由なお金（税・交付税など）",
  },
  grant: {
    bar: "bg-budget-grant",
    fill: "fill-budget-grant",
    legend: "国・県の補助金など（使い道が決まっている）",
  },
  bond: {
    bar: "bg-budget-bond",
    fill: "fill-budget-bond",
    legend: "借金（市債・町債）",
  },
  other: {
    bar: "bg-budget-other",
    fill: "fill-budget-other",
    legend: "その他（手数料・基金の取り崩しなど）",
  },
};

const HEIGHT = 460;
const OPTIONS = { height: HEIGHT, gap: 6, minSlot: 38 };

interface BudgetFlowChartProps {
  /** 入るお金(歳入)。group で色分けする */
  revenue: readonly FlowItem[];
  /** 使いみち(歳出) */
  expense: readonly FlowItem[];
  centerLabel: string;
}

/**
 * 「どこから入って、何に使われるか」を、入るお金→会計→使いみちの帯で示す。
 * 帯の太さは金額に比例。歳入と歳出の個別の対応は資料に無いため、
 * いったん会計(まん中の棒)に集めてから使いみちへ分ける描き方にしている。
 */
export function BudgetFlowChart({
  revenue,
  expense,
  centerLabel,
}: BudgetFlowChartProps) {
  const layout = layoutFlow(revenue, expense, OPTIONS);
  const usedGroups = (Object.keys(GROUP_STYLES) as FundingGroup[]).filter(
    (group) => revenue.some((item) => (item.group ?? "other") === group)
  );

  return (
    <figure className="space-y-4">
      <div
        role="img"
        aria-label={`${centerLabel}の流れ。入るお金は${revenue.map((i) => `${i.label}${formatOkuShort(i.amountYen)}`).join("、")}。使いみちは${expense.map((i) => `${i.label}${formatOkuShort(i.amountYen)}`).join("、")}。`}
        className="grid grid-cols-[minmax(0,1fr)_8px_minmax(12px,0.55fr)_10px_minmax(12px,0.55fr)_8px_minmax(0,1fr)] gap-x-1"
        style={{ height: HEIGHT }}
      >
        <div className="relative">
          {layout.left.map((node) => (
            <FlowLabel key={node.label} node={node} align="right" />
          ))}
        </div>
        <div className="relative">
          {layout.left.map((node) => (
            <div
              key={node.label}
              className={`absolute inset-x-0 rounded-sm ${GROUP_STYLES[node.group ?? "other"].bar}`}
              style={{ top: node.barTop, height: Math.max(2, node.barHeight) }}
            />
          ))}
        </div>
        <svg
          aria-hidden="true"
          className="h-full w-full"
          viewBox={`0 0 100 ${HEIGHT}`}
          preserveAspectRatio="none"
        >
          {layout.left.map((node) => (
            <path
              key={node.label}
              className={`${GROUP_STYLES[node.group ?? "other"].fill} opacity-35 transition-opacity hover:opacity-70`}
              d={ribbonPath(node.barTop, node.centerTop, node.barHeight)}
            >
              <title>{`${node.label} ${formatOkuShort(node.amountYen)}`}</title>
            </path>
          ))}
        </svg>
        <div className="relative">
          <div
            className="absolute inset-x-0 rounded-sm bg-budget-ink"
            style={{ top: layout.centerTop, height: layout.centerHeight }}
          />
        </div>
        <svg
          aria-hidden="true"
          className="h-full w-full"
          viewBox={`0 0 100 ${HEIGHT}`}
          preserveAspectRatio="none"
        >
          {layout.right.map((node) => (
            <path
              key={node.label}
              className="fill-budget-flow opacity-60 transition-opacity hover:opacity-100"
              d={ribbonPath(node.centerTop, node.barTop, node.barHeight)}
            >
              <title>{`${node.label} ${formatOkuShort(node.amountYen)}`}</title>
            </path>
          ))}
        </svg>
        <div className="relative">
          {layout.right.map((node) => (
            <div
              key={node.label}
              className="absolute inset-x-0 rounded-sm bg-budget-node"
              style={{ top: node.barTop, height: Math.max(2, node.barHeight) }}
            />
          ))}
        </div>
        <div className="relative">
          {layout.right.map((node) => (
            <FlowLabel key={node.label} node={node} align="left" />
          ))}
        </div>
      </div>
      <figcaption className="space-y-2">
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-mirai-text-note">
          {usedGroups.map((group) => (
            <li key={group} className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`inline-block size-3 rounded-sm ${GROUP_STYLES[group].bar}`}
              />
              {GROUP_STYLES[group].legend}
            </li>
          ))}
        </ul>
        <p className="text-xs leading-relaxed text-mirai-text-note">
          左が入るお金（歳入）、まん中が{centerLabel}
          、右が使いみち（歳出の目的別）。帯の太さは金額に比例します。
        </p>
      </figcaption>
    </figure>
  );
}

function FlowLabel({
  node,
  align,
}: {
  node: {
    label: string;
    amountYen: number;
    slotTop: number;
    slotHeight: number;
  };
  align: "left" | "right";
}) {
  return (
    <div
      className={`absolute inset-x-0 flex flex-col justify-center leading-tight ${align === "right" ? "items-end text-right" : "items-start text-left"}`}
      style={{ top: node.slotTop, height: node.slotHeight }}
    >
      <span className="text-[11px] font-bold text-black sm:text-xs">
        {stripParenthetical(node.label)}
      </span>
      <span className="text-[10px] text-mirai-text-note tabular-nums sm:text-[11px]">
        {formatOkuShort(node.amountYen)}
      </span>
    </div>
  );
}
