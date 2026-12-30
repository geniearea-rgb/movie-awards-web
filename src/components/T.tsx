"use client";

import { useLang, tf } from "@/lib/i18n";

/**
 * 서버 컴포넌트(/me · /watched 등) 안의 고정 문구를 클라이언트 언어 설정에 맞춰 그린다.
 * - SSR·첫 렌더는 ko 문자열 그대로 → 기존 서버 HTML 과 동일.
 * - 자리표시자: `<T k="본 영화 {w}편 중 {r}편" v={{ w: 10, r: 4 }} />`
 */
export default function T({
  k,
  v,
}: {
  k: string;
  v?: Record<string, string | number>;
}) {
  const { lang } = useLang();
  return <>{tf(lang, k, v)}</>;
}
