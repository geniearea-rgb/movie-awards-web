"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useT } from "@/lib/i18n";
import { CloseIcon, PlayIcon, VolumeOffIcon, VolumeOnIcon } from "./icons";

/** 0.8초 이상 머물렀을 때만 미리보기 iframe 을 띄운다 (스쳐 지나가는 호버는 iframe 0개) */
const HOVER_DELAY_MS = 800;
/** 미리보기는 최대 30초까지 재생하고 스스로 내려 포스터를 복원한다 (마우스를 떼면 그 전에 즉시 종료) */
const PREVIEW_DURATION_MS = 30_000;
const PREVIEW_START_SECONDS = 10;
/** YouTube 재생(PLAYING)이 시작된 뒤 이만큼은 iframe 을 opacity 0 으로 더 숨긴다 —
 *  재생 시작 직후 YouTube 가 중앙에 띄우는 ◀ ❚❚ ▶(이전·일시정지·다음) 오버레이·상단 제목·더보기가
 *  자동으로 사라질 때까지의 시간을 넉넉히 덮은 뒤에 드러낸다.
 *  실측(2026-12-23 Chrome·Windows): 재생 시작 +3.2초까지 ◀ ❚❚ ▶ 가 보이고 +4.0초에는 사라져 있었다
 *  → 2026-12-23 윤 요청으로 홀드를 4.6초 → 3.9초로 단축(그 직전 0.4초 도트 그리드 페이드아웃) 뒤
 *  1000ms 페이드인한다 */
const PLAYING_HOLD_MS = 3_900;
/** 페이드인 직전 이만큼 먼저 도트 그리드를 부드럽게 사라지게 한다 (배경은 순흑 유지) */
const PRE_FADE_MS = 400;
/** iframe onLoad 뒤 이 시간 안에 YouTube IFrame API 상태 메시지가 오지 않으면
 *  재생이 시작된 것으로 보고 PLAYING_HOLD_MS 타이머를 건다 (API 메시지 미수신 대비) */
const LOAD_GUESS_DELAY_MS = 900;
/** onLoad 이벤트가 끝내 오지 않아도 마운트 후 이 시간이 지나면 페이드인 (안전 타이머 — 800+900+3900 초과) */
const FADE_IN_FALLBACK_MS = 8_000;
/** YouTube 위젯(IFrame API)에 listening 을 보냈는데 응답이 없을 때 한 번 더 보내는 간격 */
const LISTEN_RETRY_MS = 400;
/** PLAYING(1) 확인 뒤 CC 자막 모듈을 한 번 더 내려 보는 지연 — captions 모듈이 늦게 로드되는 경우 대비 */
const CAPTIONS_RECHECK_MS = 450;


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
 * - `enablejsapi=1` 로 YouTube IFrame API 위젯 메시지(postMessage)를 받아 PLAYING·버퍼링·일시정지를
 *   감지한다 — 재생이 시작(PLAYING)된 뒤에도 초기 ◀ ❚❚ ▶ 버튼이 사라질 때까지 iframe 을 숨겨 두고
 *   페이드인하며, 버퍼링·일시정지로 돌아가면 즉시 다시 숨긴다
 */
export function trailerPreviewUrl(videoId: string, origin?: string): string {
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
    enablejsapi: "1",
    // 2026-12-23 윤 요청: 미리보기에서 YouTube CC 자막이 뜨지 않도록 명시 (0 = 끔)
    cc_load_policy: "0",
  });
  if (origin) params.set("origin", origin);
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
  const t = useT();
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
        aria-label={t("{title} 공식 예고편", { title })}
      >
        <div className="trailer-modal-head">
          <div className="trailer-modal-heading">
            <span className="trailer-modal-eyebrow">
              <PlayIcon className="trailer-modal-eyebrow-icon" />
              {t("공식 예고편")}
            </span>
            <h3 className="trailer-modal-title">{title}</h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="trailer-modal-close"
            aria-label={t("예고편 닫기")}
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
            title={t("{title} 공식 예고편", { title })}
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
  label,
}: TrailerButtonProps) {
  const [open, setOpen] = useState(false);
  const t = useT();
  return (
    <>
      <button
        type="button"
        className={`trailer-btn trailer-btn-${place}`}
        aria-label={t("{title} 공식 예고편 보기", { title: movieTitle })}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setOpen(true);
        }}
      >
        <PlayIcon className="trailer-btn-icon" />
        <span>{label ?? t("예고편")}</span>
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

/** 2026-12-28 윤 요청 — 포스터 하단 컨트롤(별점·한줄평·안 본 영화 bar) 위에서는 미리보기를 띄우지 않는다.
 *  `closest()` 로 잡히는 컨트롤 컨테이너 + 그 바 전체 영역(버튼 사이 빈틈 포함)을 hover 제외 구역으로 본다 */
const NO_TRAILER_HOVER_SELECTOR = ".poster-bottom, [data-no-trailer-hover]";

/** 예고편 호버 암전 위에 뜨는 미니멀 화이트 도트 그리드 (2026-12-23 윤 요청 — 슬레이트 뱃지 대체).
 *  6열 × 9행 = 54개 점. 각 점의 종류(파동/반짝임)·딜레이·길이·크기·기본 투명도는
 *  결정론적 해시로 모듈 로드 때 한 번만 계산한다 — SSR 과 hydration 결과가 같고 다시 그려도 변하지 않는다.
 *  순수 CSS 애니메이션이며 이미지·Canvas·네트워크 요청은 없다 */
const DOT_COLS = 6;
const DOT_ROWS = 9;
const DOT_COUNT = DOT_COLS * DOT_ROWS;

/** index 와 salt 로부터 0~1 사이의 고정된 난수 — 언제 실행해도 같은 값이 나온다 */
function dotRand(i: number, salt: number): number {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

type HintDot = {
  /** wave: 중앙에서 바깥으로 번지는 파동 / twinkle: 제각각 반짝임 */
  kind: "wave" | "twinkle";
  delay: number;
  duration: number;
  /** 점 크기 배수 (0.8~1.25) */
  size: number;
  /** prefers-reduced-motion 정적 패턴에서 쓰는 기본 투명도 */
  baseOpacity: number;
};

const HINT_DOTS: HintDot[] = Array.from({ length: DOT_COUNT }, (_, i) => {
  const col = i % DOT_COLS;
  const row = Math.floor(i / DOT_COLS);
  const dx = col - (DOT_COLS - 1) / 2;
  const dy = row - (DOT_ROWS - 1) / 2;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const baseOpacity = 0.3 + dotRand(i, 5) * 0.65;
  // 약 40% 는 파동, 나머지 60% 는 제각각 반짝임
  if (dotRand(i, 1) < 0.4) {
    return {
      kind: "wave",
      // 중앙 점일수록 먼저, 바깥 점일수록 조금씩 늦게 — ripple 이 퍼지는 모양
      delay: dist * 0.11 + dotRand(i, 2) * 0.2,
      duration: 1.9 + dotRand(i, 3) * 0.5,
      size: 0.85 + dotRand(i, 4) * 0.3,
      baseOpacity,
    };
  }
  return {
    kind: "twinkle",
    delay: dotRand(i, 2) * 1.8,
    duration: 1.15 + dotRand(i, 3) * 1.5,
    size: 0.8 + dotRand(i, 4) * 0.45,
    baseOpacity,
  };
});

/**
 * 포스터 영역을 감싸 데스크톱(마우스)에서만 0.8초 호버 → 최대 30초 음소거 미리보기를 띄운다.
 * - `@media (hover: hover) and (pointer: fine)` 환경 + pointerType==="mouse" 일 때만 동작
 * - 호버 → 1.0초 암전(2026-12-23 윤 요청): 마우스를 올린 순간 `.trailer-preview` 레이어가 포스터 위에
 *   마운트되고 배경 스크림이 transparent → `#000000`(rgba(0,0,0,1)) 으로 `1000ms ease` 동안 어두워진다.
 *   그 위(z-index 5)에 미니멀 화이트 도트 그리드(`.trailer-hint` 6×9)가 보인다.
 * - iframe 은 `hover + 800ms` 에 뒤에서 마운트되어 opacity 0 인 채로 음소거 자동재생을 시작한다
 * - 시네마틱 페이드인: YouTube iframe 이 재생 시작 직후 중앙에 띄우는 `◀ ❚❚ ▶` 오버레이·상단 제목은
 *   cross-origin iframe 안이라 CSS 로 지울 수 없다. 그래서 YouTube IFrame API 상태 메시지로
 *   PLAYING(재생 중)을 확인한 뒤에도 `PLAYING_HOLD_MS`(3.9초) 동안 순흑 + 도트 그리드를 유지하다가 —
 *   그 직전 `PRE_FADE_MS`(0.4초) 동안 도트 그리드를 부드럽게 사라지게 한 뒤 — `.is-ready` 를 붙여
 *   순흑 위에서 iframe 을 `1000ms ease` 로 페이드인한다(opacity 0 → 1).
 *   버퍼링·일시정지·종료 상태로 돌아가는 즉시 다시 숨긴다(opacity 0, transition 없음) — 순흑 + 도트 그리드로 복귀.
 *   API 상태 메시지가 끝내 오지 않으면 onLoad 뒤 0.9초에 PLAYING 으로 간주해 같은 타이머를 걸고,
 *   onLoad 마저 오지 않으면 마운트 후 8초에 안전하게 드러낸다
 * - 마우스가 떠나거나 안쪽 버튼을 누르는 순간 타이머를 지우고 iframe 을 즉시 제거한다
 * - 30초가 지나면 자동으로 내려 포스터를 복원한다
 */
export function TrailerHoverArea({
  videoId,
  className = "",
  children,
}: TrailerHoverAreaProps) {
  const t = useT();
  /** 포스터 위 `.trailer-preview` 레이어 마운트 — 마우스를 올린 순간부터(암전 스크림 1.0초 ease) */
  const [previewing, setPreviewing] = useState(false);
  /** `hover + 800ms` 뒤 YouTube iframe 마운트 — 뒤에서 음소거 자동재생 시작(스쳐 지나가는 호버는 iframe 0개) */
  const [iframeOn, setIframeOn] = useState(false);
  const [ready, setReady] = useState(false);
  /** 페이드인 직전 0.4초 — 도트 그리드를 부드럽게 사라지게 한다 (순흑 배경은 유지) */
  const [fading, setFading] = useState(false);
  /** 마우스가 포스터 위에 있고 아직 영상이 드러나기 전 — 도트 그리드 호버 표시를 띄운다 */
  const [hinting, setHinting] = useState(false);
  /** `origin=` 파라미터용 — SSR 과 hydration 결과가 같도록 마운트 후에 채운다 */
  const [origin, setOrigin] = useState<string | null>(null);
  /** 미리보기 소리 — 기본은 음소거(true). 우측 하단 스피커 버튼을 누르면 iframe 을 새로 붙이지 않고
   *  YouTube IFrame API postMessage(unMute·setVolume) 로 소리만 켠다. 마우스가 떠나거나 30초가
   *  지나 미리보기가 끝나면 다시 음소거(true)로 돌아간다 */
  const [muted, setMuted] = useState(true);

  const delayRef = useRef<number | null>(null);
  const stopRef = useRef<number | null>(null);
  /** 호버 미리보기가 지금 활성인지 — pointermove 가 반복돼도 중복 시작하지 않게 막는다 */
  const hoverActiveRef = useRef(false);
  /** 호버 wrapper 루트 — 하단 컨트롤 bar 의 bounding rect 판정용 */
  const rootRef = useRef<HTMLDivElement | null>(null);
  /** PLAYING 확인 뒤 페이드인(ready) 타이머 */
  const fadeRef = useRef<number | null>(null);
  /** 페이드인 직전 스크림 다크닝 타이머 */
  const preFadeRef = useRef<number | null>(null);
  /** onLoad 미도착 안전 타이머 */
  const fallbackRef = useRef<number | null>(null);
  /** onLoad 뒤 API 무응답 시 PLAYING 으로 간주하는 타이머 */
  const guessRef = useRef<number | null>(null);
  /** listening 메시지 재전송 타이머 */
  const listenRetryRef = useRef<number | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  /** YouTube 위젯이 아무 메시지라도 응답했는지 */
  const apiRespondedRef = useRef(false);
  /** YouTube 위젯이 실제 재생 상태(playerState)를 알려 줬는지 */
  const stateSeenRef = useRef(false);
  /** 직전에 받은 YouTube 재생 상태 — PLAYING(1) 으로 전환되는 순간을 잡는다 */
  const lastStateRef = useRef<number | null>(null);
  /** PLAYING 뒤 CC 자막 재확인 타이머 */
  const captionRecheckRef = useRef<number | null>(null);
  /** 'hidden' 대기 · 'pending' PLAYING 후 페이드인 예약 · 'shown' 드러 내는 중/드러남 */
  const phaseRef = useRef<"hidden" | "pending" | "shown">("hidden");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const clearRevealTimers = useCallback(() => {
    if (preFadeRef.current !== null) {
      window.clearTimeout(preFadeRef.current);
      preFadeRef.current = null;
    }
    if (fadeRef.current !== null) {
      window.clearTimeout(fadeRef.current);
      fadeRef.current = null;
    }
    if (guessRef.current !== null) {
      window.clearTimeout(guessRef.current);
      guessRef.current = null;
    }
  }, []);

  const clearTimers = useCallback(() => {
    if (delayRef.current !== null) {
      window.clearTimeout(delayRef.current);
      delayRef.current = null;
    }
    if (stopRef.current !== null) {
      window.clearTimeout(stopRef.current);
      stopRef.current = null;
    }
    if (fallbackRef.current !== null) {
      window.clearTimeout(fallbackRef.current);
      fallbackRef.current = null;
    }
    if (listenRetryRef.current !== null) {
      window.clearTimeout(listenRetryRef.current);
      listenRetryRef.current = null;
    }
    if (captionRecheckRef.current !== null) {
      window.clearTimeout(captionRecheckRef.current);
      captionRecheckRef.current = null;
    }
    clearRevealTimers();
  }, [clearRevealTimers]);

  /** 버퍼링·일시정지·종료로 돌아가는 즉시 숨긴다 (CSS: `.is-ready` 가 빠지면 transition 없이 opacity 0 → 순흑+도트 그리드) */
  const hideNow = useCallback(() => {
    clearRevealTimers();
    phaseRef.current = "hidden";
    setFading(false);
    setReady(false);
  }, [clearRevealTimers]);

  /** YouTube IFrame API 위젯에 명령(mute·unMute·setVolume 등)을 보낸다 — iframe 은 그대로 둔다 */
  const postPlayerCommand = useCallback((func: string, args: unknown[] = []) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "*"
    );
  }, []);

  /** YouTube CC 자막을 끈다 — 2026-12-23 윤 요청: 미리보기(음소거 자동재생) 중
   *  검은 박스 흰 글씨 자막이 뜨지 않도록 iframe URL 의 cc_load_policy=0 과 함께 보조 호출.
   *  captions 모듈은 onReady 직후에는 아직 없을 수 있어 onReady·onApiChange·PLAYING 전환·드러내기 직전마다
   *  다시 호출한다(unloadModule + track 비우기). (영상에 구워진 하드코딩 자막은 막을 수 없다) */
  const disablePreviewCaptions = useCallback(() => {
    postPlayerCommand("unloadModule", ["captions"]);
    postPlayerCommand("unloadModule", ["cc"]);
    postPlayerCommand("setOption", ["captions", "track", {}]);
    postPlayerCommand("setOption", ["cc", "track", {}]);
  }, [postPlayerCommand]);

  /** PLAYING 확인 뒤 delayMs(기본 PLAYING_HOLD_MS)만큼 더 숨겨 두었다가 — 직전 PRE_FADE_MS 동안
   *  도트 그리드를 페이드아웃한 뒤 — .is-ready 로 1000ms 페이드인한다. 이미 예약·표시 상태면 무시 */
  const scheduleReveal = useCallback(
    (delayMs: number) => {
      if (phaseRef.current !== "hidden") return;
      phaseRef.current = "pending";
      disablePreviewCaptions();
      if (guessRef.current !== null) {
        window.clearTimeout(guessRef.current);
        guessRef.current = null;
      }
      if (fallbackRef.current !== null) {
        window.clearTimeout(fallbackRef.current);
        fallbackRef.current = null;
      }
      preFadeRef.current = window.setTimeout(
        () => {
          preFadeRef.current = null;
          disablePreviewCaptions();
          setFading(true);
        },
        Math.max(0, delayMs - PRE_FADE_MS)
      );
      fadeRef.current = window.setTimeout(() => {
        fadeRef.current = null;
        disablePreviewCaptions();
        phaseRef.current = "shown";
        setFading(false);
        setReady(true);
      }, delayMs);
    },
    [disablePreviewCaptions]
  );

  const stop = useCallback(() => {
    hoverActiveRef.current = false;
    clearTimers();
    phaseRef.current = "hidden";
    apiRespondedRef.current = false;
    stateSeenRef.current = false;
    lastStateRef.current = null;
    setPreviewing(false);
    setIframeOn(false);
    setReady(false);
    setFading(false);
    setHinting(false);
    setMuted(true);
  }, [clearTimers]);

  /** YouTube IFrame API 위젯에 listening 을 알린다 (onStateChange·infoDelivery 수신 시작) */
  const postListening = useCallback(() => {
    const frame = iframeRef.current;
    if (!frame?.contentWindow) return;
    frame.contentWindow.postMessage(
      JSON.stringify({
        event: "listening",
        id: `trailer-preview-${videoId}`,
        channel: "widget",
      }),
      "*"
    );
  }, [videoId]);

  /** 우측 하단 스피커 버튼 — 기본 꺼짐(음소거) ↔ 켜짐. 클릭이 카드 링크 이동·미리보기 종료로
   *  새지 않도록 preventDefault·stopPropagation 을 여기서 처리한다 */
  const togglePreviewSound = useCallback(
    (event: ReactMouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();
      const nextMuted = !muted;
      if (nextMuted) {
        postPlayerCommand("mute");
      } else {
        postPlayerCommand("unMute");
        postPlayerCommand("setVolume", [100]);
      }
      setMuted(nextMuted);
    },
    [muted, postPlayerCommand]
  );

  /** iframe onLoad — 위젯 상태 메시지를 기다리다, 아무 응답이 없으면 0.9초 뒤 PLAYING 으로 간주 */
  const handleIframeLoad = useCallback(() => {
    apiRespondedRef.current = false;
    stateSeenRef.current = false;
    lastStateRef.current = null;
    if (fallbackRef.current !== null) {
      window.clearTimeout(fallbackRef.current);
      fallbackRef.current = null;
    }
    postListening();
    listenRetryRef.current = window.setTimeout(() => {
      listenRetryRef.current = null;
      if (!apiRespondedRef.current) postListening();
    }, LISTEN_RETRY_MS);
    guessRef.current = window.setTimeout(() => {
      guessRef.current = null;
      if (!stateSeenRef.current) scheduleReveal(PLAYING_HOLD_MS);
    }, LOAD_GUESS_DELAY_MS);
  }, [postListening, scheduleReveal]);

  /** YouTube 위젯 메시지 수신 — PLAYING(1) 이면 페이드인 예약, 버퍼링(3)·일시정지(2)·종료(0)면 즉시 숨김 */
  useEffect(() => {
    if (!previewing) return;
    const onMessage = (event: MessageEvent) => {
      if (
        event.origin !== "https://www.youtube-nocookie.com" &&
        event.origin !== "https://www.youtube.com"
      ) {
        return;
      }
      const frame = iframeRef.current;
      if (!frame || event.source !== frame.contentWindow) return;
      let payload: unknown = event.data;
      if (typeof payload === "string") {
        try {
          payload = JSON.parse(payload);
        } catch {
          return;
        }
      }
      if (!payload || typeof payload !== "object") return;
      const message = payload as { event?: unknown; info?: unknown };
      if (message.event === "onReady") {
        apiRespondedRef.current = true;
        // captions 모듈이 아직 초기화되기 전일 수 있으므로 여기서 잠그지 않고 매번 다시 내려 보낸다
        disablePreviewCaptions();
        return;
      }
      if (message.event === "onApiChange") {
        // YouTube 가 captions 등 모듈을 뒤늦게 로드한 순간 — 이때 다시 내려 보낸다
        apiRespondedRef.current = true;
        disablePreviewCaptions();
        return;
      }
      if (message.event === "onError") {
        // 임베드 불가·삭제된 영상 등 — 영원히 숨김 상태로 두지 않고 짧게 페이드인해 안내를 보여 준다
        apiRespondedRef.current = true;
        scheduleReveal(600);
        return;
      }
      let state: number | null = null;
      if (message.event === "onStateChange" && typeof message.info === "number") {
        state = message.info;
      } else if (
        (message.event === "infoDelivery" ||
          message.event === "initialDelivery") &&
        message.info &&
        typeof message.info === "object"
      ) {
        const playerState = (message.info as { playerState?: unknown })
          .playerState;
        if (typeof playerState === "number") state = playerState;
      }
      if (state === null) return;
      apiRespondedRef.current = true;
      const prevState = lastStateRef.current;
      lastStateRef.current = state;
      if (state === 1) {
        // PLAYING — 재생 시작. 초기 ◀ ❚❚ ▶ 버튼이 사라질 때까지 PLAYING_HOLD_MS(3.9초) 더 숨긴 뒤 드러낸다
        stateSeenRef.current = true;
        if (prevState !== 1) {
          disablePreviewCaptions();
          // captions 모듈이 재생 시작 뒤에 늦게 붙는 경우까지 한 번 더 내려 보낸다
          if (captionRecheckRef.current !== null) {
            window.clearTimeout(captionRecheckRef.current);
          }
          captionRecheckRef.current = window.setTimeout(() => {
            captionRecheckRef.current = null;
            if (iframeRef.current?.contentWindow) disablePreviewCaptions();
          }, CAPTIONS_RECHECK_MS);
        }
        scheduleReveal(PLAYING_HOLD_MS);
      } else if (
        state === 2 ||
        state === 3 ||
        state === 0 ||
        state === -1 ||
        state === 5
      ) {
        // 일시정지(2)·버퍼링(3)·종료(0)·미시작(-1)·큐 대기(5) → 버튼이 다시 뜨므로 즉시 숨김
        if (stateSeenRef.current || state === 2 || state === 3) {
          stateSeenRef.current = true;
          hideNow();
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [previewing, scheduleReveal, hideNow, disablePreviewCaptions]);

  useEffect(() => stop, [stop, videoId]);

  /** 포인터가 포스터 하단 컨트롤(별점·한줄평·안 본 영화) 영역 안에 있는지 —
   *  버튼 위(closest) 또는 컨트롤 bar 의 사각형 안(버튼 사이 빈틈 포함)이면 true */
  const isPointerOnControls = useCallback(
    (target: EventTarget | null, clientX: number, clientY: number) => {
      if (target instanceof Element && target.closest(NO_TRAILER_HOVER_SELECTOR)) {
        return true;
      }
      const bars = rootRef.current?.querySelectorAll(NO_TRAILER_HOVER_SELECTOR);
      if (bars) {
        for (const bar of Array.from(bars)) {
          const r = bar.getBoundingClientRect();
          if (
            r.width > 0 &&
            r.height > 0 &&
            clientX >= r.left &&
            clientX <= r.right &&
            clientY >= r.top &&
            clientY <= r.bottom
          ) {
            return true;
          }
        }
      }
      return false;
    },
    []
  );

  /** 마우스 호버 미리보기 시작 — 기존 handlePointerEnter 본문 그대로 */
  const startHover = useCallback(() => {
    if (!videoId) return;
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    hoverActiveRef.current = true;
    clearTimers();
    phaseRef.current = "hidden";
    apiRespondedRef.current = false;
    stateSeenRef.current = false;
    lastStateRef.current = null;
    setIframeOn(false);
    setReady(false);
    setFading(false);
    setMuted(true);
    // 예고편이 있는 포스터에 마우스를 올리면 곧바로 암전 레이어(.trailer-preview, 1.0초 ease → #000000)와
    // 그 위 도트 그리드를 띄운다 (영상이 드러나면 ready → 도트 그리드 제거)
    setPreviewing(true);
    setHinting(true);
    delayRef.current = window.setTimeout(() => {
      delayRef.current = null;
      setReady(false);
      setFading(false);
      // hover + 800ms — 이때부터 YouTube iframe 이 뒤에서 음소거 자동재생을 시작한다
      setIframeOn(true);
      // onLoad 마저 끝내 오지 않을 때의 안전 타이머 — 영상 없이 8초가 지나도 포스터가 덮이지 않게 드러낸다
      fallbackRef.current = window.setTimeout(() => {
        fallbackRef.current = null;
        if (phaseRef.current === "hidden") {
          phaseRef.current = "shown";
          setFading(false);
          setReady(true);
        }
      }, FADE_IN_FALLBACK_MS);
      stopRef.current = window.setTimeout(() => {
        stopRef.current = null;
        hoverActiveRef.current = false;
        setPreviewing(false);
        setIframeOn(false);
        setReady(false);
        setFading(false);
        phaseRef.current = "hidden";
        setMuted(true);
        // 30초 미리보기가 끝나면 마우스가 아직 위에 있어도 표시를 다시 띄우지 않는다
        setHinting(false);
      }, PREVIEW_DURATION_MS);
    }, HOVER_DELAY_MS);
  }, [videoId, clearTimers]);

  const handlePointerEnter = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!videoId || event.pointerType !== "mouse") return;
    // 2026-12-28 윤 요청: 하단 컨트롤(별점·한줄평·안 본 영화) 위로 바로 들어오면 미리보기를 시작하지 않는다
    if (isPointerOnControls(event.target, event.clientX, event.clientY)) return;
    startHover();
  };

  /** 포인터가 포스터 ↔ 하단 컨트롤 사이를 오갈 때 —
   *  컨트롤 위로 가면 미리보기 종료, 다시 포스터로 돌아오면 새로 시작.
   *  소리 토글 버튼(.trailer-preview-sound, 우측 상단)은 컨트롤이 아니므로 미리보기가 유지된다 */
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!videoId || event.pointerType !== "mouse") return;
    const onControls = isPointerOnControls(
      event.target,
      event.clientX,
      event.clientY
    );
    if (onControls) {
      if (hoverActiveRef.current) stop();
      return;
    }
    if (!hoverActiveRef.current) startHover();
  };

  return (
    <div
      ref={rootRef}
      className={className}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={stop}
      onPointerDown={stop}
    >
      {children}
      {videoId && hinting && !ready && (
        <span
          className={`trailer-hint${fading ? " is-out" : ""}`}
          aria-hidden="true"
        >
          <span className="trailer-dot-grid">
            {HINT_DOTS.map((dot, i) => (
              <span
                key={i}
                className={`trailer-dot-grid-dot is-${dot.kind}`}
                style={
                  {
                    "--d": `${dot.delay.toFixed(2)}s`,
                    "--t": `${dot.duration.toFixed(2)}s`,
                    "--k": dot.size.toFixed(2),
                    "--o": dot.baseOpacity.toFixed(2),
                  } as CSSProperties
                }
              />
            ))}
          </span>
        </span>
      )}
      {videoId && previewing && (
        <div
          className={`trailer-preview${ready ? " is-ready" : ""}`}
          aria-hidden="true"
        >
          {iframeOn && (
            <iframe
              ref={iframeRef}
              key={videoId}
              className={`trailer-preview-iframe${ready ? " is-ready" : ""}`}
              src={trailerPreviewUrl(videoId, origin ?? undefined)}
              title=""
              tabIndex={-1}
              allow="autoplay; encrypted-media"
              onLoad={handleIframeLoad}
            />
          )}
        </div>
      )}
      {videoId && previewing && ready && (
        <button
          type="button"
          className={`trailer-preview-sound${muted ? "" : " is-on"}`}
          aria-label={muted ? t("소리 켜기") : t("소리 끄기")}
          aria-pressed={!muted}
          title={muted ? t("소리 켜기") : t("소리 끄기")}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={togglePreviewSound}
        >
          {muted ? (
            <VolumeOffIcon className="trailer-preview-sound-icon" />
          ) : (
            <VolumeOnIcon className="trailer-preview-sound-icon" />
          )}
        </button>
      )}
    </div>
  );
}
