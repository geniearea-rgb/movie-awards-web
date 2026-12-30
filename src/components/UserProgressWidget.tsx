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
 * - 왼쪽: 두꺼운 알약 진행률 바(초록 필 안 왼쪽에 본 수 · 트랙 안 오른쪽에 전체 수) + 바 바깥 오른쪽 "{퍼센트}%"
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
  const totalRef = useRef<HTMLSpanElement>(null);
  const [totalOnFill, setTotalOnFill] = useState(false);
  const [barTight, setBarTight] = useState(false);

  const safeTotal = Math.max(0, total);
  const safeDone = Math.max(0, Math.min(done, safeTotal));
  const pct = safeTotal > 0 ? Math.round((safeDone / safeTotal) * 100) : 0;
  const name = displayName.trim() || t("회원");
  const initial = Array.from(name)[0]?.toUpperCase() ?? "?";
  const showAvatar = Boolean(avatarUrl) && !avatarFailed;

  const hasDone = safeDone > 0;
  // 본 수 숫자가 초록 필 안에 또렷하게 들어가도록 필의 최소 너비를 확보한다 (숫자 글꼴 기준 ch·em)
  const doneDigits = String(safeDone).length;
  const fillMinWidth = hasDone
    ? `calc(${doneDigits}ch + 1.6em)`
    : undefined;

  // 초록 필이 막대 오른쪽의 전체 수 글자까지 덮으면 글씨를 어두운 색으로 바꿔 가독성 유지.
  // 막대가 아주 좁아지면(아주 작은 화면) 안쪽 전체 수는 숨긴다.
  useEffect(() => {
    const bar = barRef.current;
    const totalEl = totalRef.current;
    if (!bar || !totalEl) return;
    const measure = () => {
      const barW = bar.clientWidth;
      const fillW = fillRef.current ? fillRef.current.offsetWidth : 0;
      const totalLeft = totalEl.offsetLeft;
      setBarTight(barW > 0 && barW < 48);
      setTotalOnFill(hasDone && totalLeft > 0 && fillW >= totalLeft - 2);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [pct, hasDone, safeTotal]);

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
          className={`user-progress-bar${barTight ? " is-tight" : ""}`}
          ref={barRef}
          aria-hidden="true"
        >
          {hasDone && (
            <span
              className="user-progress-fill"
              ref={fillRef}
              style={{ width: `${pct}%`, minWidth: fillMinWidth }}
            />
          )}
          <span
            className={`user-progress-done${hasDone ? "" : " is-empty"}`}
          >
            {safeDone}
          </span>
          <span
            className={`user-progress-total${totalOnFill ? " is-on-fill" : ""}`}
            ref={totalRef}
          >
            {safeTotal}
          </span>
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
