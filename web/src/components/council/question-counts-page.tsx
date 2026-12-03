import { ArrowLeft, MessagesSquare } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layouts/container";
import {
  CouncilQuestionRanking,
  type QuestionRankingEntry,
} from "./question-ranking";
import { CouncilStatTile } from "./stat-tile";

/**
 * 議会ごとの「議員ごとの質問回数と内容」ページ。
 * 市によって違うのは見出しの文言・まとめのタイル・注記・免責だけなので、
 * それらを受け取って残りはここで組み立てる。
 */
export function CouncilQuestionCountsPage({
  backHref,
  backLabel,
  termHeading,
  lede,
  tiles,
  notes,
  entries,
  silentMembers,
  silentDescription,
  disclaimer,
}: {
  backHref: string;
  backLabel: string;
  /** 「高崎市議会 今の任期（令和5年4月の選挙から）」 */
  termHeading: string;
  lede: string;
  tiles: { label: string; value: string }[];
  /** まとめの下に出す注記。集計した会期の列挙など */
  notes: { text: string; muted?: boolean }[];
  entries: QuestionRankingEntry[];
  /** 「山田隆史（太田クラブ）」のように整えた表示名 */
  silentMembers: string[];
  silentDescription: string;
  disclaimer: ReactNode;
}) {
  return (
    <Container className="pt-24 pb-16 md:pt-12">
      <Link
        href={backHref as Route}
        className="inline-flex items-center gap-1 text-sm font-bold text-primary-accent underline underline-offset-2"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {backLabel}
      </Link>

      <section className="mt-5 rounded-2xl bg-mirai-light-gradient px-5 py-6">
        <p className="inline-flex items-center gap-1.5 text-sm font-bold text-primary-accent">
          <MessagesSquare className="size-4" aria-hidden="true" />
          {termHeading}
        </p>
        <h1 className="mt-2 text-3xl font-bold leading-tight">
          議員ごとの
          <br />
          質問回数と内容
        </h1>
        <p className="mt-4 text-[15px] leading-7 text-black">{lede}</p>
      </section>

      <section
        aria-label="集計のまとめ"
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {tiles.map((tile) => (
          <CouncilStatTile
            key={tile.label}
            label={tile.label}
            value={tile.value}
          />
        ))}
      </section>

      {notes.map((note) => (
        <p
          key={note.text}
          className={
            note.muted
              ? "mt-2 text-xs leading-6 text-mirai-text-note"
              : "mt-4 text-sm leading-6 text-mirai-text-secondary"
          }
        >
          {note.text}
        </p>
      ))}

      <section aria-labelledby="ranking-heading" className="pt-8">
        <h2 id="ranking-heading" className="text-lg font-bold">
          議員別の質問回数と項目数
        </h2>
        <p className="mt-2 text-sm leading-6 text-mirai-text-secondary">
          棒の長さは質問した項目の数です。質問回数が多い順、同じなら項目数が多い順に並べています。
        </p>
        <CouncilQuestionRanking entries={entries} />
      </section>

      {silentMembers.length > 0 && (
        <section aria-labelledby="silent-heading" className="pt-10">
          <h2 id="silent-heading" className="text-lg font-bold">
            {`この集計で質問がなかった議員（${silentMembers.length}人）`}
          </h2>
          <p className="mt-2 text-sm leading-6 text-mirai-text-secondary">
            {silentDescription}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {silentMembers.map((label) => (
              <li
                key={label}
                className="rounded-full border border-mirai-border bg-mirai-surface-grouped px-3 py-1 text-sm"
              >
                {label}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="pt-10">{disclaimer}</div>
    </Container>
  );
}
