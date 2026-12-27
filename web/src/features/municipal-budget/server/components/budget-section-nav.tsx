interface BudgetSectionNavProps {
  items: readonly { id: string; label: string }[];
}

/** ページ内の各カードへ移動するボタン列 */
export function BudgetSectionNav({ items }: BudgetSectionNavProps) {
  return (
    <nav aria-label="このページの内容">
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-block rounded-full border border-budget-ink/30 bg-white px-4 py-1.5 text-xs font-bold text-budget-ink hover:bg-budget-surface"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
