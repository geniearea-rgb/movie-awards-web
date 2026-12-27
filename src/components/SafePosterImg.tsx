"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 포스터 이미지 재시도 규칙 — 일시적 네트워크 오류·iOS Safari 동시 요청 누락으로
 * 깨진 이미지가 남지 않게 짧은 간격으로 최대 3번(?r=1·2·3) 다시 불러온다.
 */
export const SAFE_IMG_MAX_RETRIES = 3;
export const SAFE_IMG_RETRY_DELAYS_MS = [350, 1000, 2200] as const;

/** 전역 ResumeImageRecovery 가 배경 탭에서 깨진 img 의 src 를 되살릴 때 img 에 보내는 이벤트 */
export const IMG_RESET_EVENT = "awardseen:img-reset";

/** n번째 재시도에만 쿼리 파라미터를 붙여, 실패가 캐시된 응답을 다시 쓰지 않게 한다 */
export function retrySrc(src: string, retry: number): string {
  if (retry <= 0) return src;
  const separator = src.includes("?") ? "&" : "?";
  return `${src}${separator}r=${retry}`;
}

type Props = {
  src: string;
  alt: string;
  className?: string;
  /** 첫 화면에 바로 보이는 이미지만 eager 로 불러온다 (나머지는 lazy) */
  eager?: boolean;
  /** 재시도 중 깔아 둘 은은한 어두운 표면을 보여 줄지 (카드 배경용) */
  surface?: boolean;
  /** 3번 재시도까지 모두 실패하면 호출 — 부모가 타이포 폴백으로 교체한다 */
  onFailed?: () => void;
};

/**
 * 재시도·폴백이 붙은 이미지.
 * - onError + 마운트 직후 complete/naturalWidth 검사(하이드레이션 전에 실패한 이미지도 잡는다)
 * - 재시도 중에는 깨진 이미지 아이콘·alt 글자가 보이지 않게 숨기고(크기·레이아웃 유지),
 *   surface 면 어두운 카드 표면을 대신 보여 준다.
 * - 전역 ResumeImageRecovery 가 src 를 다시 걸면(IMG_RESET_EVENT) 다시 숨김 상태로 전환한다.
 */
export default function SafePosterImg({
  src,
  alt,
  className = "",
  eager = false,
  surface = false,
  onFailed,
}: Props) {
  const [attempt, setAttempt] = useState(0);
  const [broken, setBroken] = useState(false);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const aliveRef = useRef(true);
  const attemptRef = useRef(0);
  const failedRef = useRef(false);
  const onFailedRef = useRef(onFailed);

  onFailedRef.current = onFailed;

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      clearTimer();
    };
  }, []);

  // src 가 바뀌면(다른 영화로 교체 등) 재시도 상태 초기화
  useEffect(() => {
    attemptRef.current = 0;
    failedRef.current = false;
    setAttempt(0);
    setBroken(false);
    setFailed(false);
    clearTimer();
  }, [src]);

  const handleError = () => {
    if (failedRef.current) return;
    setBroken(true);
    if (attemptRef.current >= SAFE_IMG_MAX_RETRIES) {
      failedRef.current = true;
      clearTimer();
      setFailed(true);
      onFailedRef.current?.();
      return;
    }
    const index = attemptRef.current;
    clearTimer();
    const delay = SAFE_IMG_RETRY_DELAYS_MS[index] ?? 2200;
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      if (!aliveRef.current) return;
      attemptRef.current = index + 1;
      setAttempt(index + 1);
    }, delay);
  };

  // 하이드레이션 전에 이미 실패했거나(React onError 가 놓침) iOS Safari 가 배경 탭에서
  // 디코딩을 비워 버린 이미지(complete && naturalWidth === 0)를 마운트 직후 잡는다.
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) {
      handleError();
    }
    const onReset = () => setBroken(true);
    img.addEventListener(IMG_RESET_EVENT, onReset);
    return () => img.removeEventListener(IMG_RESET_EVENT, onReset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  const handleLoad = () => {
    setBroken(false);
  };

  if (failed) return null;

  return (
    <>
      {broken && surface && (
        <span className="poster-retry-surface" aria-hidden="true" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        className={`${className}${broken ? " is-broken" : ""}`}
        src={retrySrc(src, attempt)}
        alt={broken ? "" : alt}
        aria-hidden={broken ? true : undefined}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : undefined}
        onError={handleError}
        onLoad={handleLoad}
      />
    </>
  );
}
