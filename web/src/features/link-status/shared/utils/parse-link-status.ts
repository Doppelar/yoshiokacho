import type {
  LinkStatus,
  LinkStatusHistoryEntry,
  LinkStatusItem,
} from "../types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function count(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : 0;
}

function parseItems(value: unknown): LinkStatusItem[] {
  if (!Array.isArray(value)) return [];
  return value.filter(isRecord).map((item) => ({
    name: text(item.name),
    reason: text(item.reason),
    url: text(item.url),
    prefectureId: text(item.prefectureId),
    firstBrokenAt: text(item.firstBrokenAt),
  }));
}

function parseHistory(value: unknown): LinkStatusHistoryEntry[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter(isRecord)
    .filter((entry) => text(entry.checkedAt))
    .map((entry) => ({
      checkedAt: text(entry.checkedAt),
      runUrl: text(entry.runUrl),
      checked: count(entry.checked),
      broken: count(entry.broken),
      skipped: count(entry.skipped),
    }));
}

/**
 * リンク確認の結果ファイルを読み取る。形が違うときは null を返す。
 * ファイルは自動チェックが書くものだが、外から読むので項目ごとに確かめる。
 */
export function parseLinkStatus(value: unknown): LinkStatus | null {
  if (!isRecord(value) || !isRecord(value.latest)) return null;
  const latest = value.latest;
  const checkedAt = text(latest.checkedAt);
  if (!checkedAt || Number.isNaN(new Date(checkedAt).getTime())) return null;
  return {
    latest: {
      checkedAt,
      runUrl: text(latest.runUrl),
      checked: count(latest.checked),
      broken: parseItems(latest.broken),
      skipped: parseItems(latest.skipped),
      unverified: parseItems(latest.unverified),
    },
    history: parseHistory(value.history),
  };
}

const checkedAtFormat = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  month: "long",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

/** 確認した日時を日本時間で「12月14日 18:23」の形にする。 */
export function formatCheckedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return checkedAtFormat.format(date);
}

const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** 日本時間の日付だけを比べて、first から latest まで何日たったか。読めなければ null。 */
export function daysSince(firstIso: string, latestIso: string): number | null {
  const first = new Date(firstIso);
  const latest = new Date(latestIso);
  if (Number.isNaN(first.getTime()) || Number.isNaN(latest.getTime())) {
    return null;
  }
  const toDay = (date: Date) =>
    Date.parse(`${dayFormat.format(date)}T00:00:00Z`);
  return Math.max(0, Math.round((toDay(latest) - toDay(first)) / 86_400_000));
}

/**
 * 開けないリンクを初めて確認した日時の説明。「12月24日 10:14（5日前から）」の形にする。
 * 記録がないときは空文字。
 */
export function describeFirstBroken(
  firstIso: string,
  latestIso: string
): string {
  const when = formatCheckedAt(firstIso);
  if (!when) return "";
  const days = daysSince(firstIso, latestIso);
  if (days === null) return when;
  return days === 0 ? `${when}（今回が初めて）` : `${when}（${days}日前から）`;
}
