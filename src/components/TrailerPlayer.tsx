"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { CloseIcon, PlayIcon } from "./icons";

/** 0.8초 이상 머물렀을 때만 미리보기 iframe 을 띄운다 (스쳐 지나가는 호버는 iframe 0개) */
const HOVER_DELAY_MS = 800;
/** 미리보기는 최대 30초까지 재생하고 스스로 내려 포스터를 복원한다 (마우스를 떼면 그 전에 즉시 종료) */
const PREVIEW_DURATION_MS = 30_000;
const PREVIEW_START_SECONDS = 10;
/** iframe onLoad 뒤 이만큼 기다렸다가 페이드인 — 초기 검은 로딩·가운데 ⏸ 플래시를 감춘다 */
const FADE_IN_DELAY_MS = 1_200;
/** onLoad 이벤트가 끝내 오지 않아도 마운트 후 이 시간이 지나면 페이드인 (안전 타이머) */
const FADE_IN_FALLBACK_MS = 4_000;

/**
 * 공식 YouTube 예고편 주소 (youtube-nocookie 로만 임베드 — 우리 서버 트래픽·용량 0).
 * - 모달: 소리 켜고 정상 재생 (버튼 클릭이라는 사용자 제스처 뒤에 iframe 이 붙는다)
 * - 미리보기: 음소거·자동재생·컨트롤 없음, 10초 지점부터
 */
export function trailerModalUrl(videoId: string): string {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    iv_load_policy: "3",
  });
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
    videoId
  )}?${params.toString()}`;
}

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

type TrailerModalProps = {
  videoId: string;
  title: string;
  onClose: () => void;
};

/** 예고편 모달 플레이어 — 닫으면 iframe 을 즉시 언마운트해 소리까지 끊는다 */
export function TrailerModal({ videoId, title, onClose }: TrailerModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 30);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="trailer-backdrop"
      role="presentation"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="trailer-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${title} 공식 예고편`}
      >
        <div className="trailer-modal-head">
          <div className="trailer-modal-heading">
            <span className="trailer-modal-eyebrow">
              <PlayIcon className="trailer-modal-eyebrow-icon" />
              공식 예고편
            </span>
            <h3 className="trailer-modal-title">{title}</h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="trailer-modal-close"
            aria-label="예고편 닫기"
            onClick={onClose}
          >
            <CloseIcon className="trailer-modal-close-icon" />
          </button>
        </div>
        <div className="trailer-modal-frame">
          <iframe
            key={videoId}
            className="trailer-modal-iframe"
            src={trailerModalUrl(videoId)}
            title={`${title} 공식 예고편`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      </div>
    </div>,
    document.body
  );
}

type TrailerButtonProps = {
  videoId: string;
  movieTitle: string;
  /** poster: 포스터 위 작은 알약 / row: 감독 카드 하단 컨트롤 줄 */
  place?: "poster" | "row";
  /** 버튼 글자 (기본 "예고편") — 영화 상세에서는 "공식 예고편 보기" */
  label?: string;
};

/** `▶ 예고편` 버튼 — 누르면 body 포털 모달을 열고, 닫으면 iframe 을 제거한다 */
export function TrailerButton({
  videoId,
  movieTitle,
  place = "row",
  label = "예고편",
}: TrailerButtonProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={`trailer-btn trailer-btn-${place}`}
        aria-label={`${movieTitle} 공식 예고편 보기`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setOpen(true);
        }}
      >
        <PlayIcon className="trailer-btn-icon" />
        <span>{label}</span>
      </button>
      {open && (
        <TrailerModal
          videoId={videoId}
          title={movieTitle}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

type TrailerHoverAreaProps = {
  videoId?: string;
  className?: string;
  children: ReactNode;
};

/**
 * 포스터 영역을 감싸 데스크톱(마우스)에서만 0.8초 호버 → 최대 30초 음소거 미리보기를 띄운다.
 * - `@media (hover: hover) and (pointer: fine)` 환경 + pointerType==="mouse" 일 때만 동작
 * - 마우스를 올린 순간부터 실제 영상이 뜨기 전(ready)까지 포스터 위에 `예고편 재생` 표시(슬레이트·대기 링)를
 *   보여 주고, iframe 이 `.is-ready` 로 페이드인하면 그 표시는 즉시 사라진다(2026-12-23 윤 요청)
 * - 미리보기는 포스터 7:10 프레임을 cover 로 꽉 채우고(레터박스 없음), `pointer-events: none` 이라
 *   별점·한줄평·본 영화 클릭을 가리지 않는다
 * - iframe 은 opacity 0 으로 마운트해 백그라운드로 로딩·자동재생을 시작하고,
 *   onLoad 뒤 1.2초(또는 마운트 후 4초)에 `.is-ready` 를 붙여 부드럽게 페이드인한다
 * - 마우스가 떠나거나 안쪽 버튼을 누르는 순간 타이머를 지우고 iframe 을 즉시 제거한다
 * - 30초가 지나면 자동으로 내려 포스터를 복원한다
 */
export function TrailerHoverArea({
  videoId,
  className = "",
  children,
}: TrailerHoverAreaProps) {
  const [previewing, setPreviewing] = useState(false);
  const [ready, setReady] = useState(false);
  /** 마우스가 포스터 위에 있고 아직 영상이 뜨기 전 — 슬레이트 호버 표시를 띄운다 */
  const [hinting, setHinting] = useState(false);
  const delayRef = useRef<number | null>(null);
  const stopRef = useRef<number | null>(null);
  const fadeRef = useRef<number | null>(null);
  const fallbackRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (delayRef.current !== null) {
      window.clearTimeout(delayRef.current);
      delayRef.current = null;
    }
    if (stopRef.current !== null) {
      window.clearTimeout(stopRef.current);
      stopRef.current = null;
    }
    if (fadeRef.current !== null) {
      window.clearTimeout(fadeRef.current);
      fadeRef.current = null;
    }
    if (fallbackRef.current !== null) {
      window.clearTimeout(fallbackRef.current);
      fallbackRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    clearTimers();
    setPreviewing(false);
    setReady(false);
    setHinting(false);
  }, [clearTimers]);

  /** iframe onLoad → 1.2초 뒤 페이드인 (이미 예약됐거나 안전 타이머로 준비되면 무시) */
  const handleIframeLoad = useCallback(() => {
    if (fadeRef.current !== null) return;
    fadeRef.current = window.setTimeout(() => {
      fadeRef.current = null;
      if (fallbackRef.current !== null) {
        window.clearTimeout(fallbackRef.current);
        fallbackRef.current = null;
      }
      setReady(true);
    }, FADE_IN_DELAY_MS);
  }, []);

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
    setReady(false);
    // 예고편이 있는 포스터에 마우스를 올리면 곧바로 슬레이트 표시 (영상이 뜨면 ready → 표시 사라짐)
    setHinting(true);
    delayRef.current = window.setTimeout(() => {
      delayRef.current = null;
      setReady(false);
      setPreviewing(true);
      fallbackRef.current = window.setTimeout(() => {
        fallbackRef.current = null;
        setReady(true);
      }, FADE_IN_FALLBACK_MS);
      stopRef.current = window.setTimeout(() => {
        stopRef.current = null;
        setPreviewing(false);
        setReady(false);
        // 30초 미리보기가 끝나면 마우스가 아직 위에 있어도 표시를 다시 띄우지 않는다
        setHinting(false);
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
      {videoId && hinting && !ready && (
        <span className="trailer-hint" aria-hidden="true">
          <span className="trailer-hint-badge">
            <svg
              className="trailer-hint-ring"
              viewBox="0 0 60 60"
              aria-hidden="true"
            >
              <circle
                className="trailer-hint-ring-track"
                cx="30"
                cy="30"
                r="27"
              />
              <circle
                className="trailer-hint-ring-progress"
                cx="30"
                cy="30"
                r="27"
              />
            </svg>
            <svg
              className="trailer-hint-slate"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect
                className="trailer-hint-slate-board"
                x="3.5"
                y="11"
                width="17"
                height="9.5"
                rx="1.4"
              />
              <path
                className="trailer-hint-slate-play"
                d="M10.6 13.3 15.1 15.75 10.6 18.2z"
              />
              <g className="trailer-hint-slate-stick">
                <rect
                  className="trailer-hint-slate-stick-bar"
                  x="3.5"
                  y="7.2"
                  width="17"
                  height="3.2"
                  rx="0.7"
                />
                <path
                  className="trailer-hint-slate-stripe"
                  d="M5.2 7.2h1.3l-0.9 3.2H4.3zM9 7.2h1.3l-0.9 3.2H8.1zM12.8 7.2h1.3l-0.9 3.2h-1.3zM16.6 7.2h1.3l-0.9 3.2h-1.3z"
                />
              </g>
            </svg>
          </span>
          <span className="trailer-hint-label">잠시 후 예고편 재생</span>
        </span>
      )}
      {videoId && previewing && (
        <div className="trailer-preview" aria-hidden="true">
          <iframe
            key={videoId}
            className={`trailer-preview-iframe${ready ? " is-ready" : ""}`}
            src={trailerPreviewUrl(videoId)}
            title=""
            tabIndex={-1}
            allow="autoplay; encrypted-media"
            onLoad={handleIframeLoad}
          />
        </div>
      )}
    </div>
  );
}
