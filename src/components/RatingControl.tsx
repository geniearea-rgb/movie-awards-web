"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useT } from "@/lib/i18n";
import { StarIcon } from "./icons";

type Props = {
  movieId: string;
  movieTitle: string;
  /** 1~5, 없으면 미평가(0) */
  rating?: number;
  onRate: (movieId: string, rating: number) => void;
  /** poster: 포스터 좌하단 배지 / inline: 목록 카드 안 알약 배지 */
  variant?: "poster" | "inline";
  /** 비로그인 상태면 팝오버를 열지 않고 /login 으로 이동한다 (본 영화 버튼과 같은 규칙) */
  isLoggedIn: boolean;
  busy?: boolean;
};

const OPTIONS = [5, 4, 3, 2, 1, 0];
const POPOVER_WIDTH = 68;
const POPOVER_HEIGHT = 200;

function tier(value: number): "high" | "mid" | "zero" {
  if (value >= 3) return "high";
  if (value >= 1) return "mid";
  return "zero";
}

/**
 * 개인 별점 컨트롤.
 * - 비로그인 상태에서 배지를 누르면 팝오버를 열지 않고 즉시 /login 으로 이동한다.
 * - 배지를 누르면 바로 위(공간이 없으면 아래)에 어두운 반투명 세로 팝오버가 열린다.
 * - 5, 4, 3, 2, 1, 0(해제) 중 선택하면 저장하고 팝오버를 닫는다.
 * - 바깥 영역 클릭 · ESC · 스크롤로 닫힌다.
 * - 팝오버는 body 포털 + position: fixed 로 그려 포스터 overflow 에 잘리지 않는다.
 */
export default function RatingControl({
  movieId,
  movieTitle,
  rating = 0,
  onRate,
  variant = "poster",
  isLoggedIn,
  busy = false,
}: Props) {
  const router = useRouter();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{
    left: number;
    top?: number;
    bottom?: number;
  } | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLButtonElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  const place = useCallback(() => {
    const el = badgeRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const left = Math.min(
      Math.max(8, rect.left),
      Math.max(8, window.innerWidth - POPOVER_WIDTH - 8)
    );
    if (rect.top > POPOVER_HEIGHT + 12) {
      // 배지 바로 위, 배지 아랫변에 맞춰 올린다 (시안과 같은 위쪽 펼침)
      setPos({ left, bottom: window.innerHeight - rect.top + 6 });
    } else {
      setPos({ left, top: rect.bottom + 6 });
    }
  }, []);

  const toggle = () => {
    if (!isLoggedIn) {
      // 비로그인: 팝오버를 열지 않고 본 영화 버튼과 같은 흐름으로 로그인 페이지로 이동
      router.push("/login");
      return;
    }
    if (!open) {
      place();
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (
        rootRef.current?.contains(target) ||
        popRef.current?.contains(target)
      ) {
        return;
      }
      close();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onScroll = (event: Event) => {
      if (
        popRef.current &&
        event.target instanceof Node &&
        popRef.current.contains(event.target)
      ) {
        return;
      }
      close();
    };
    const onResize = () => close();

    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  const shown = rating > 0 ? rating : 0;

  return (
    <div
      ref={rootRef}
      className={`rating-control rating-control-${variant}`}
      onClick={(event) => event.stopPropagation()}
    >
      <button
        ref={badgeRef}
        type="button"
        className={`rating-badge${rating > 0 ? " rated" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("{title} 내 별점 {n}점. 별점 선택", {
          title: movieTitle,
          n: shown,
        })}
        disabled={busy}
        onClick={toggle}
      >
        <StarIcon
          className={`rating-badge-star${rating > 0 ? " is-on" : ""}`}
        />
        <span className="rating-badge-num">{shown}</span>
      </button>

      {open &&
        pos &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={popRef}
            className="rating-popover"
            role="listbox"
            aria-label={t("{title} 별점 선택", { title: movieTitle })}
            style={{
              left: pos.left,
              ...(pos.bottom !== undefined
                ? { bottom: pos.bottom }
                : { top: pos.top }),
            }}
          >
            {OPTIONS.map((value) => (
              <button
                key={value}
                type="button"
                role="option"
                aria-selected={value === shown}
                className={`rating-option rating-option-${tier(value)}${
                  value === shown ? " selected" : ""
                }`}
                onClick={(event) => {
                  event.stopPropagation();
                  close();
                  onRate(movieId, value);
                }}
              >
                <StarIcon className="rating-option-star" />
                <span className="rating-option-num">{value}</span>
              </button>
            ))}
          </div>,
          document.body
        )}
    </div>
  );
}
