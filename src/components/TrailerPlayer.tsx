"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

/** 0.8초 이상 머물렀을 때만 미리보기 iframe 을 띄운다 (스쳐 지나가는 호버는 iframe 0개) */
const HOVER_DELAY_MS = 800;
/** 미리보기는 최대 30초까지 재생하고 스스로 내려 포스터를 복원한다 (마우스를 떼면 그 전에 즉시 종료) */
const PREVIEW_DURATION_MS = 30_000;
const PREVIEW_START_SECONDS = 10;

/**
 * 공식 YouTube 예고편 미리보기 주소 (youtube-nocookie 로만 임베드 — 우리 서버 트래픽·용량 0).
 * - 기본 음소거·자동재생·컨트롤 없음·10초 지점부터·루프. 소리는 절대 나지 않는다.
 */
export function trailerPreviewUrl(videoId: string): string {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "0",
    modestbranding: "1",
    rel: "0",
    playsinline: "1",
    start: String(PREVIEW_START_SECONDS),
    iv_load_policy: "3",
    disablekb: "1",
    fs: "0",
    loop: "1",
    playlist: videoId,
  });
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
    videoId
  )}?${params.toString()}`;
}

type TrailerHoverAreaProps = {
  videoId?: string;
  className?: string;
  children: ReactNode;
};

/**
 * 포스터 영역을 감싸 데스크톱(마우스)에서만 0.8초 호버 → 최대 30초 음소거 미리보기를 띄운다.
 * - `@media (hover: hover) and (pointer: fine)` 환경 + pointerType==="mouse" 일 때만 동작
 * - 미리보기는 포스터 7:10 프레임을 cover 로 꽉 채우고(레터박스 없음), `pointer-events: none` 이라
 *   별점·한줄평·본 영화 클릭을 가리지 않는다
 * - 마우스가 떠나거나 안쪽 버튼을 누르는 순간 타이머를 지우고 iframe 을 즉시 제거한다
 * - 30초가 지나면 자동으로 내려 포스터를 복원한다
 */
export function TrailerHoverArea({
  videoId,
  className = "",
  children,
}: TrailerHoverAreaProps) {
  const [previewing, setPreviewing] = useState(false);
  const delayRef = useRef<number | null>(null);
  const stopRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (delayRef.current !== null) {
      window.clearTimeout(delayRef.current);
      delayRef.current = null;
    }
    if (stopRef.current !== null) {
      window.clearTimeout(stopRef.current);
      stopRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    clearTimers();
    setPreviewing(false);
  }, [clearTimers]);

  useEffect(() => stop, [stop, videoId]);

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!videoId || event.pointerType !== "mouse") return;
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    clearTimers();
    setPreviewing(false);
    delayRef.current = window.setTimeout(() => {
      delayRef.current = null;
      setPreviewing(true);
      stopRef.current = window.setTimeout(() => {
        stopRef.current = null;
        setPreviewing(false);
      }, PREVIEW_DURATION_MS);
    }, HOVER_DELAY_MS);
  };

  return (
    <div
      className={className}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={stop}
      onPointerDown={stop}
    >
      {children}
      {videoId && previewing && (
        <div className="trailer-preview" aria-hidden="true">
          <iframe
            key={videoId}
            className="trailer-preview-iframe"
            src={trailerPreviewUrl(videoId)}
            title=""
            tabIndex={-1}
            allow="autoplay; encrypted-media"
          />
        </div>
      )}
    </div>
  );
}
