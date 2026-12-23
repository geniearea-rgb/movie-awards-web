import Link from "next/link";
import { StarIcon } from "./icons";

/**
 * 대시보드 통계 조각들 (서버 컴포넌트).
 * 모든 숫자·그래프는 로그인 사용자의 실제 기록(watched_movies · movie_ratings · movie_reviews)과
 * src/data/festivals.ts 의 실제 영화 메타(개봉 연도·감독·영화제)에서만 계산해 넘겨받는다.
 * 장르·국가·시청 시간처럼 데이터에 없는 값은 그리지 않는다.
 *
 * 2026-12-21 상단바 3대메뉴 분리로 /watched(본 영화) 와 /me(내 기록) 가 쓰는 조각으로 나눴다.
 * - /watched : WatchedKpiStrip · MeYearPanel · MeRankPanels
 * - /me      : RatingDistPanel · DonutRing
 */

export type MeYearBar = { year: number; count: number };
export type MeRatingBar = { star: number; count: number };
export type MeTopDirector = { name: string; count: number; href: string };
export type MeTopSeries = {
  slug: string;
  name: string;
  done: number;
  total: number;
  pct: number;
};

function fmt(n: number): string {
  return n.toLocaleString("ko-KR");
}

/* ============================================================
   /me 「내 기록」 — 작성률 도넛 링
   ============================================================ */
export function DonutRing({
  value,
  total,
  color,
}: {
  value: number;
  total: number;
  color: string;
}) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  const R = 26;
  const C = 2 * Math.PI * R;
  const offset = C * (1 - Math.min(100, pct) / 100);
  return (
    <div className="me-donut-chart">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle className="me-donut-track" cx="32" cy="32" r={R} />
        {pct > 0 && (
          <circle
            className="me-donut-value"
            cx="32"
            cy="32"
            r={R}
            stroke={color}
            strokeDasharray={C}
            strokeDashoffset={offset}
            transform="rotate(-90 32 32)"
          />
        )}
      </svg>
      <span className="me-donut-pct">{pct}%</span>
    </div>
  );
}

/* ============================================================
   /me 「내 기록」 — 별점 분포 패널 (★1~★5 막대)
   ============================================================ */
export function RatingDistPanel({
  ratingBars,
  ratedCount,
  avgRating,
}: {
  ratingBars: MeRatingBar[];
  ratedCount: number;
  avgRating: number | null;
}) {
  const ratingMax = ratingBars.reduce((m, b) => Math.max(m, b.count), 0);

  return (
    <section className="me-panel me-rating-panel" aria-label="별점 분포">
      <div className="me-panel-head">
        <h2 className="me-panel-title">별점 분포</h2>
        <span className="me-panel-sub">
          {avgRating !== null
            ? `평균 ★ ${avgRating.toFixed(1)} · ${fmt(ratedCount)}편`
            : "아직 별점을 매긴 영화가 없어요"}
        </span>
      </div>

      <div
        className="me-rating-bars"
        role="img"
        aria-label={`별점 분포. ${ratingBars
          .map((b) => `별 ${b.star}점 ${b.count}편`)
          .join(", ")}.`}
      >
        {ratingBars.map((b) => (
          <div
            key={b.star}
            className="me-rating-col"
            title={`★${b.star} · ${b.count}편`}
          >
            <span className="me-rating-count">{b.count > 0 ? b.count : ""}</span>
            <div className="me-rating-trackbox">
              {b.count > 0 ? (
                <span
                  className={`me-rating-bar star-${b.star}`}
                  style={{
                    height: `${Math.max(5, (b.count / ratingMax) * 100)}%`,
                  }}
                />
              ) : (
                <span className="me-rating-bar is-zero" />
              )}
            </div>
            <span className="me-rating-label">
              <StarIcon className="me-rating-star" />
              {b.star}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================================
   /watched 「본 영화」 — 상단 요약 (본 영화 관람달성률 · 100% 완주 회차)
   ============================================================ */
export function WatchedKpiStrip({
  displayName,
  doneUnique,
  totalUnique,
  totalPct,
  completeEditions,
  totalEditions,
  isGuest = false,
}: {
  displayName: string;
  /** 본 영화(고유 영화) 수 / 전체 수상작(고유 영화) 수 */
  doneUnique: number;
  totalUnique: number;
  totalPct: number;
  /** 100% 완주한 영화제 회차 수 / 전체 회차 수 */
  completeEditions: number;
  totalEditions: number;
  /** 비로그인 빈 상태(미리보기) 여부 */
  isGuest?: boolean;
}) {
  return (
    <div className="me-kpi-strip is-watched">
      <div className="me-kpi me-kpi-main">
        <span className="me-kpi-label">본 영화</span>
        <div className="me-kpi-value">
          <strong className="me-kpi-num acc-green">{fmt(doneUnique)}</strong>
          <span className="me-kpi-total">/ {fmt(totalUnique)}편</span>
        </div>
        <div className="me-kpi-sub">
          {isGuest ? (
            <>
              수상작 관람달성률 · <b>{totalPct}%</b>
            </>
          ) : (
            <>
              {displayName} 님의 수상작 관람달성률 · <b>{totalPct}%</b>
            </>
          )}
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={totalPct}
          aria-label="전체 수상작 관람달성률"
        >
          <div className="progress-fill" style={{ width: `${totalPct}%` }} />
        </div>
      </div>

      <div className="me-kpi">
        <span className="me-kpi-label">100% 완주 회차</span>
        <div className="me-kpi-value">
          <strong className="me-kpi-num acc-green">
            {fmt(completeEditions)}
          </strong>
          <span className="me-kpi-unit">개</span>
        </div>
        <div className="me-kpi-sub">전체 {fmt(totalEditions)}개 회차 중</div>
      </div>
    </div>
  );
}

/* ============================================================
   /watched 「본 영화」 — 연도별 본 영화 막대 패널
   ============================================================ */
export function MeYearPanel({
  yearBars,
  watchedCount,
}: {
  yearBars: MeYearBar[];
  watchedCount: number;
}) {
  const yearMax = yearBars.reduce((m, b) => Math.max(m, b.count), 0);
  const bestYear =
    yearMax > 0
      ? yearBars.reduce((best, b) => (b.count > best.count ? b : best), yearBars[0])
      : null;
  const firstYear = yearBars.length ? yearBars[0].year : 0;
  const lastYear = yearBars.length ? yearBars[yearBars.length - 1].year : 0;
  const yearSpan = yearBars.length;
  const yearTicks = (() => {
    if (!yearBars.length) return [];
    const ticks = yearBars.map((b) => b.year).filter((y) => y % 10 === 0);
    const addEdge = (y: number) => {
      if (!ticks.some((t) => Math.abs(t - y) <= 3)) ticks.push(y);
    };
    addEdge(firstYear);
    addEdge(lastYear);
    return ticks.sort((a, b) => a - b);
  })();
  const tickLeft = (year: number) =>
    yearSpan > 1 ? ((year - firstYear + 0.5) / yearSpan) * 100 : 50;

  return (
    <section className="me-panel me-year-panel" aria-label="연도별 본 영화">
      <div className="me-panel-head">
        <h2 className="me-panel-title">연도별 본 영화</h2>
        <span className="me-panel-sub">
          {yearBars.length > 0
            ? `${firstYear}–${lastYear} · 총 ${fmt(watchedCount)}편`
            : "아직 기록이 없어요"}
        </span>
      </div>

      {yearBars.length === 0 ? (
        <div className="me-panel-empty">
          본 영화를 체크하면 연도별 그래프가 그려져요.
        </div>
      ) : (
        <>
          <div
            className="me-year-chart"
            role="img"
            aria-label={`연도별 본 영화 막대 그래프. ${firstYear}년부터 ${lastYear}년까지, 가장 많은 해는 ${
              bestYear ? `${bestYear.year}년 ${bestYear.count}편` : "-"
            }.`}
          >
            <div className="me-year-bars">
              {yearBars.map((b) => (
                <div
                  key={b.year}
                  className="me-year-col"
                  title={`${b.year}년 · ${b.count}편`}
                >
                  {b.count > 0 ? (
                    <span
                      className={`me-year-bar${
                        b.count === yearMax ? " is-peak" : ""
                      }`}
                      style={{
                        height: `${Math.max(4, (b.count / yearMax) * 100)}%`,
                      }}
                    />
                  ) : (
                    <span className="me-year-bar is-zero" />
                  )}
                </div>
              ))}
            </div>
            <div className="me-year-axis" aria-hidden="true">
              {yearTicks.map((y) => (
                <span
                  key={y}
                  className={`me-year-tick${
                    yearSpan > 1 && y === firstYear
                      ? " at-start"
                      : yearSpan > 1 && y === lastYear
                      ? " at-end"
                      : ""
                  }`}
                  style={{ left: `${tickLeft(y)}%` }}
                >
                  {y}
                </span>
              ))}
            </div>
          </div>
          <div className="me-year-foot">
            <span>
              가장 많은 해{" "}
              <b>
                {bestYear ? `${bestYear.year}년 · ${bestYear.count}편` : "-"}
              </b>
            </span>
            <span>
              본 영화가 있는 해{" "}
              <b>{yearBars.filter((b) => b.count > 0).length}개 연도</b>
            </span>
          </div>
        </>
      )}
    </section>
  );
}

/* ============================================================
   /watched 「본 영화」 — 가로 랭킹 바 (많이 본 감독 / 상위 본 영화제)
   ============================================================ */
export function MeRankPanels({
  topDirectors,
  topSeries,
}: {
  topDirectors: MeTopDirector[];
  topSeries: MeTopSeries[];
}) {
  const dirMax = topDirectors.reduce((m, d) => Math.max(m, d.count), 0);
  const seriesMax = topSeries.reduce((m, s) => Math.max(m, s.done), 0);

  return (
    <div className="me-rank-grid">
      <section className="me-panel" aria-label="많이 본 감독">
        <div className="me-panel-head">
          <h2 className="me-panel-title">많이 본 감독</h2>
          <span className="me-panel-sub">
            {topDirectors.length > 0 ? `TOP ${topDirectors.length}` : "기록 없음"}
          </span>
        </div>
        {topDirectors.length === 0 ? (
          <div className="me-panel-empty">
            감독 정보가 있는 본 영화가 아직 없어요.
          </div>
        ) : (
          <ol className="me-rank-list directors">
            {topDirectors.map((d, i) => (
              <li key={d.name}>
                <Link
                  href={d.href}
                  className="me-rank-row"
                  title={`${d.name} 감독 · ${d.count}편`}
                >
                  <span className="me-rank-no">{i + 1}</span>
                  <span className="me-rank-name">{d.name}</span>
                  <span className="me-rank-track" aria-hidden="true">
                    <span
                      className="me-rank-fill green"
                      style={{ width: `${(d.count / dirMax) * 100}%` }}
                    />
                  </span>
                  <span className="me-rank-count">{d.count}편</span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="me-panel" aria-label="상위 본 영화제">
        <div className="me-panel-head">
          <h2 className="me-panel-title">상위 본 영화제</h2>
          <span className="me-panel-sub">
            {topSeries.length > 0 ? `TOP ${topSeries.length}` : "기록 없음"}
          </span>
        </div>
        {topSeries.length === 0 ? (
          <div className="me-panel-empty">
            영화제 수상작을 체크하면 순위가 나타나요.
          </div>
        ) : (
          <ol className="me-rank-list series">
            {topSeries.map((s, i) => (
              <li key={s.slug}>
                <Link
                  href={`/award/${s.slug}`}
                  className="me-rank-row"
                  title={`${s.name} · ${s.done} / ${s.total}편 (${s.pct}%)`}
                >
                  <span className="me-rank-no">{i + 1}</span>
                  <span className="me-rank-name">{s.name}</span>
                  <span className="me-rank-track" aria-hidden="true">
                    <span
                      className="me-rank-fill sky"
                      style={{ width: `${(s.done / seriesMax) * 100}%` }}
                    />
                  </span>
                  <span className="me-rank-count">
                    {s.done}
                    <span className="me-rank-total">/{s.total}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
