import { DetailLoadingSkeleton } from "@/components/PageSkeletons";

/** /watchlist 로딩 — 상단바 자리 · 필터 칩 줄 · 포스터 카드 그리드 스켈레톤 */
export default function WatchlistLoading() {
  return (
    <DetailLoadingSkeleton
      variant="chips"
      label="보고싶은 영화를 불러오는 중..."
    />
  );
}
