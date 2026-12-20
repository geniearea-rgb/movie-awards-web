"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDownIcon } from "./icons";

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
 * /me "연도별 영화제 회차 상세" — 기본은 전부 접힘.
 * - 바깥 아코디언(<details>)도 닫힌 상태로 시작한다.
 * - 펼치면 최근 10개 연도만 먼저 보이고 `더 보기` 로 10년씩 더 본다.
 * - 각 연도 줄에는 미니 진행 바 + done / total, 연도를 펼치면 그 해 회차 목록(링크).
 */
export default function YearProgressList({
  years,
  totalEditions,
  initialYears = 10,
  step = 10,
}: {
  years: YearGroupItem[];
  totalEditions: number;
  initialYears?: number;
  step?: number;
}) {
  const [visible, setVisible] = useState(initialYears);
  const shown = years.slice(0, visible);
  const remaining = years.length - shown.length;

  return (
    <details className="me-accordion">
      <summary className="me-accordion-summary">
        <span className="me-accordion-title">연도별 영화제 회차 상세</span>
        <span className="me-accordion-meta">
          {totalEditions.toLocaleString("ko-KR")}개 회차 · {years.length}개 연도
        </span>
        <ChevronDownIcon className="me-accordion-chevron" />
      </summary>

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
                    {group.total}편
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
                          <div className="board-title">{item.shortTitle}</div>
                          <div className="board-sub">{item.subtitle}</div>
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
                더 보기 (+{Math.min(step, remaining)}년)
              </button>
            )}
            {visible > initialYears && (
              <button
                type="button"
                className="me-more-btn ghost"
                onClick={() => setVisible(initialYears)}
              >
                접기
              </button>
            )}
          </div>
        )}
      </div>
    </details>
  );
}
