import { DetailLoadingSkeleton } from "@/components/PageSkeletons";

/** /festival/[id] 로딩 — 상단바 자리 · 필터 칩 줄 · 포스터 카드 그리드 스켈레톤 */
export default function FestivalLoading() {
  return <DetailLoadingSkeleton variant="chips" label="영화제 수상작을 불러오는 중..." />;
}
