import type { Metadata } from "next";
import { LocalEditionUpdatesPage } from "@/features/local-edition-changelog/server/components/local-edition-updates-page";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  alternates: { canonical: routes.localEditionUpdates() },
  title: "更新履歴 | みらい議会",
  description: "みらい議会地方版の公開・更新履歴を紹介します。",
};

export default function Page() {
  return <LocalEditionUpdatesPage />;
}
