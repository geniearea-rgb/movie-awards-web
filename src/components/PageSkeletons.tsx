import type { CSSProperties } from "react";

/**
 * 라우트 로딩(loading.tsx) 공용 스켈레톤.
 * 서버 응답을 기다리는 동안 실제 화면과 비슷한 자리(50px 상단바 · 필터 줄 · 포스터 그리드 ·
 * /me 대시보드 KPI·링 그리드·리스트)를 다크 배경 위 은은한 shimmer 로 보여 준다.
 * 모든 조각은 장식용이라 aria-hidden, 화면 낭독기에는 sr-only 상태 문구 하나만 노출한다.
 */

const lineStyle = (width: number | string, height: number): CSSProperties => ({
  width,
  height,
});

function TopbarSkeleton() {
  return (
    <header className="topbar topbar-detail" aria-hidden="true">
      <div className="topbar-inner">
        <div className="detail-brand">
          <span className="skel skel-radius-full" style={lineStyle(20, 20)} />
          <span className="skel" style={lineStyle(112, 18)} />
        </div>
        <div className="topbar-actions">
          <span className="skel skel-radius-full" style={lineStyle(54, 24)} />
        </div>
      </div>
    </header>
  );
}

/** 공통 폴백(`/`) — 미니멀 #15FF00 링 스피너 + 불러오는 중... + 은은한 shimmer 줄 */
export function RouteLoadingSkeleton() {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <span className="load-spinner" aria-hidden="true" />
      <p className="route-loading-text">불러오는 중...</p>
      <span className="route-loading-shimmer" aria-hidden="true" />
    </div>
  );
}

/** /me — KPI 4칸 + 도넛 링 그리드 + 리스트 스켈레톤 */
export function MeLoadingSkeleton() {
  return (
    <>
      <TopbarSkeleton />
      <main className="wrap me-wrap" aria-busy="true">
        <span className="sr-only" role="status" aria-live="polite">
          내 기록을 불러오는 중...
        </span>

        <div className="me-dash" aria-hidden="true">
          {/* KPI 4칸 */}
          <div className="me-kpi-strip">
            <div className="me-kpi me-kpi-main">
              <span className="skel" style={lineStyle(48, 11)} />
              <span
                className="skel skel-gap-lg"
                style={lineStyle(150, 28)}
              />
              <span className="skel" style={lineStyle("58%", 11)} />
              <span
                className="skel skel-radius-full skel-gap"
                style={lineStyle("100%", 6)}
              />
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="me-kpi">
                <span className="skel" style={lineStyle(i === 1 ? 58 : 84, 11)} />
                <span className="skel skel-gap-lg" style={lineStyle(72, 24)} />
                <span className="skel" style={lineStyle("66%", 11)} />
              </div>
            ))}
          </div>

          {/* 시각 카드 2열 */}
          <div className="me-chart-grid">
            <div className="me-panel me-year-panel">
              <div className="me-panel-head">
                <span className="skel" style={lineStyle(92, 14)} />
                <span className="skel" style={lineStyle(110, 11)} />
              </div>
              <div className="skel-chart-bars">
                {[38, 64, 46, 82, 58, 94, 70, 52, 78, 44, 86, 60].map((h, i) => (
                  <span
                    key={i}
                    className="skel skel-bar"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="skel-row-between" style={{ marginTop: 12 }}>
                <span className="skel" style={lineStyle(120, 11)} />
                <span className="skel" style={lineStyle(96, 11)} />
              </div>
            </div>

            <div className="me-panel me-rating-panel">
              <div className="me-panel-head">
                <span className="skel" style={lineStyle(76, 14)} />
                <span className="skel" style={lineStyle(104, 11)} />
              </div>
              <div className="skel-chart-bars">
                {[30, 52, 70, 88, 62].map((h, i) => (
                  <span
                    key={i}
                    className="skel skel-bar"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="me-donuts" style={{ marginTop: 14 }}>
                {[0, 1].map((i) => (
                  <div key={i} className="me-donut">
                    <span className="skel skel-ring-sm" />
                    <div className="me-donut-info">
                      <span className="skel" style={lineStyle(64, 11)} />
                      <span className="skel" style={lineStyle(110, 10)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 섹션 제목 + 영화제 정복률 도넛 링 그리드 */}
        <div className="skel-section-title" aria-hidden="true">
          <span className="skel" style={lineStyle(104, 16)} />
          <span className="skel" style={lineStyle(62, 11)} />
        </div>
        <div className="ring-grid" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="ring-card skel-ring-card">
              <span className="skel skel-ring" />
            </div>
          ))}
        </div>

        {/* 내가 본 영화 리스트 */}
        <div className="skel-section-title" aria-hidden="true">
          <span className="skel" style={lineStyle(92, 16)} />
          <span className="skel" style={lineStyle(40, 11)} />
        </div>
        <div className="me-list-toolbar" aria-hidden="true">
          <span className="skel skel-radius-full" style={lineStyle(236, 34)} />
          <span className="skel skel-radius-full" style={lineStyle(104, 34)} />
        </div>
        <ul className="me-row-list me-skel-rows" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <li key={i} className="me-row">
              <span className="skel me-row-poster" />
              <div className="me-row-main">
                <span className="skel" style={lineStyle(`${52 + ((i * 13) % 26)}%`, 14)} />
                <span className="skel" style={lineStyle(`${30 + ((i * 7) % 14)}%`, 10)} />
              </div>
              <span className="skel" style={lineStyle(34, 11)} />
              <div className="me-row-actions">
                <span className="skel skel-radius-full" style={lineStyle(46, 32)} />
                <span className="skel skel-radius-full" style={lineStyle(32, 32)} />
                <span className="skel skel-radius-full" style={lineStyle(82, 32)} />
              </div>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}

/** /festival/[id] · /award/[series] · /director/[slug] — 헤더 자리 + 필터 줄 + 포스터 카드 그리드 */
export function DetailLoadingSkeleton({
  variant = "chips",
  label = "불러오는 중...",
}: {
  variant?: "chips" | "toolbar";
  label?: string;
}) {
  return (
    <>
      <TopbarSkeleton />
      <main className="wrap detail-wrap" aria-busy="true">
        <span className="sr-only" role="status" aria-live="polite">
          {label}
        </span>

        <div className="filter-row" aria-hidden="true">
          {variant === "chips" ? (
            <div className="filter-chips">
              <span className="skel skel-radius-full" style={lineStyle(64, 38)} />
              <span className="skel skel-radius-full" style={lineStyle(104, 38)} />
              <span className="skel skel-radius-full" style={lineStyle(104, 38)} />
            </div>
          ) : (
            <div className="skel-inline" style={{ gap: 10 }}>
              <span className="skel" style={lineStyle(58, 16)} />
              <span className="skel" style={lineStyle(112, 12)} />
            </div>
          )}
          <div className="skel-inline" style={{ gap: 8 }}>
            <span className="load-spinner load-spinner-sm" aria-hidden="true" />
            <span className="skel skel-radius-full" style={lineStyle(44, 32)} />
          </div>
        </div>

        <div className="movie-grid" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="poster-item">
              <div className="skel skel-poster" />
              <div className="skel-meta">
                <span className="skel" style={lineStyle(`${50 + ((i * 11) % 24)}%`, 12)} />
                <span className="skel" style={lineStyle("28%", 10)} />
                <span className="skel" style={lineStyle(`${62 + ((i * 9) % 26)}%`, 10)} />
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
