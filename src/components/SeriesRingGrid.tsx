"use client";

import Link from "next/link";
import { useState } from "react";
import { seriesName, useLang, useT } from "@/lib/i18n";

export type SeriesRingItem = {
  slug: string;
  name: string;
  shortLabel: string;
  done: number;
  total: number;
  pct: number;
};

const RING_RADIUS = 52;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * 영화제별 관람달성률 원형 프로그레스 링 그리드 (30개 시리즈).
 * - 처음에는 12개만 보이고 `나머지 N개 더 보기` 버튼으로 펼친다.
 * - 100% 완주: #15FF00 링 + `Complete!` / 진행 중: #38BDF8 링 / 0%: 회색 트랙
 * - 각 링을 누르면 해당 영화제 연도 페이지(/award/[slug])로 이동한다.
 */
export default function SeriesRingGrid({
  items,
  initialVisible = 12,
}: {
  items: SeriesRingItem[];
  initialVisible?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const { lang } = useLang();
  const t = useT();
  const shown = expanded ? items : items.slice(0, initialVisible);
  const hiddenCount = Math.max(0, items.length - initialVisible);

  return (
    <>
      <div className="ring-grid">
        {shown.map((item) => {
          const complete = item.total > 0 && item.done === item.total;
          const state = complete ? "complete" : item.done > 0 ? "progress" : "zero";
          const offset =
            RING_CIRCUMFERENCE * (1 - Math.max(0, Math.min(100, item.pct)) / 100);
          const name = seriesName(item.slug, item.name, lang);
          return (
            <Link
              key={item.slug}
              href={`/award/${item.slug}`}
              className={`ring-card ring-${state}`}
              aria-label={
                t("{name} {pct}% · {done} / {total}편", {
                  name,
                  pct: item.pct,
                  done: item.done,
                  total: item.total,
                }) + (complete ? t(" · 완주") : "")
              }
            >
              <svg className="ring-svg" viewBox="0 0 120 120" aria-hidden="true">
                <circle
                  className="ring-track"
                  cx="60"
                  cy="60"
                  r={RING_RADIUS}
                />
                {item.pct > 0 && (
                  <circle
                    className="ring-value"
                    cx="60"
                    cy="60"
                    r={RING_RADIUS}
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={offset}
                    transform="rotate(-90 60 60)"
                  />
                )}
              </svg>
              <span className="ring-center">
                <span className="ring-name">{name}</span>
                <span className="ring-pct">{item.pct}%</span>
                <span className="ring-count">
                  {complete ? "Complete!" : `${item.done} / ${item.total}`}
                </span>
              </span>
            </Link>
          );
        })}
      </div>

      {items.length > initialVisible && (
        <div className="me-more-row">
          <button
            type="button"
            className="me-more-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? t("접기") : t("나머지 {n}개 더 보기", { n: hiddenCount })}
          </button>
        </div>
      )}
    </>
  );
}
