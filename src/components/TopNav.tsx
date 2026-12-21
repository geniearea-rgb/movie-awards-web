"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavKey = "home" | "watched" | "me";

/**
 * 상단바 대메뉴 3개 — 홈(/) · 본 영화(/watched) · 내 기록(/me).
 * - 현재 경로에 맞는 메뉴에 둥근 어두운 회색 알약(#262626) 활성 스타일을 입힌다.
 * - 비로그인 상태에서 `본 영화` · `내 기록` 은 기존 /me 와 같은 정책으로 /login 으로 보낸다.
 * - 데스크톱에서는 로고 오른쪽 같은 줄, 좁은 화면(≤760px)에서는 상단바 아래 서브 내비 줄로
 *   내려간다 (globals.css 의 .topnav 반응형 규칙).
 */
export default function TopNav({ isLoggedIn }: { isLoggedIn: boolean }) {
  const pathname = usePathname() ?? "/";

  const items: {
    key: NavKey;
    label: string;
    href: string;
    active: boolean;
  }[] = [
    {
      key: "home",
      label: "홈",
      href: "/",
      active: pathname === "/",
    },
    {
      key: "watched",
      label: "본 영화",
      href: isLoggedIn ? "/watched" : "/login",
      active: pathname === "/watched" || pathname.startsWith("/watched/"),
    },
    {
      key: "me",
      label: "내 기록",
      href: isLoggedIn ? "/me" : "/login",
      active: pathname === "/me" || pathname.startsWith("/me/"),
    },
  ];

  return (
    <nav className="topnav" aria-label="주요 메뉴">
      {items.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          className={`topnav-link${item.active ? " active" : ""}`}
          aria-current={item.active ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
