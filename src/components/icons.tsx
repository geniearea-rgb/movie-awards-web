type IconProps = { className?: string };

export function TrophyIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#111214" />
      <path
        d="M20 13h24v13c0 8.7-5.4 15.6-12 15.6S20 34.7 20 26V13z"
        fill="#22C55E"
      />
      <path
        d="M20 18h-7v4.5c0 5.2 3 9 7.8 10"
        fill="none"
        stroke="#22C55E"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M44 18h7v4.5c0 5.2-3 9-7.8 10"
        fill="none"
        stroke="#22C55E"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="29" y="41" width="6" height="6" fill="#22C55E" />
      <rect x="21" y="47" width="22" height="5" rx="2.5" fill="#22C55E" />
    </svg>
  );
}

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

export function ChevronRightIcon({ className }: IconProps) {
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
      <path d="M9 6l6 6-6 6" />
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
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4.2 4.2L19 7" />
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

export function KakaoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 3C6.5 3 2 6.5 2 10.8c0 2.7 1.8 5.1 4.5 6.5l-1 3.5c-.1.4.3.7.7.5l4.1-2.7c.6.1 1.1.1 1.7.1 5.5 0 10-3.5 10-7.9S17.5 3 12 3z"
      />
    </svg>
  );
}
