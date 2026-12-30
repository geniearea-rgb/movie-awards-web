"use client";

import { useLang } from "@/lib/i18n";

/**
 * 상단바 언어 토글 — KOR | ENG (2단 알약).
 * - 현재 언어는 #262626 바탕 + #ffffff 글자, 반대쪽은 은은한 회색 글자.
 * - 누르면 즉시 클라이언트에서 UI 문구가 바뀌고 localStorage(`awardseen_lang`)에 저장된다.
 * - SSR·첫 렌더는 항상 KOR 활성 — 하이드레이션 불일치 없음.
 */
export default function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-toggle" role="group" aria-label="Language">
      <button
        type="button"
        className={`lang-opt${lang === "ko" ? " active" : ""}`}
        aria-pressed={lang === "ko"}
        onClick={() => setLang("ko")}
      >
        KOR
      </button>
      <button
        type="button"
        className={`lang-opt${lang === "en" ? " active" : ""}`}
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        ENG
      </button>
    </div>
  );
}
