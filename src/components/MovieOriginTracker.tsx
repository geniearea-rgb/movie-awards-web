"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackMovieOrigin } from "@/lib/movie-origin";

/**
 * 루트 레이아웃에 두는 경로 기록기.
 * 경로가 바뀔 때마다 `trackMovieOrigin` 으로 영화 상세·감독 페이지의 "원점" 상태를 갱신한다.
 * - 비-탐색 페이지(홈·영화제·시상식 등)에 있을 때만 원점 후보를 sessionStorage 에 저장하고,
 * - 탐색 그룹(/movie/*, /director/*) 안에서 오갈 때는 원점을 유지한다.
 */
export default function MovieOriginTracker() {
  const pathname = usePathname();
  const previousPathname = useRef<string | null>(null);

  useEffect(() => {
    const previous = previousPathname.current;
    previousPathname.current = pathname;
    trackMovieOrigin(pathname, previous);
  }, [pathname]);

  return null;
}
