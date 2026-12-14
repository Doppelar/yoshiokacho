/** 開けなかったリンク1件。 */
export type LinkStatusItem = {
  name: string;
  reason: string;
  url: string;
  /** 都道府県の ID（gunma など）。都道府県の地図以外のリンクは空文字。 */
  prefectureId: string;
};

/** 1回分の確認結果の要約。 */
export type LinkStatusHistoryEntry = {
  checkedAt: string;
  runUrl: string;
  checked: number;
  broken: number;
  skipped: number;
};

/** 毎朝のリンク確認（.github/workflows/link-check.yml）が書き出す結果。 */
export type LinkStatus = {
  latest: {
    checkedAt: string;
    runUrl: string;
    checked: number;
    broken: readonly LinkStatusItem[];
    /** 工事中として案内しているため、数に入れていないもの。 */
    skipped: readonly LinkStatusItem[];
  };
  /** 新しい順。 */
  history: readonly LinkStatusHistoryEntry[];
};
