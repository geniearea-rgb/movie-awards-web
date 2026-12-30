"use client";

import Link from "next/link";
import { useState } from "react";
import { localizeFestivalText, useLang, useT } from "@/lib/i18n";

export type YearEditionItem = {
  id: string;
  shortTitle: string;
  subtitle: string;
  done: number;
  total: number;
  pct: number;
};

export type YearGroupItem = {
  year: number;
  done: number;
  total: number;
  items: YearEditionItem[];
};

/**
 * /me "연도별 영화제 회차 상세".
 * - 섹션 헤더 바로 아래에 최근 5개 연도(예: 2026~2022)를 기본으로 보여 준다.
 *   각 연도 <details> 는 닫힌 상태로 미니 진행 바 + done / total 한 줄만 깔끔하게.
 * - `더 보기 (+10년)` / `전체 보기` / `접기` 로 연도를 늘리거나 줄인다.
 *   (37개 연도·579개 회차를 한꺼번에 펼치지 않는다.)
 * - 연도 줄을 누르면 그 해 회차 목록(/festival/[id] 링크)이 펼쳐진다.
 */
export default function YearProgressList({
  years,
  totalEditions,
  initialYears = 5,
  step = 10,
}: {
  years: YearGroupItem[];
  totalEditions: number;
  initialYears?: number;
  step?: number;
}) {
  const [visible, setVisible] = useState(initialYears);
  const { lang } = useLang();
  const t = useT();
  const shown = years.slice(0, visible);
  const remaining = years.length - shown.length;

  return (
    <section
      className="me-accordion me-year-section"
      aria-label={t("연도별 영화제 회차 상세")}
    >
      <div className="me-accordion-summary me-year-head">
        <span className="me-accordion-title">
          {t("연도별 영화제 회차 상세")}
        </span>
        <span className="me-accordion-meta">
          {t("{n}개 회차 · {m}개 연도", {
            n: totalEditions.toLocaleString("ko-KR"),
            m: years.length,
          })}
        </span>
      </div>

      <div className="me-accordion-body">
        <div className="year-progress-list">
          {shown.map((group) => {
            const pct =
              group.total > 0
                ? Math.round((group.done / group.total) * 100)
                : 0;
            return (
              <details key={group.year} className="year-progress">
                <summary className="year-progress-summary">
                  <span className="year-progress-title">{group.year}</span>
                  <span className="year-mini-track" aria-hidden="true">
                    <span
                      className={`year-mini-fill${
                        group.done > 0 ? " has" : ""
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                  <span className="year-progress-count">
                    <span
                      className={
                        group.done > 0
                          ? "year-progress-done"
                          : "year-progress-zero"
                      }
                    >
                      {group.done}
                    </span>
                    {" / "}
                    {t("{n}편", { n: group.total })}
                  </span>
                </summary>
                <div className="board-list">
                  {group.items.map((item) => {
                    const allDone = item.total > 0 && item.done === item.total;
                    return (
                      <Link
                        key={item.id}
                        href={`/festival/${item.id}`}
                        className="board-row"
                      >
                        <div className="board-info">
                          <div className="board-title">
                            {localizeFestivalText(item.shortTitle, lang)}
                          </div>
                          <div className="board-sub">
                            {localizeFestivalText(item.subtitle, lang)}
                          </div>
                          <div className="row-progress" aria-hidden="true">
                            <span style={{ width: `${item.pct}%` }} />
                          </div>
                        </div>
                        <div className="board-right">
                          <span
                            className={`count-pill${allDone ? " all-done" : ""}`}
                          >
                            <span
                              className={`count-done${
                                item.done > 0 ? " has-watched" : ""
                              }`}
                            >
                              {item.done}
                            </span>{" "}
                            / {item.total}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </details>
            );
          })}
        </div>

        {(remaining > 0 || visible > initialYears) && (
          <div className="me-more-row">
            {remaining > 0 && (
              <button
                type="button"
                className="me-more-btn"
                onClick={() =>
                  setVisible((v) => Math.min(v + step, years.length))
                }
              >
                {t("더 보기 (+{n}년)", { n: Math.min(step, remaining) })}
              </button>
            )}
            {remaining > step && (
              <button
                type="button"
                className="me-more-btn ghost"
                onClick={() => setVisible(years.length)}
              >
                {t("전체 보기 ({n}개 연도)", { n: years.length })}
              </button>
            )}
            {visible > initialYears && (
              <button
                type="button"
                className="me-more-btn ghost"
                onClick={() => setVisible(initialYears)}
              >
                {t("접기")}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
