"use client";

import { useEffect } from "react";
import { IMG_RESET_EVENT } from "./SafePosterImg";

/**
 * iOS Safari 복귀 이미지 되살리기.
 *
 * 아이폰 사파리는 탭을 오래 백그라운드에 두면 메모리 압박으로 디코딩된 이미지를 비워
 * `<img>` 가 파란 `[?]` 로 남는 일이 있다(새로고침하면 다시 보임). 이 컴포넌트는
 * 탭이 다시 보일 때(visibilitychange → visible)와 bfcache 복귀(pageshow.persisted)에
 * 문서의 모든 `<img>` 를 훑어 `complete && naturalWidth === 0` 인 깨진 이미지의 src 를
 * `?resume=timestamp` 로 새로 걸어 브라우저가 다시 가져오게 한다. 이미지마다 최대 2번까지만
 * 되살리고, 그래도 안 되면 `img-resume-dead` 로 숨겨 [?] 가 남지 않게 한다.
 * 정상 로드(load)되면 시도 횟수를 초기화한다.
 */
const RESUME_MAX_ATTEMPTS = 2;
const RESUME_PARAM = "resume";
/** 탭이 보인 직후 한 번에 몰리지 않게 조금씩 시차를 두고 다시 훑는다 */
const RESUME_SCAN_DELAYS_MS = [0, 350, 1200, 2600];
/** 스크롤로 화면에 들어온 이미지도 점검한다 (디바운스) */
const SCROLL_SCAN_DEBOUNCE_MS = 250;

/** 지금 화면(또는 바로 아래·위 ±한 화면)에 들어올 이미지인지 */
function isNearViewport(img: HTMLImageElement): boolean {
  const rect = img.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;
  const margin = window.innerHeight;
  return (
    rect.bottom > -margin &&
    rect.top < window.innerHeight + margin &&
    rect.right > -margin &&
    rect.left < window.innerWidth + margin
  );
}

function resumedSrc(src: string, stamp: number): string | null {
  try {
    const url = new URL(src, window.location.href);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    url.searchParams.set(RESUME_PARAM, String(stamp));
    return url.origin === window.location.origin
      ? `${url.pathname}${url.search}${url.hash}`
      : url.href;
  } catch {
    return null;
  }
}

export default function ResumeImageRecovery() {
  useEffect(() => {
    /** img 요소별 되살리기 시도 횟수 (DOM 이 사라지면 함께 정리됨) */
    const attempts = new WeakMap<HTMLImageElement, number>();
    let timers: number[] = [];
    let scrollTimer: number | null = null;

    const clearTimers = () => {
      for (const id of timers) window.clearTimeout(id);
      timers = [];
    };

    const scan = () => {
      if (document.visibilityState !== "visible") return;
      const now = Date.now();
      const images = document.querySelectorAll<HTMLImageElement>("img");
      for (const img of images) {
        if (!img.getAttribute("src")) continue;
        // 정상 이미지(로드 완료·로드 중)는 건드리지 않는다
        if (!img.complete || img.naturalWidth > 0) continue;
        // 화면 밖 이미지는 건드리지 않는다 (화면에 들어오면 스크롤 점검에서 다시 본다)
        if (!isNearViewport(img)) continue;
        const current = img.currentSrc || img.src || "";
        if (
          !current ||
          current.startsWith("data:") ||
          current.startsWith("blob:")
        ) {
          continue;
        }
        const tried = attempts.get(img) ?? 0;
        if (tried >= RESUME_MAX_ATTEMPTS) {
          img.classList.remove("is-broken");
          img.classList.add("img-resume-dead");
          continue;
        }
        const next = resumedSrc(current, now + tried);
        if (!next) continue;
        attempts.set(img, tried + 1);
        img.classList.remove("img-resume-dead");
        img.classList.add("is-broken");
        img.setAttribute("src", next);
        // SafePosterImg·HeroImg 등 리액트 이미지 컴포넌트에 다시 숨김 상태로 전환하라고 알린다
        img.dispatchEvent(new CustomEvent(IMG_RESET_EVENT));
      }
    };

    const scheduleScan = () => {
      clearTimers();
      timers = RESUME_SCAN_DELAYS_MS.map((delay) =>
        window.setTimeout(() => {
          if (document.visibilityState === "visible") scan();
        }, delay)
      );
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") scheduleScan();
    };
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) scheduleScan();
    };
    // 스크롤·리사이즈로 화면에 들어온 깨진 이미지도 잠시 뒤 되살린다
    const onScrollOrResize = () => {
      if (scrollTimer !== null) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrollTimer = null;
        scan();
      }, SCROLL_SCAN_DEBOUNCE_MS);
    };
    // 이미지가 정상 로드되면 시도 횟수를 되돌리고 숨김 클래스를 지운다
    const onLoadCapture = (event: Event) => {
      const target = event.target;
      if (target instanceof HTMLImageElement) {
        attempts.delete(target);
        target.classList.remove("is-broken", "img-resume-dead");
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    document.addEventListener("load", onLoadCapture, true);
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    // 하이드레이션 전에 실패한 이미지가 있으면 마운트 직후 한 번 점검
    scheduleScan();

    return () => {
      clearTimers();
      if (scrollTimer !== null) window.clearTimeout(scrollTimer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("load", onLoadCapture, true);
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  return null;
}
