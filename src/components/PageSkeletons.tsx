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
        <nav className="topnav">
          <span className="skel skel-radius-full" style={lineStyle(48, 30)} />
          <span className="skel skel-radius-full" style={lineStyle(72, 30)} />
          <span className="skel skel-radius-full" style={lineStyle(72, 30)} />
        </nav>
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

const skelRow = (i: number) => (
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
);

const skelRatePanel = (wide: boolean, className = "") => (
  <div
    className={`me-panel me-rate-panel${wide ? " me-rate-wide" : ""}${
      className ? ` ${className}` : ""
    }`}
  >
    <div className="me-panel-head">
      <span className="skel" style={lineStyle(88, 14)} />
      <span className="skel" style={lineStyle(96, 11)} />
    </div>
    <div className="me-rate-body">
      <span className="skel skel-ring-sm" />
      <div className="me-rate-info">
        <span className="skel" style={lineStyle(wide ? 170 : 150, 12)} />
        <span className="skel" style={lineStyle(110, 10)} />
      </div>
    </div>
  </div>
);

/** /me — 내 기록: 좌우 2열 대칭(별점 상단·TOP 10 / 한줄평 작성률·목록) 스켈레톤 */
export function MeLoadingSkeleton() {
  return (
    <>
      <TopbarSkeleton />
      <main className="wrap me-wrap" aria-busy="true">
        <span className="sr-only" role="status" aria-live="polite">
          내 기록을 불러오는 중...
        </span>

        <div className="me-board" aria-hidden="true">
          {/* 왼쪽 열 상단 — 별점 분포 | 별점 작성률 */}
          <div className="me-rating-top">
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
            </div>
            {skelRatePanel(false, "me-rate-compact")}
          </div>

          {/* 왼쪽 열 하단 — 별점 기록 TOP 10 */}
          <div className="me-panel me-card-list me-col-top10">
            <div className="me-panel-head">
              <span className="skel" style={lineStyle(112, 14)} />
              <span className="skel" style={lineStyle(120, 11)} />
            </div>
            <ul className="me-row-list me-skel-rows">
              {Array.from({ length: 4 }).map((_, i) => skelRow(i))}
            </ul>
          </div>

          {/* 오른쪽 열 상단 — 한줄평 작성률 */}
          {skelRatePanel(true, "me-col-reviewrate")}

          {/* 오른쪽 열 하단 — 한줄평 목록 */}
          <div className="me-panel me-card-list me-col-reviews">
            <div className="me-panel-head">
              <span className="skel" style={lineStyle(96, 14)} />
              <span className="skel" style={lineStyle(100, 11)} />
            </div>
            <ul className="me-row-list me-skel-rows">
              {Array.from({ length: 3 }).map((_, i) => skelRow(i + 4))}
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}

/** /watched — 본 영화: KPI 2칸 · 연도별 막대 · 랭킹 2열 · 정복률 링 그리드 스켈레톤 */
export function WatchedLoadingSkeleton() {
  return (
    <>
      <TopbarSkeleton />
      <main className="wrap me-wrap" aria-busy="true">
        <span className="sr-only" role="status" aria-live="polite">
          본 영화를 불러오는 중...
        </span>

        <div className="me-dash" aria-hidden="true">
          <div className="me-kpi-strip is-watched">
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
            <div className="me-kpi">
              <span className="skel" style={lineStyle(84, 11)} />
              <span className="skel skel-gap-lg" style={lineStyle(72, 24)} />
              <span className="skel" style={lineStyle("66%", 11)} />
            </div>
          </div>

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
          </div>

          <div className="me-rank-grid">
            {[0, 1].map((col) => (
              <div key={col} className="me-panel">
                <div className="me-panel-head">
                  <span className="skel" style={lineStyle(84, 14)} />
                  <span className="skel" style={lineStyle(42, 11)} />
                </div>
                {[0, 1, 2, 3].map((row) => (
                  <div key={row} className="me-rank-row">
                    <span className="skel" style={lineStyle(12, 11)} />
                    <span className="skel" style={lineStyle(78, 12)} />
                    <span
                      className="skel skel-radius-full"
                      style={lineStyle(`${48 + row * 14}%`, 8)}
                    />
                    <span className="skel" style={lineStyle(26, 11)} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="skel-section-title" aria-hidden="true">
          <span className="skel" style={lineStyle(104, 16)} />
          <span className="skel" style={lineStyle(92, 11)} />
        </div>
        <div className="ring-grid" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="ring-card skel-ring-card">
              <span className="skel skel-ring" />
            </div>
          ))}
        </div>

        {/* 찜 — /me 에서 옮겨 온 섹션 */}
        <div
          className="me-panel me-card-list watched-watchlist"
          aria-hidden="true"
        >
          <div className="me-panel-head">
            <span className="skel" style={lineStyle(40, 14)} />
            <span className="skel" style={lineStyle(36, 11)} />
          </div>
          <ul className="me-row-list me-skel-rows">
            {Array.from({ length: 2 }).map((_, i) => skelRow(i + 8))}
          </ul>
        </div>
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
