type IconProps = { className?: string };

export function GoldTrophyIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="gold-trophy-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD75E" />
          <stop offset="0.55" stopColor="#F2AD1C" />
          <stop offset="1" stopColor="#C9860B" />
        </linearGradient>
      </defs>
      <path
        d="M8.5 5h15v8.2c0 4.2-3.3 7.6-7.5 7.6s-7.5-3.4-7.5-7.6V5z"
        fill="url(#gold-trophy-grad)"
      />
      <path
        d="M8.5 7H4.8v2.6c0 3.3 2.2 6 5.3 6.8"
        fill="none"
        stroke="#E7A114"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M23.5 7h3.7v2.6c0 3.3-2.2 6-5.3 6.8"
        fill="none"
        stroke="#E7A114"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <rect x="14.4" y="20.2" width="3.2" height="3.6" fill="#D18F0D" />
      <rect x="10.2" y="23.4" width="11.6" height="3" rx="1.3" fill="#E7A114" />
      <rect x="8.6" y="26" width="14.8" height="3.2" rx="1.4" fill="#C9860B" />
    </svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function ChevronUpIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 15l6-6 6 6" />
    </svg>
  );
}

/** 빈 원 — 체크되지 않은 "본 영화" 상태 표시용 */
export function CircleIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.6" />
    </svg>
  );
}

/** 연필 — 한줄평 작성 상태 버튼용 (작성 전 흰색 / 작성 후 #15FF00) */
export function PencilIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
      />
    </svg>
  );
}

/** 별 — 개인 별점 배지·팝오버용 (색은 CSS color 로 지정) */
export function StarIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2.4l2.94 6.14 6.7.87-4.92 4.66 1.24 6.66L12 17.52l-5.96 3.21 1.24-6.66L2.36 9.41l6.7-.87L12 2.4z"
      />
    </svg>
  );
}

/**
 * 찜하기(나중에 볼 영화) — 책갈피 + 우하단 작은 시계.
 * - 미찜: 빨간 포인트 없이 현재 글자색(currentColor) 라인 책갈피 + 채운 시계
 * - 찜 완료(.watchlist-btn.active): --watch-fill: currentColor 로 책갈피·시계를
 *   노란 액센트(#ffbe0b)로 꽉 채운다. 시계 바늘은 어두운 색(--watch-hand)으로 파냄.
 */
export function BookmarkClockIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M16.2 12.5V5.6a2.4 2.4 0 0 0-2.4-2.4H6.8a2.2 2.2 0 0 0-2.2 2.2v15l4.6-4.8 3.1 2.2"
        fill="var(--watch-fill, none)"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 시계 주변을 배경색으로 살짝 파내 책갈피 선과 겹치지 않게 한다 */}
      <circle cx="17.7" cy="17.3" r="4.9" fill="var(--watch-ring, #0f0f0f)" />
      <circle cx="17.7" cy="17.3" r="3.9" fill="currentColor" />
      <path
        d="M17.7 15.1v2.4h1.7"
        fill="none"
        stroke="var(--watch-hand, #0f0f0f)"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowLeftIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  );
}

/** 원 안에 체크 — 헤더 안내 문구 / "본 영화" 상태 배지용 */
export function CheckCircleIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="currentColor" />
      <path
        d="M7 12.4l3.4 3.4L17 8.8"
        fill="none"
        stroke="var(--check-mark, #ffffff)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="6.6" />
      <path d="M20 20l-4.2-4.2" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7.4 4.6a1 1 0 0 1 1.52-.85l11 7.4a1 1 0 0 1 0 1.7l-11 7.4a1 1 0 0 1-1.52-.85V4.6z" />
    </svg>
  );
}

export function VolumeOffIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M11 5.2 6.7 8.6H4.3a.8.8 0 0 0-.8.8v5.2a.8.8 0 0 0 .8.8h2.4L11 18.8a.5.5 0 0 0 .8-.4V5.6a.5.5 0 0 0-.8-.4z"
        fill="currentColor"
        stroke="none"
      />
      <path d="M15.6 9.6l4.8 4.8M20.4 9.6l-4.8 4.8" />
    </svg>
  );
}

export function VolumeOnIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M11 5.2 6.7 8.6H4.3a.8.8 0 0 0-.8.8v5.2a.8.8 0 0 0 .8.8h2.4L11 18.8a.5.5 0 0 0 .8-.4V5.6a.5.5 0 0 0-.8-.4z"
        fill="currentColor"
        stroke="none"
      />
      <path d="M15.2 8.9a4.4 4.4 0 0 1 0 6.2M18.1 6.2a8.3 8.3 0 0 1 0 11.6" />
    </svg>
  );
}

/** 카카오톡 말풍선 심볼 — 카카오 로그인 버튼용 (노란 배경 위 검은 심볼) */
export function KakaoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 3C6.477 3 2 6.591 2 11.017c0 2.842 1.89 5.343 4.727 6.765-.219.98-.786 3.036-.95 3.572-.204.67.236.662.49.48.198-.143 3.117-2.113 4.24-2.87.48.07.973.106 1.493.106 5.523 0 10-3.591 10-8.053C22 6.59 17.523 3 12 3z"
      />
    </svg>
  );
}

export function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.1 5.6l6.2 5.2C37 39 44 34 44 24c0-1.3-.1-2.3-.4-3.5z"
      />
    </svg>
  );
}
