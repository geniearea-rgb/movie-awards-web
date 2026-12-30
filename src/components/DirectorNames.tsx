"use client";

import Link from "next/link";
import { Fragment } from "react";
import { useEnData } from "@/lib/i18n-data";
import { useLang } from "@/lib/i18n";
import { directorHref, parseDirectors } from "@/lib/meta";

type Props = {
  /** 영화 meta 문자열 ("감독 · 연도") */
  meta: string;
  /** 감독 페이지 안에서 자기 자신의 이름은 링크 대신 일반 텍스트로 절제 */
  currentName?: string;
  /** "감독 · 연도" 한 줄 메타로 표시할 때 연도까지 이어 붙인다 (검색 결과·내 기록) */
  showYear?: boolean;
  /** 감독 링크를 눌렀을 때 (검색 모달 닫기 등) */
  onNavigate?: () => void;
  /** 탐색 그룹(영화 ↔ 감독) 안에서 이동할 때 히스토리를 쌓지 않는다 (replace) */
  replace?: boolean;
};

/**
 * 영화의 감독 이름 한 줄.
 * - 표시 문구는 기존 `parseMeta(meta).director` 와 100% 같다 ("나홍진 감독", "매기 강 · 크리스 애펠한스 감독").
 * - 공동 감독은 이름마다 개별 링크로 나뉘어 각 감독 페이지(`/director/[slug]`)로 이동한다.
 * - 감독 정보가 없는 항목("감독 정보 없음")은 링크 없이 기존 문구 그대로 보여 준다.
 * - 영문(ENG) 모드에서는 이름을 영문명으로 바꾸고 " 감독" 접미사를 붙이지 않는다.
 */
export default function DirectorNames({
  meta,
  currentName,
  showYear = false,
  onNavigate,
  replace = false,
}: Props) {
  const { names, display, year, unknown } = parseDirectors(meta);
  const { lang } = useLang();
  const { core } = useEnData();
  const isEn = lang === "en" && core !== null;

  if (unknown || names.length === 0) {
    const text =
      lang === "en" && core
        ? "Director unknown"
        : display;
    return (
      <>
        {text}
        {showYear && year ? ` · ${year}` : ""}
      </>
    );
  }

  const shownNames = isEn ? names.map((name) => core!.people[name.normalize("NFC").trim()] ?? name) : names;

  return (
    <>
      {shownNames.map((name, index) => (
        <Fragment key={`${name}-${index}`}>
          {index > 0 && " · "}
          {currentName !== undefined && names[index] === currentName ? (
            <span className="director-name director-name-self">{name}</span>
          ) : (
            <Link
              href={directorHref(names[index])}
              replace={replace}
              className="director-name director-link"
              onClick={onNavigate}
            >
              {name}
            </Link>
          )}
        </Fragment>
      ))}
      {isEn ? null : " 감독"}
      {showYear && year ? ` · ${year}` : ""}
    </>
  );
}
