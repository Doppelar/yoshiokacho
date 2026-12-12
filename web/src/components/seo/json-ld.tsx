import { type JsonLd, serializeJsonLd } from "@/lib/seo/structured-data";

/** 構造化データ（JSON-LD）をページに埋め込む。 */
export function JsonLdScript({ data }: { data: JsonLd | readonly JsonLd[] }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD は script 要素の中身として出力する必要があり、serializeJsonLd で < を逃がしている
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
