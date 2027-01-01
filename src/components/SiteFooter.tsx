"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/i18n";

/** 푸터를 숨기는 특수 화면 — 관리자(/admin)와 전체 화면 로그인(/login) */
const HIDDEN_PREFIXES = ["/admin", "/login"];

/**
 * 전 페이지 하단 공통 미니멀 푸터.
 * - 1줄: 소개(/about) · 저널(/journal) · 개인정보처리방침(/privacy) · 문의 · master@awardseen.com(mailto)
 * - 2줄: © 2026 AWARDSEEN
 * - 다크 배경(#0b0b0b) + 얇은 상단 구분선, 작고 은은한 회색 글자.
 * - KOR/ENG 토글에 맞춰 링크 이름이 영문으로 바뀐다.
 */
export default function SiteFooter() {
  const pathname = usePathname() ?? "/";
  const t = useT();

  if (
    HIDDEN_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    )
  ) {
    return null;
  }

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <nav className="site-footer-links" aria-label={t("사이트 안내")}>
          <Link href="/about" className="site-footer-link">
            {t("소개")}
          </Link>
          <span className="site-footer-dot" aria-hidden="true">
            ·
          </span>
          <Link href="/journal" className="site-footer-link">
            {t("저널")}
          </Link>
          <span className="site-footer-dot" aria-hidden="true">
            ·
          </span>
          <Link href="/privacy" className="site-footer-link">
            {t("개인정보처리방침")}
          </Link>
          <span className="site-footer-dot" aria-hidden="true">
            ·
          </span>
          <a href="mailto:master@awardseen.com" className="site-footer-link">
            {t("문의 · master@awardseen.com")}
          </a>
        </nav>
        <p className="site-footer-copy">© 2026 AWARDSEEN</p>
      </div>
    </footer>
  );
}
