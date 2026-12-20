import { DetailLoadingSkeleton } from "@/components/PageSkeletons";

/** /award/[series] 로딩 — 상단바 자리 · 툴바 · 포스터 카드 그리드 스켈레톤 */
export default function AwardSeriesLoading() {
  return <DetailLoadingSkeleton variant="toolbar" label="영화제 연도별 수상작을 불러오는 중..." />;
}
