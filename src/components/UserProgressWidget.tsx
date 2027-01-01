"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang, useT } from "@/lib/i18n";

type Props = {
  displayName: string;
  avatarUrl?: string | null;
  /** 본 고유 영화 수 */
  done: number;
  /** 전체 고유 영화 수 */
  total: number;
};

/**
 * 상단 바 우측(로그아웃/로그인·검색 아이콘 왼쪽)의 로그인 사용자 위젯 — 한 줄 일자.
 * - 왼쪽: 두꺼운 알약 진행률 바 + 바 바깥 오른쪽 "{퍼센트}%"
 *   · 트랙 왼쪽에 본 수(초록 필 위), 오른쪽에 전체 수
 *   · 숫자를 두 겹(트랙용 흰 글씨 + 초록 필 위용 어두운 글씨)으로 그리고, 어두운 겹은
 *     초록 필과 똑같은 너비·모양(clip-path)만큼만 보이게 잘라 낸다.
 *     → 초록 필이 전체 수 글자를 일부만 덮어도 덮인 부분만 정확히 어두운 글씨가 되어
 *       숫자끼리 겹치거나 글자가 반만 바뀌어 깨져 보이지 않는다.
 *   · 막대가 아주 좁아 두 숫자가 부딪히기 직전이면(is-compact) 전체 수를 숨기고 본 수만 남긴다.
 *   · 초록 필의 최소 너비(본 수가 필 안에 들어갈 만큼)는 실측 후 px로 잡고,
 *     필이 오른쪽 전체 수 글자를 침범하지 않도록 그 앞에서 멈춘다.
 * - 오른쪽: 프로필 사진(Google·Kakao, 없으면 이름 첫 글자) + "{이름} 님"
 * - 클릭하면 내 기록(/me)으로 이동
 */
export default function UserProgressWidget({
  displayName,
  avatarUrl,
  done,
  total,
}: Props) {
  const { lang } = useLang();
  const t = useT();
  const [avatarFailed, setAvatarFailed] = useState(false);
  const barRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const labelsRef = useRef<HTMLSpanElement>(null);
  const doneRef = useRef<HTMLSpanElement>(null);
  const totalRef = useRef<HTMLSpanElement>(null);
  const [compact, setCompact] = useState(false);

  const safeTotal = Math.max(0, total);
  const safeDone = Math.max(0, Math.min(done, safeTotal));
  const pct = safeTotal > 0 ? Math.round((safeDone / safeTotal) * 100) : 0;
  const name = displayName.trim() || t("회원");
  const initial = Array.from(name)[0]?.toUpperCase() ?? "?";
  const showAvatar = Boolean(avatarUrl) && !avatarFailed;

  const hasDone = safeDone > 0;
  // 본 수 숫자가 초록 필 안에 또렷하게 들어가도록 필의 최소 너비를 확보한다 (숫자 글꼴 기준 ch·em).
  // 마운트 후 실측값(--up-fill-min)이 있으면 그 px 값을 쓰고, 없으면 이 CSS 값이 쓰인다.
  const doneDigits = String(safeDone).length;
  const fillMin = `var(--up-fill-min, calc(${doneDigits}ch + 1.6em))`;
  // 초록 필과 같은 너비·모양만큼만 어두운 숫자 겹을 보이게 하는 클립 경로
  const fillClip = `inset(0 calc(100% - max(${pct}%, ${fillMin})) 0 0 round 999px)`;

  useEffect(() => {
    const bar = barRef.current;
    const fill = fillRef.current;
    const labels = labelsRef.current;
    const doneEl = doneRef.current;
    const totalEl = totalRef.current;
    if (!bar || !labels || !doneEl || !totalEl) return;

    const measure = () => {
      const barW = bar.clientWidth;
      if (barW <= 0) return;
      const cs = getComputedStyle(labels);
      const padL = parseFloat(cs.paddingLeft) || 0;
      const padR = parseFloat(cs.paddingRight) || 0;
      const doneW = doneEl.offsetWidth;
      const totalW = totalEl.offsetWidth;
      const totalLeft = barW - padR - totalW;
      // 두 숫자 사이에 최소 3px도 안 남으면 전체 수를 숨기는 컴팩트 모드
      const isCompact = totalLeft - (padL + doneW) < 3;
      // 본 수가 필 안에 들어가는 최소 너비. 필은 전체 수 글자 영역을 침범하지 않는다.
      const naturalMin = padL + doneW + padR;
      const maxFill = isCompact ? barW : totalLeft - 2;
      const minW = Math.max(padL + doneW + 1, Math.min(naturalMin, maxFill));
      if (hasDone) {
        bar.style.setProperty("--up-fill-min", `${Math.round(minW)}px`);
      } else {
        bar.style.removeProperty("--up-fill-min");
      }
      setCompact((prev) => (prev === isCompact ? prev : isCompact));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    observer.observe(labels);
    if (fill) observer.observe(fill);
    return () => observer.disconnect();
  }, [hasDone, safeDone, safeTotal, pct]);

  return (
    <Link
      href="/me"
      className="user-progress"
      aria-label={t(
        "{name} 님의 수상작 관람달성률 {done} / {total}편, {pct}%. 내 기록 보기",
        { name, done: safeDone, total: safeTotal, pct }
      )}
    >
      <span className="user-progress-meter">
        <span
          className={`user-progress-bar${compact ? " is-compact" : ""}`}
          ref={barRef}
          aria-hidden="true"
        >
          {hasDone && (
            <span
              className="user-progress-fill"
              ref={fillRef}
              style={{ width: `${pct}%`, minWidth: fillMin }}
            />
          )}
          <span className="user-progress-labels" ref={labelsRef}>
            <span className="user-progress-done" ref={doneRef}>
              {safeDone}
            </span>
            <span className="user-progress-total" ref={totalRef}>
              {safeTotal}
            </span>
          </span>
          {hasDone && (
            <span
              className="user-progress-labels is-on-fill"
              style={{ clipPath: fillClip }}
            >
              <span className="user-progress-done">{safeDone}</span>
              <span className="user-progress-total">{safeTotal}</span>
            </span>
          )}
        </span>
        <span className="user-progress-pct">{pct}%</span>
      </span>

      <span className="user-progress-user">
        <span className="user-avatar" aria-hidden="true">
          {showAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl as string}
              alt=""
              referrerPolicy="no-referrer"
              decoding="async"
              onError={() => setAvatarFailed(true)}
            />
          ) : (
            <span className="user-avatar-fallback">{initial}</span>
          )}
        </span>
        <span className="user-progress-name">
          {lang === "en" ? name : `${name} 님`}
        </span>
      </span>
    </Link>
  );
}
