"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * 전역 상단 진행 바 (App Router).
 * - 내부 링크 클릭 · 뒤로가기/앞으로가기(popstate) · 프로그래매틱 이동(history.pushState)을
 *   감지해 화면 최상단(2.5px)에 #15FF00 네온 그린 진행 바를 즉시 띄운다.
 * - 경로(pathname)·쿼리(searchParams)가 바뀌면 100%까지 채운 뒤 부드럽게 페이드아웃.
 * - 새 탭(target=_blank · 수정키 클릭), 같은 페이지 앵커(#), 외부 링크, 다운로드 링크,
 *   드래그 직후 차단된 클릭(preventDefault + stopPropagation)은 무시한다.
 * - useSearchParams 는 layout.tsx 의 <Suspense fallback={null}> 안에서 렌더한다.
 */

type Phase = "idle" | "running" | "completing" | "fading";

const GROW_DURATION_MS = 2200; // 8% → 90% 까지 완만하게 차오르는 시간
const COMPLETE_MS = 190; // 90% → 100% 채우는 시간
const FADE_MS = 240; // 페이드아웃 시간
const SAFETY_MS = 12000; // 완료 신호가 끝내 오지 않으면 스스로 닫는다

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** 이 클릭이 "다른 페이지로의 내부 이동"인지 판단한다. */
function isInternalPageClick(event: MouseEvent): boolean {
  // 트로피 스트립 드래그 직후처럼 preventDefault + stopPropagation 으로 막힌 클릭은 무시.
  // (Next <Link> 는 정상 클릭에서도 preventDefault 만 호출하고 stopPropagation 은 하지 않는다.)
  if (event.defaultPrevented && event.cancelBubble) return false;
  if (event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;

  const target = event.target instanceof Element ? event.target : null;
  const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!anchor) return false;

  const linkTarget = anchor.getAttribute("target");
  if (linkTarget && linkTarget !== "_self") return false;
  if (anchor.hasAttribute("download")) return false;

  const rawHref = anchor.getAttribute("href");
  if (!rawHref || rawHref.startsWith("#")) return false;

  let url: URL;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return false;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return false;
  if (url.origin !== window.location.origin) return false;

  // 같은 페이지(앵커 포함)로 이동하는 링크는 새 로딩이 아니다
  const here = window.location;
  if (url.pathname === here.pathname && url.search === here.search) return false;

  return true;
}

export default function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname ?? ""}?${searchParams ? searchParams.toString() : ""}`;

  const [phase, setPhase] = useState<Phase>("idle");
  const phaseRef = useRef<Phase>("idle");
  const barRef = useRef<HTMLSpanElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const startedAtRef = useRef(0);
  const timersRef = useRef<number[]>([]);
  const routeKeyRef = useRef(routeKey);

  const setPhaseBoth = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  const stopRaf = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const paint = useCallback((p: number) => {
    if (!barRef.current) return;
    const clamped = Math.max(0, Math.min(1, p));
    barRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
  }, []);

  const tick = useCallback(() => {
    if (phaseRef.current !== "running") return;
    const elapsed = performance.now() - startedAtRef.current;
    const t = Math.min(1, elapsed / GROW_DURATION_MS);
    const eased = 1 - Math.pow(1 - t, 3); // 빠르게 시작해 완만하게 감속
    paint(0.08 + 0.82 * eased);
    rafRef.current = window.requestAnimationFrame(tick);
  }, [paint]);

  const complete = useCallback(() => {
    const current = phaseRef.current;
    if (current === "idle" || current === "completing" || current === "fading") {
      return;
    }
    stopRaf();
    clearTimers();
    setPhaseBoth("completing");
    if (barRef.current) {
      barRef.current.style.transition = `transform ${COMPLETE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      paint(1);
    }
    timersRef.current.push(
      window.setTimeout(() => {
        setPhaseBoth("fading");
        timersRef.current.push(
          window.setTimeout(() => {
            setPhaseBoth("idle");
          }, FADE_MS + 40)
        );
      }, COMPLETE_MS + 60)
    );
  }, [clearTimers, paint, setPhaseBoth, stopRaf]);

  const start = useCallback(() => {
    if (phaseRef.current === "running") return;
    clearTimers();
    stopRaf();
    if (barRef.current) {
      barRef.current.style.transition = "none";
      paint(0.08);
      // 전환 없이 0 → 8% 로 되돌린 뒤 다음 프레임부터 자라게 한다
      void barRef.current.offsetWidth;
    }
    setPhaseBoth("running");
    startedAtRef.current = performance.now();
    if (prefersReducedMotion()) {
      // 움직임 최소화: 자라지 않고 정지된 진행 표시만 보여 준다
      paint(0.9);
    } else {
      rafRef.current = window.requestAnimationFrame(tick);
    }
    timersRef.current.push(window.setTimeout(complete, SAFETY_MS));
  }, [clearTimers, complete, paint, setPhaseBoth, stopRaf, tick]);

  // idle 로 돌아오면 다음 진행을 위해 바를 전환 없이 0 으로 되돌린다
  useEffect(() => {
    if (phase !== "idle" || !barRef.current) return;
    barRef.current.style.transition = "none";
    paint(0);
  }, [phase, paint]);

  // 경로·쿼리가 바뀌면 100% 까지 채우고 페이드아웃
  useEffect(() => {
    if (routeKeyRef.current === routeKey) return;
    routeKeyRef.current = routeKey;
    complete();
  }, [routeKey, complete]);

  // 내부 링크 클릭 · 뒤로가기 · 프로그래매틱 이동 감지
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (isInternalPageClick(event)) start();
    };
    const onPopState = () => {
      // 브라우저에 따라 popstate 가 라우트 커밋보다 늦게(이미 새 화면이 그려진 뒤) 올 수 있다.
      // 이미 현재 경로가 바뀌어 있으면 뒤늦게 뜬 진행 바가 남지 않도록 시작하지 않는다.
      const here = `${window.location.pathname}?${window.location.search.replace(/^\?/, "")}`;
      if (routeKeyRef.current === here) return;
      start();
    };

    document.addEventListener("click", onClick, false);
    window.addEventListener("popstate", onPopState);

    const originalPushState = window.history.pushState;
    window.history.pushState = function patchedPushState(
      this: History,
      ...args: Parameters<History["pushState"]>
    ) {
      start();
      return originalPushState.apply(this, args);
    };

    return () => {
      document.removeEventListener("click", onClick, false);
      window.removeEventListener("popstate", onPopState);
      window.history.pushState = originalPushState;
      stopRaf();
      clearTimers();
    };
  }, [start, stopRaf, clearTimers]);

  const className =
    "nav-progress" +
    (phase === "running" ? " is-running" : "") +
    (phase === "completing" ? " is-running is-completing" : "") +
    (phase === "fading" ? " is-fading" : "");

  return (
    <div
      className={className}
      data-phase={phase}
      aria-hidden="true"
      role="presentation"
    >
      <span ref={barRef} className="nav-progress-bar" />
    </div>
  );
}
