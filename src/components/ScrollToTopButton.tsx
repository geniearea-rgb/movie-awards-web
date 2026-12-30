"use client";

import { useCallback, useEffect, useState } from "react";
import { useT } from "@/lib/i18n";
import { ChevronUpIcon } from "./icons";

/** 이 픽셀 이상 스크롤을 내리면 버튼이 나타난다. */
const SHOW_AFTER_PX = 300;

/**
 * 스크롤을 많이 내렸을 때 우측 하단에 나타나는 "맨 위로" 플로팅 버튼.
 * 누르면 페이지 최상을 부드럽게 올라간다. (prefers-reduced-motion 이면 즉시 이동)
 */
export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const t = useT();

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    // 뒤로가기로 돌아와 스크롤이 복원된 경우 등도 반영한다.
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pageshow", update);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pageshow", update);
    };
  }, []);

  const scrollToTop = useCallback(() => {
    const reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }, []);

  return (
    <button
      type="button"
      className={`scroll-top${visible ? " visible" : ""}`}
      aria-label={t("맨 위로 이동")}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={scrollToTop}
    >
      <ChevronUpIcon className="scroll-top-icon" />
    </button>
  );
}
