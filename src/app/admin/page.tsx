import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import FloatingBackButton from "@/components/FloatingBackButton";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import SignOutButton from "@/components/SignOutButton";
import TopNav from "@/components/TopNav";
import { GoldTrophyIcon } from "@/components/icons";
import { isAdminEmail } from "@/lib/admin";
import { fetchAdminStats } from "@/lib/admin-stats";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/watched";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// 관리자 전용 페이지 — 검색엔진 색인·미리보기를 막는다.
export const metadata: Metadata = {
  title: "관리자 회원 현황 · AWARDSEEN",
  robots: { index: false, follow: false },
  alternates: { canonical: "/admin" },
};

/** KST(Asia/Seoul) 기준 "YYYY-MM-DD HH:MM" — 서버 SSR HTML 이라 하이드레이션 불일치가 없다. */
const KST_FORMATTER = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function fmtKstDateTime(iso: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  const parts = KST_FORMATTER.formatToParts(date);
  const pick = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${pick("year")}-${pick("month")}-${pick("day")} ${pick("hour")}:${pick("minute")}`;
}

function fmtNum(n: number): string {
  return n.toLocaleString("ko-KR");
}

function Topbar({ isAdmin }: { isAdmin: boolean }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="brand" aria-label="AWARDSEEN 홈으로">
          <GoldTrophyIcon className="brand-icon" />
          <span className="brand-name">AWARDSEEN</span>
        </Link>

        <TopNav isLoggedIn isAdmin={isAdmin} />

        <div className="topbar-actions">
          <SignOutButton />
        </div>
      </div>
    </header>
  );
}

/** KPI 카드 1장 — 값이 null 이면 "SQL 실행 필요" 배지를 보여 준다. */
function AdminKpi({
  label,
  value,
  unit,
  accent,
  sub,
}: {
  label: string;
  value: number | null;
  unit?: string;
  accent?: "green" | "sky";
  sub: string;
}) {
  return (
    <section className="admin-kpi">
      <span className="admin-kpi-label">{label}</span>
      {value === null ? (
        <span className="admin-kpi-missing">SQL 실행 필요</span>
      ) : (
        <span className="admin-kpi-value">
          <span className={`admin-kpi-num${accent ? ` acc-${accent}` : ""}`}>
            {fmtNum(value)}
          </span>
          {unit && <span className="admin-kpi-unit">{unit}</span>}
        </span>
      )}
      <span className="admin-kpi-sub">{sub}</span>
    </section>
  );
}

/**
 * /admin — 관리자 전용 회원·활동 현황.
 *
 * 3중 잠금:
 * 1) 이 페이지의 서버 가드 — 비로그인은 /login, 관리자가 아니면 차단 안내(데이터 fetch 없음).
 * 2) 상단바 `관리` 링크 — 관리자로 로그인했을 때만 DOM 에 렌더링된다(TopNav isAdmin).
 * 3) DB/RPC — Supabase 의 get_admin_stats() 함수가 JWT 이메일을 다시 검사한다.
 *
 * AdSense 는 루트 layout 의 <head> 한 곳에서만 다루므로 이 페이지는 광고와 무관하다.
 */
export default async function AdminPage() {
  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);

  if (!user) {
    redirect("/login");
  }

  const admin = isAdminEmail(user.email);

  // ---- 일반 사용자: 차단 안내만 보여 준다. 관리자 통계 RPC 는 아예 호출하지 않는다. ----
  if (!admin) {
    return (
      <>
        <Topbar isAdmin={false} />

        <main className="wrap admin-wrap">
          <section className="admin-denied" role="alert">
            <span className="admin-denied-badge">403</span>
            <h1 className="admin-denied-title">접근 권한이 없어요</h1>
            <p className="admin-denied-text">
              이 페이지는 관리자 전용이에요. 회원 현황은 관리자 계정으로
              로그인했을 때만 볼 수 있어요.
            </p>
            <Link href="/" className="admin-denied-home">
              홈으로 돌아가기
            </Link>
          </section>
        </main>

        <ScrollToTopButton />
        <FloatingBackButton />
      </>
    );
  }

  const result = await fetchAdminStats(supabase);
  const stats = result.ok ? result.stats : null;
  const notInstalled = !result.ok && result.reason === "not_installed";
  const forbidden = !result.ok && result.reason === "forbidden";
  const otherError = !result.ok && !notInstalled && !forbidden;

  const activeRatio =
    stats && stats.total_users > 0 && stats.active_watchers !== null
      ? Math.round((stats.active_watchers / stats.total_users) * 100)
      : null;

  return (
    <>
      <Topbar isAdmin />

      <main className="wrap admin-wrap">
        <div className="admin-head">
          <div className="admin-head-text">
            <span className="admin-badge">ADMIN</span>
            <h1 className="admin-title">회원 · 활동 현황</h1>
            <p className="admin-sub">
              관리자 계정에만 보이는 페이지예요 · 기준 시각{" "}
              {fmtKstDateTime(new Date().toISOString())} (KST)
            </p>
          </div>
          <a href="/admin" className="admin-refresh">
            새로고침
          </a>
        </div>

        {notInstalled && (
          <>
            <div className="banner admin-banner warn" role="status">
              <span>
                Supabase SQL Editor에서{" "}
                <code>supabase/add-admin-stats.sql</code>을 실행해 주세요.
              </span>
            </div>

            <section
              className="admin-panel admin-setup"
              aria-labelledby="admin-setup-title"
            >
              <div className="admin-panel-head">
                <h2 className="admin-panel-title" id="admin-setup-title">
                  아직 통계 함수가 없어요
                </h2>
                <span className="admin-panel-sub">
                  한 번만 실행하면 계속 쓸 수 있어요
                </span>
              </div>
              <ol className="admin-setup-steps">
                <li>
                  Supabase 대시보드에 들어가 왼쪽 <code>&gt;_ SQL Editor</code>{" "}
                  → <code>+ New query</code>를 눌러요.
                </li>
                <li>
                  프로젝트의 <code>supabase/add-admin-stats.sql</code> 내용을
                  통째로 붙여넣어요.
                </li>
                <li>
                  <code>Run</code>을 누른 뒤 이 페이지에서{" "}
                  <code>새로고침</code>을 눌러요.
                </li>
              </ol>
              <p className="admin-setup-note">
                이 SQL은 <code>geniearea@gmail.com</code> 계정으로 로그인했을
                때만 실행되는 관리자 전용 함수를 만들어요. 일반 회원은 호출할
                수 없어요.
              </p>
            </section>
          </>
        )}

        {forbidden && (
          <div className="banner error admin-banner" role="alert">
            관리자 권한 확인에 실패했어요. 관리자 계정으로 다시 로그인해
            주세요.
          </div>
        )}

        {otherError && (
          <div className="banner error admin-banner" role="alert">
            회원 현황을 불러오지 못했어요. 잠시 후 새로고침해 주세요.
            {result.ok ? null : (
              <>
                {" "}
                <code className="admin-error-code">{result.message}</code>
              </>
            )}
          </div>
        )}

        {stats && (
          <div className="admin-dash">
            <div className="admin-kpi-grid">
              <AdminKpi
                label="총 가입자 수"
                value={stats.total_users}
                unit="명"
                accent="green"
                sub="누적 가입 회원 (auth.users)"
              />
              <AdminKpi
                label="오늘 신규 가입"
                value={stats.users_today}
                unit="명"
                accent="sky"
                sub="오늘 00:00 ~ 지금 (KST)"
              />
              <AdminKpi
                label="최근 7일 신규 가입"
                value={stats.users_last_7d}
                unit="명"
                sub="지금부터 7일 전 이후"
              />
              <AdminKpi
                label="활성 유저"
                value={stats.active_watchers}
                unit="명"
                accent="green"
                sub={
                  activeRatio !== null
                    ? `본 영화 1편 이상 체크 · 전체의 ${activeRatio}%`
                    : "본 영화 1편 이상 체크"
                }
              />
              <AdminKpi
                label="누적 본 영화 체크"
                value={stats.total_watched}
                unit="건"
                sub="watched_movies 전체"
              />
              <AdminKpi
                label="별점"
                value={stats.total_ratings}
                unit="건"
                sub="movie_ratings 전체"
              />
              <AdminKpi
                label="한줄평"
                value={stats.total_reviews}
                unit="건"
                sub="movie_reviews 전체"
              />
              <AdminKpi
                label="찜하기"
                value={stats.total_watchlist}
                unit="건"
                sub={
                  stats.total_watchlist === null
                    ? "watchlist 테이블 없음 · add-watchlist.sql"
                    : "watchlist 전체"
                }
              />
            </div>

            <section
              className="admin-panel"
              aria-labelledby="admin-recent-title"
            >
              <div className="admin-panel-head">
                <h2 className="admin-panel-title" id="admin-recent-title">
                  최근 가입자 10명
                </h2>
                <span className="admin-panel-sub">
                  최근 가입순 · 시간은 KST
                </span>
              </div>

              {stats.recent_signups.length === 0 ? (
                <p className="admin-panel-empty">
                  아직 가입한 회원이 없어요.
                </p>
              ) : (
                <div
                  className="admin-signup-table"
                  role="table"
                  aria-label="최근 가입자 10명"
                >
                  <div className="admin-signup-row head" role="row">
                    <span role="columnheader">이메일</span>
                    <span role="columnheader">가입일 (KST)</span>
                    <span role="columnheader">최근 접속 (KST)</span>
                  </div>
                  {stats.recent_signups.map((signup, index) => (
                    <div
                      className="admin-signup-row"
                      role="row"
                      key={`${signup.email ?? "user"}-${signup.created_at}-${index}`}
                    >
                      <span className="admin-signup-email" role="cell">
                        {signup.email ?? "—"}
                      </span>
                      <span
                        className="admin-signup-date"
                        role="cell"
                        data-label="가입"
                      >
                        {fmtKstDateTime(signup.created_at)}
                      </span>
                      <span
                        className="admin-signup-date"
                        role="cell"
                        data-label="최근 접속"
                      >
                        {fmtKstDateTime(signup.last_sign_in_at)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      <ScrollToTopButton />
      <FloatingBackButton />
    </>
  );
}
