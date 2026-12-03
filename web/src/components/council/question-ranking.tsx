/** 質問した項目1つ。小項目に分けて通告されたものは subTopics に持つ */
export type QuestionTopic = {
  title: string;
  subTopics?: readonly string[];
};

/** 議員1人ぶんの、質問した項目のまとまり（会期や日ごと） */
export type QuestionTopicGroup = {
  /** 「令和8年12月定例会（2026-12-02）」のような見出し */
  heading: string;
  topics: readonly QuestionTopic[];
  /** その日の会議録。なければリンクを出さない */
  minutesUrl?: string;
};

export type QuestionRankingEntry = {
  member: string;
  faction: string;
  /** 質問に立った回数 */
  times: number;
  /** 質問した項目の数 */
  topics: number;
  /** 「内訳：…」。書くことがなければ省く */
  detail?: string;
  groups: QuestionTopicGroup[];
};

/** 議員別の質問回数のランキング。棒の長さは質問した項目の数 */
export function CouncilQuestionRanking({
  entries,
}: {
  entries: readonly QuestionRankingEntry[];
}) {
  // 棒の長さの基準。いちばん多くの項目を質問した議員を100%にする
  const maxTopics = entries.reduce((max, e) => Math.max(max, e.topics), 0);
  return (
    <ol className="mt-4 flex flex-col gap-4">
      {entries.map((entry, index) => (
        <MemberRow
          key={entry.member}
          rank={index + 1}
          entry={entry}
          maxTopics={maxTopics}
        />
      ))}
    </ol>
  );
}

function MemberRow({
  rank,
  entry,
  maxTopics,
}: {
  rank: number;
  entry: QuestionRankingEntry;
  maxTopics: number;
}) {
  const width = maxTopics > 0 ? (entry.topics / maxTopics) * 100 : 0;

  return (
    <li className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="text-xs tabular-nums text-mirai-text-muted">
          {rank}
        </span>
        <span className="font-bold text-mirai-text">{entry.member}</span>
        <span className="text-xs text-mirai-text-secondary">
          {entry.faction}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-2 flex-1 rounded-full bg-mirai-brand-mint">
          <div
            className="h-2 rounded-full bg-primary-accent"
            style={{ width: `${width}%` }}
          />
        </div>
        <span className="shrink-0 text-sm font-bold tabular-nums text-mirai-text">
          {`${entry.times}回・${entry.topics}項目`}
        </span>
      </div>
      {entry.detail && (
        <p className="text-xs text-mirai-text-note">{entry.detail}</p>
      )}
      <MemberTopics member={entry.member} groups={entry.groups} />
    </li>
  );
}

function MemberTopics({
  member,
  groups,
}: {
  member: string;
  groups: readonly QuestionTopicGroup[];
}) {
  const total = groups.reduce((sum, group) => sum + group.topics.length, 0);
  if (total === 0) return null;

  return (
    <details className="mt-1 rounded-xl border border-mirai-border bg-mirai-surface-grouped px-3 py-2">
      <summary className="cursor-pointer text-xs font-bold text-primary-accent">
        {`${member}議員が質問した項目を見る（${total}項目）`}
      </summary>
      <div className="mt-2 flex flex-col gap-3">
        {groups.map((group) => (
          <div key={group.heading}>
            <p className="text-xs font-bold text-mirai-text-secondary">
              {group.heading}
            </p>
            <ul className="mt-1 flex list-disc flex-col gap-0.5 pl-5 text-sm leading-6 text-mirai-text">
              {group.topics.map((topic, index) => (
                // 同じ会期で同じ題の項目が2つ並ぶことがあるので、順番も鍵に混ぜる
                <li key={`${index}-${topic.title}`}>
                  {topic.title}
                  {topic.subTopics && topic.subTopics.length > 0 && (
                    <ul className="flex list-[circle] flex-col gap-0.5 pl-5 text-xs leading-6 text-mirai-text-secondary">
                      {topic.subTopics.map((subTitle, subIndex) => (
                        <li key={`${subIndex}-${subTitle}`}>{subTitle}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            {group.minutesUrl && (
              <a
                href={group.minutesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs underline underline-offset-2"
              >
                この日の会議録を見る
              </a>
            )}
          </div>
        ))}
      </div>
    </details>
  );
}
