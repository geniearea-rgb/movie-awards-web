"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { rememberMovieOrigin } from "@/lib/movie-origin";

/**
 * 루트 레이아웃에 두는 경로 기록기.
 * 경로가 바뀔 때마다 현재 페이지가 영화 상세(`/movie/*`)가 아니면
 * "영화 상세로 들어오기 직전 페이지"로 sessionStorage 에 저장한다.
 * (영화 상세 위에서는 아무것도 하지 않으므로 영화 → 영화 이동 중에도 원점이 유지된다.)
 */
export default function MovieOriginTracker() {
  const pathname = usePathname();
  useEffect(() => {
    rememberMovieOrigin();
  }, [pathname]);
  return null;
}
