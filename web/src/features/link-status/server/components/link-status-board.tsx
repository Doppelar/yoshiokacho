import "server-only";

import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PREFECTURES } from "@/features/japan-map/shared/prefectures";
import { routes } from "@/lib/routes";
import { LINK_CHECK_WORKFLOW_URL } from "../../shared/link-status-source";
import type { LinkStatus, LinkStatusItem } from "../../shared/types";
import {
  describeFirstBroken,
  formatCheckedAt,
} from "../../shared/utils/parse-link-status";

const PREFECTURE_NAMES = new Map(
  PREFECTURES.map((prefecture) => [prefecture.id, prefecture.name])
);

function prefectureName(item: LinkStatusItem): string {
  return PREFECTURE_NAMES.get(item.prefectureId) ?? "全国・その他";
}

function ExternalAnchor({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="break-all text-primary-accent underline underline-offset-2"
    >
      {children}
    </a>
  );
}

function ItemTable({
  items,
  caption,
  latestCheckedAt,
}: {
  items: readonly LinkStatusItem[];
  caption: string;
  /** 「初めて確認」の列で、何日前からかを数える基準（最後に確認した日時） */
  latestCheckedAt: string;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-mirai-border bg-white">
      <table className="w-full min-w-160 text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-mirai-border text-left">
            <th scope="col" className="whitespace-nowrap px-4 py-2 font-bold">
              都道府県
            </th>
            <th scope="col" className="whitespace-nowrap px-4 py-2 font-bold">
              名前
            </th>
            <th scope="col" className="whitespace-nowrap px-4 py-2 font-bold">
              理由
            </th>
            <th scope="col" className="whitespace-nowrap px-4 py-2 font-bold">
              初めて確認
            </th>
            <th scope="col" className="whitespace-nowrap px-4 py-2 font-bold">
              リンク
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={item.url}
              className="border-b border-mirai-border align-top last:border-b-0"
            >
              <td className="whitespace-nowrap px-4 py-2">
                {prefectureName(item)}
              </td>
              <th scope="row" className="whitespace-nowrap px-4 py-2 text-left">
                {item.name || "（名前なし）"}
              </th>
              <td className="px-4 py-2">{item.reason}</td>
              <td className="whitespace-nowrap px-4 py-2">
                {describeFirstBroken(item.firstBrokenAt, latestCheckedAt) ||
                  "記録なし"}
              </td>
              <td className="px-4 py-2">
                <ExternalAnchor href={item.url}>{item.url}</ExternalAnchor>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LinkStatusBoard({ status }: { status: LinkStatus | null }) {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-24 pb-16 sm:px-6 md:pt-12 lg:px-8">
      <div className="mb-8 space-y-3">
        <Link
          href={routes.japanMap()}
          className="text-sm font-bold text-primary-accent underline underline-offset-2"
        >
          みらい議会 全国版（全国の都道府県）を見る
        </Link>
        <p className="text-sm font-bold text-mirai-text-secondary">管理用</p>
        <h1 className="text-3xl font-bold leading-tight">リンク確認の結果</h1>
        <p className="text-base leading-7 text-mirai-text">
          地図に載せている外部リンク（MUSE版・みらい議会地方版など）が開けるかを、毎日自動で確かめた結果です。
          MUSE版は、共有が消えていても開けてしまうため、ページの題名まで見て判断しています。
        </p>
        <Button asChild variant="outline">
          <a
            href={LINK_CHECK_WORKFLOW_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub で今すぐ確認する（Run workflow）
            <ExternalLink aria-hidden="true" />
          </a>
        </Button>
      </div>

      {status ? (
        <StatusDetail status={status} />
      ) : (
        <p className="rounded-2xl border border-mirai-border bg-white p-5 text-sm leading-6">
          まだ結果を読み込めていません。自動チェックが一度動くと、ここに表示されます。
        </p>
      )}
    </div>
  );
}

function StatusDetail({ status }: { status: LinkStatus }) {
  const { latest, history } = status;
  const brokenCount = latest.broken.length;
  const summary = [
    { label: "確認したリンク", value: latest.checked, alert: false },
    {
      label: "開けたリンク",
      value: Math.max(latest.checked - brokenCount - latest.skipped.length, 0),
      alert: false,
    },
    { label: "切れているリンク", value: brokenCount, alert: brokenCount > 0 },
    {
      label: "工事中",
      value: latest.skipped.length,
      alert: false,
    },
  ];

  return (
    <>
      <section
        aria-label="最新の結果"
        className={`rounded-2xl border bg-white p-5 md:p-6 ${
          brokenCount > 0 ? "border-destructive" : "border-primary-accent"
        }`}
      >
        <p className="text-sm text-mirai-text-secondary">
          最後に確認した日時：{formatCheckedAt(latest.checkedAt)}
          {latest.runUrl && (
            <>
              {"（"}
              <ExternalAnchor href={latest.runUrl}>実行の記録</ExternalAnchor>
              {"）"}
            </>
          )}
        </p>
        <p
          className={`mt-2 text-xl font-bold ${
            brokenCount > 0 ? "text-destructive" : "text-primary-accent"
          }`}
        >
          {brokenCount > 0
            ? `${brokenCount}件のリンクが開けません`
            : "すべてのリンクが開けました"}
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {summary.map((item) => (
            <div key={item.label}>
              <dt className="text-sm font-bold text-mirai-text-secondary">
                {item.label}
              </dt>
              <dd
                className={`mt-1 text-3xl font-bold tabular-nums ${
                  item.alert ? "text-destructive" : ""
                }`}
              >
                {item.value.toLocaleString("ja-JP")}
                <span className="ml-1 text-sm font-normal text-muted-foreground">
                  件
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {brokenCount > 0 && (
        <section aria-labelledby="link-status-broken" className="mt-10">
          <h2 id="link-status-broken" className="mb-3 text-lg font-bold">
            開けないリンク
          </h2>
          <ItemTable
            items={latest.broken}
            caption="開けないリンクの一覧"
            latestCheckedAt={latest.checkedAt}
          />
          <p className="mt-2 text-xs leading-5 text-mirai-text-muted">
            「初めて確認」は、続けて開けなくなっているうちの最初の確認日時です。一度開けるようになると記録を消し、また開けなくなったらその日から数え直します。
            新しいリンクに差し替えるか、しばらく直らない場合は工事中として案内します。
          </p>
        </section>
      )}

      {latest.unverified.length > 0 && (
        <section aria-labelledby="link-status-unverified" className="mt-10">
          <h2 id="link-status-unverified" className="mb-3 text-lg font-bold">
            自動チェックでは確かめられなかったもの
          </h2>
          <ItemTable
            items={latest.unverified}
            caption="自動チェックでは確かめられなかったリンクの一覧"
            latestCheckedAt={latest.checkedAt}
          />
          <p className="mt-2 text-xs leading-5 text-mirai-text-muted">
            自動チェック（海外のサーバーから動いています）からのアクセスを断られたものです。人がブラウザで開けば見られることが多いため、開けないリンクには数えていません。気になるときはブラウザで開いて確かめてください。
          </p>
        </section>
      )}

      {latest.skipped.length > 0 && (
        <section aria-labelledby="link-status-skipped" className="mt-10">
          <h2 id="link-status-skipped" className="mb-3 text-lg font-bold">
            工事中として案内しているもの
          </h2>
          <ItemTable
            items={latest.skipped}
            caption="工事中として案内しているリンクの一覧"
            latestCheckedAt={latest.checkedAt}
          />
          <p className="mt-2 text-xs leading-5 text-mirai-text-muted">
            「初めて確認」は、開けないことを最初に確かめた日時です。工事中にしてからも引き継ぎ、開けるようになったら記録を消します。
          </p>
        </section>
      )}

      {history.length > 0 && (
        <section aria-labelledby="link-status-history" className="mt-10">
          <h2 id="link-status-history" className="mb-3 text-lg font-bold">
            これまでの結果
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-mirai-border bg-white">
            <table className="w-full min-w-160 text-sm">
              <thead>
                <tr className="border-b border-mirai-border text-left">
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-2 font-bold"
                  >
                    日時
                  </th>
                  <th scope="col" className="px-4 py-2 text-right font-bold">
                    確認
                  </th>
                  <th scope="col" className="px-4 py-2 text-right font-bold">
                    切れていた
                  </th>
                  <th
                    scope="col"
                    className="whitespace-nowrap px-4 py-2 font-bold"
                  >
                    記録
                  </th>
                </tr>
              </thead>
              <tbody>
                {history.map((entry) => (
                  <tr
                    key={entry.checkedAt}
                    className="border-b border-mirai-border last:border-b-0"
                  >
                    <th
                      scope="row"
                      className="whitespace-nowrap px-4 py-2 text-left font-normal"
                    >
                      {formatCheckedAt(entry.checkedAt)}
                    </th>
                    <td className="px-4 py-2 text-right tabular-nums">
                      {entry.checked.toLocaleString("ja-JP")}
                    </td>
                    <td
                      className={`px-4 py-2 text-right tabular-nums ${
                        entry.broken > 0 ? "font-bold text-destructive" : ""
                      }`}
                    >
                      {entry.broken}
                    </td>
                    <td className="px-4 py-2">
                      {entry.runUrl && (
                        <ExternalAnchor href={entry.runUrl}>
                          開く
                        </ExternalAnchor>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
