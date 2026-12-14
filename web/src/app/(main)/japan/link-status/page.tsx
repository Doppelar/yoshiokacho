import type { Metadata } from "next";
import { LinkStatusBoard } from "@/features/link-status/server/components/link-status-board";
import { loadLinkStatus } from "@/features/link-status/server/loaders/load-link-status";

export const revalidate = 300;

// 管理用のページなので、検索結果には出さない。
export const metadata: Metadata = {
  title: "リンク確認の結果（管理用） | みらい議会",
  robots: { index: false, follow: false },
};

export default async function LinkStatusPage() {
  return <LinkStatusBoard status={await loadLinkStatus()} />;
}
