import { serializeJsonLd } from "@/lib/seo";

/**
 * 검색엔진용 구조화 데이터(JSON-LD) — 화면에는 보이지 않는 <script> 태그다.
 * 서버에서 렌더한 HTML 에 그대로 들어가 스크레이퍼·검색 로봇이 읽는다.
 * (CSS·레이아웃에 관여하지 않는다)
 */
export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
