import { RouteLoadingSkeleton } from "@/components/PageSkeletons";

/** 홈 라우트 폴백 — 서버 응답을 기다리는 동안 다크 배경 위 #15FF00 링 스피너 */
export default function HomeLoading() {
  return <RouteLoadingSkeleton />;
}
