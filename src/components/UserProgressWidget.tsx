"use client";

import Link from "next/link";
import { useState } from "react";

type Props = {
  displayName: string;
  avatarUrl?: string | null;
  /** 본 고유 영화 수 */
  done: number;
  /** 전체 고유 영화 수 */
  total: number;
};

/**
 * 상단 바 우측(검색 아이콘 왼쪽)의 로그인 사용자 위젯.
 * - 윗줄: Google 프로필 사진 + "{이름} 님"
 * - 아랫줄: "{본 수} / {전체 수}" + "{퍼센트}%" + 얇은 가로 진행률 바
 * - 클릭하면 내 기록(/me)으로 이동
 */
export default function UserProgressWidget({
  displayName,
  avatarUrl,
  done,
  total,
}: Props) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const safeTotal = Math.max(0, total);
  const safeDone = Math.max(0, Math.min(done, safeTotal));
  const pct = safeTotal > 0 ? Math.round((safeDone / safeTotal) * 100) : 0;
  const name = displayName.trim() || "회원";
  const initial = Array.from(name)[0]?.toUpperCase() ?? "?";
  const showAvatar = Boolean(avatarUrl) && !avatarFailed;

  return (
    <Link
      href="/me"
      className="user-progress"
      aria-label={`${name} 님의 수상작 정복률 ${safeDone} / ${safeTotal}편, ${pct}%. 내 기록 보기`}
    >
      <span className="user-progress-top">
        <span className="user-avatar" aria-hidden="true">
          {showAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl as string}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
            />
          ) : (
            <span className="user-avatar-fallback">{initial}</span>
          )}
        </span>
        <span className="user-progress-name">{name} 님</span>
      </span>

      <span className="user-progress-stats">
        <span className="user-progress-count">
          <span className="user-progress-done">{safeDone}</span>
          <span className="user-progress-slash"> / {safeTotal}</span>
        </span>
        <span className="user-progress-pct">{pct}%</span>
      </span>

      <span className="user-progress-bar" aria-hidden="true">
        <span
          className="user-progress-fill"
          style={{ width: `${pct}%` }}
        />
      </span>
    </Link>
  );
}
