interface ChartLegendProps {
  items: readonly { name: string; colorClassName: string }[];
}

export function ChartLegend({ items }: ChartLegendProps) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-mirai-text-note">
      {items.map((item) => (
        <li key={item.name} className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className={`inline-block size-3 rounded-sm ${item.colorClassName}`}
          />
          {item.name}
        </li>
      ))}
    </ul>
  );
}
