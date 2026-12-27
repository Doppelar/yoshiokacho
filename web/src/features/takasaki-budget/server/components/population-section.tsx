import {
  TAKASAKI_POPULATION_SOURCE_NOTE,
  TAKASAKI_POPULATION_TREND,
} from "../../shared/data/population";

export function PopulationSection() {
  const latest = TAKASAKI_POPULATION_TREND.at(-1);
  const max = Math.max(...TAKASAKI_POPULATION_TREND.map((p) => p.value));

  return (
    <section className="space-y-4 rounded-2xl border bg-white p-6">
      <h2 className="text-xl font-bold text-black">高崎市の人口</h2>
      {latest && (
        <p className="text-3xl font-bold text-black">
          {latest.value.toLocaleString("ja-JP")}
          <span className="ml-1 text-base font-bold">人</span>
          <span className="ml-2 text-sm font-medium text-mirai-text-note">
            （{latest.label}）
          </span>
        </p>
      )}

      <ul className="space-y-2">
        {TAKASAKI_POPULATION_TREND.map((point) => (
          <li key={point.label}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-xs">
              <span className="font-bold text-black">{point.label}</span>
              <span className="text-mirai-text-note">
                {point.value.toLocaleString("ja-JP")}人
              </span>
            </div>
            <div
              className="h-3 w-full rounded-full bg-muted"
              role="img"
              aria-label={`${point.label} ${point.value.toLocaleString("ja-JP")}人`}
            >
              <div
                className="h-3 rounded-full bg-chart-1"
                style={{ width: `${(point.value / max) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <p className="text-xs leading-relaxed text-mirai-text-note">
        {TAKASAKI_POPULATION_SOURCE_NOTE}
      </p>
    </section>
  );
}
