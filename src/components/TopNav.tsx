"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/i18n";

type NavKey = "home" | "watched" | "me" | "watchlist" | "journal";

/**
 * 상단바 대메뉴 5개 — 홈(/) · 본 영화(/watched) · 내 기록(/me) · 보고싶은 영화(/watchlist) · 저널(/journal).
 * - 현재 경로에 맞는 메뉴에 둥근 어두운 회색 알약(#262626) 활성 스타일을 입힌다.
 * - 비로그인 상태에서도 `본 영화` · `내 기록` · `보고싶은 영화` 는 /login 으로 보내지 않고
 *   각 페이지의 비로그인 빈 상태(0% / 0편 미리보기)로 이동한다. (쓰기 액션만 /login 으로 보낸다)
 * - 데스크톱에서는 로고 오른쪽 같은 줄, 좁은 화면(≤760px)에서는 상단바 아래 서브 내비 줄로
 *   내려간다 (globals.css 의 .topnav 반응형 규칙).
 * - KOR/ENG 토글에 맞춰 메뉴 이름과 aria-label 도 영문으로 바뀐다.
 */
export default function TopNav({
  isAdmin = false,
}: {
  /** 호환용 — 메뉴 링크는 로그인 여부와 관계없이 각 페이지로 이동한다 */
  isLoggedIn?: boolean;
  /** 관리자(geniearea@gmail.com) 로그인일 때만 true — 그때만 작은 `관리` 링크를 DOM 에 렌더링한다 */
  isAdmin?: boolean;
}) {
  const pathname = usePathname() ?? "/";
  const t = useT();
  const adminActive = pathname === "/admin" || pathname.startsWith("/admin/");

  const items: {
    key: NavKey;
    label: string;
    href: string;
    active: boolean;
  }[] = [
    {
      key: "home",
      label: t("홈"),
      href: "/",
      active: pathname === "/",
    },
    {
      key: "watched",
      label: t("본 영화"),
      href: "/watched",
      active: pathname === "/watched" || pathname.startsWith("/watched/"),
    },
    {
      key: "me",
      label: t("내 기록"),
      href: "/me",
      active: pathname === "/me" || pathname.startsWith("/me/"),
    },
    {
      key: "watchlist",
      label: t("보고싶은 영화"),
      href: "/watchlist",
      active:
        pathname === "/watchlist" || pathname.startsWith("/watchlist/"),
    },
    {
      key: "journal",
      label: t("저널"),
      href: "/journal",
      active: pathname === "/journal" || pathname.startsWith("/journal/"),
    },
  ];

  return (
    <nav className="topnav" aria-label={t("주요 메뉴")}>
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
      {isAdmin && (
        <Link
          href="/admin"
          className={`topnav-admin${adminActive ? " active" : ""}`}
          aria-current={adminActive ? "page" : undefined}
          aria-label={t("관리자 회원 현황")}
        >
          {t("관리")}
        </Link>
      )}
    </nav>
  );
}
