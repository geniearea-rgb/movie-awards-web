"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  getAllMovieIds,
  getFestivalYears,
  getFestivalsSorted,
  TROPHY_IMAGES,
  type Festival,
} from "@/data/festivals";
import { useWatched } from "@/lib/use-watched";
import {
  CheckCircleIcon,
  ChevronDownIcon,
  GoldTrophyIcon,
  SearchIcon,
} from "./icons";
import Poster from "./Poster";
import SearchModal from "./SearchModal";
import SignOutButton from "./SignOutButton";
import UserProgressWidget from "./UserProgressWidget";

type Props = {
  initialWatched: string[];
  isLoggedIn: boolean;
  displayName: string;
  avatarUrl: string | null;
  authError?: string | null;
  /** 로그인 직후 방금 누른 영화가 저장된 경우 그 제목 */
  savedTitle?: string | null;
  saveFailed?: boolean;
};

function DonutGauge({ done, total }: { done: number; total: number }) {
  const size = 52;
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? Math.min(1, Math.max(0, done / total)) : 0;
  const dash = circumference * ratio;

  return (
    <div className="gauge" aria-hidden="true">
      <span className="gauge-plate" />
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--gauge-track)"
          strokeWidth={stroke}
        />
        {ratio > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--green)"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circumference - dash}`}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        )}
      </svg>
      <span className="gauge-label">
        <span className="gauge-done">{done}</span>/{total}
      </span>
    </div>
  );
}

function FestivalCard({
  festival,
  done,
  total,
  isLoggedIn,
}: {
  festival: Festival;
  done: number;
  total: number;
  isLoggedIn: boolean;
}) {
  const trophy = TROPHY_IMAGES[festival.trophy];
  const allDone = total > 0 && done === total;
  const representative = festival.movies[0];

  if (!isLoggedIn) {
    return (
      <Link
        href={`/festival/${festival.id}`}
        className="festival-card card-out"
        aria-label={`${festival.shortTitle} ${festival.date}, 수상작 총 ${total}편`}
      >
        <div className="festival-card-bg" aria-hidden="true">
          {representative && (
            <Poster movie={representative} festival={festival} variant="background" />
          )}
        </div>
        <span className="festival-card-shade" aria-hidden="true" />
        <div className="festival-card-top">
          <h3 className="festival-card-title">{festival.shortTitle}</h3>
          <p className="festival-card-date">{festival.date}</p>
        </div>
        <span className="total-pill">총 {total}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="festival-trophy"
          src={trophy.src}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
      </Link>
    );
  }

  return (
    <Link
      href={`/festival/${festival.id}`}
      className={`festival-card card-in${allDone ? " all-done" : ""}`}
      aria-label={`${festival.shortTitle} ${festival.date}, ${total}편 중 ${done}편 봄`}
    >
      <div className="festival-card-bg" aria-hidden="true">
        {representative && (
          <Poster movie={representative} festival={festival} variant="background" />
        )}
      </div>
      <span className="festival-card-shade" aria-hidden="true" />
      <div className="festival-card-top">
        <h3 className="festival-card-title">{festival.shortTitle}</h3>
        <p className="festival-card-date">{festival.date}</p>
      </div>
      <DonutGauge done={done} total={total} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="festival-trophy"
        src={trophy.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
    </Link>
  );
}

export default function HomeBoard({
  initialWatched,
  isLoggedIn,
  displayName,
  avatarUrl,
  authError,
  savedTitle,
  saveFailed = false,
}: Props) {
  const sortedFestivals = useMemo(() => getFestivalsSorted(), []);
  const years = useMemo(() => getFestivalYears(), []);
  const allMovieIds = useMemo(() => getAllMovieIds(), []);

  const { watched, pendingIds, toggleWatched, toast } = useWatched(
    initialWatched,
    isLoggedIn
  );
  const [yearFilter, setYearFilter] = useState<string>("all");
  const [searchOpen, setSearchOpen] = useState(false);

  const overallTotal = allMovieIds.length;
  const overallDone = useMemo(
    () => allMovieIds.reduce((count, id) => count + (watched.has(id) ? 1 : 0), 0),
    [allMovieIds, watched]
  );

  const activeYear = years.includes(Number(yearFilter)) ? yearFilter : "all";
  const visibleYears =
    activeYear === "all" ? years : years.filter((y) => String(y) === activeYear);

  // 로그인 직후 저장 안내 배너를 한 번 보여 준 뒤 주소창의 ?checked=… ?save=… 를 지운다.
  useEffect(() => {
    if (!savedTitle && !saveFailed) return;
    const url = new URL(window.location.href);
    if (!url.searchParams.has("checked") && !url.searchParams.has("save")) return;
    url.searchParams.delete("checked");
    url.searchParams.delete("save");
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }, [savedTitle, saveFailed]);

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="brand" aria-label="어워드 수상 홈으로">
            <GoldTrophyIcon className="brand-icon" />
            <span className="brand-name">어워드 수상</span>
          </Link>

          <div className="topbar-actions">
            {!isLoggedIn && (
              <Link
                href="/login"
                className="login-hint"
                aria-label="로그인하고 본 영화를 저장하세요"
              >
                <CheckCircleIcon className="login-hint-icon" />
                <span>로그인하고 본 영화를 저장하세요</span>
              </Link>
            )}

            {isLoggedIn && (
              <UserProgressWidget
                displayName={displayName}
                avatarUrl={avatarUrl}
                done={overallDone}
                total={overallTotal}
              />
            )}

            <button
              type="button"
              className="icon-btn"
              aria-label="영화 검색"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon className="icon-btn-glyph" />
            </button>

            {isLoggedIn ? (
              <SignOutButton />
            ) : (
              <Link href="/login" className="login-cta">
                로그인
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="wrap home-wrap">
        {authError && (
          <div className="banner error" role="alert">
            {authError}
          </div>
        )}

        {savedTitle && (
          <div className="banner success" role="status">
            <span>
              방금 누른 <strong>&lsquo;{savedTitle}&rsquo;</strong>를 내 기록에
              저장했어요!
            </span>
            <Link href="/me">내 기록 보기 →</Link>
          </div>
        )}

        {saveFailed && (
          <div className="banner error" role="alert">
            로그인은 됐지만 방금 누른 영화를 저장하지 못했어요. Supabase SQL
            Editor에서 <code>supabase/schema.sql</code>을 실행했는지 확인한 뒤
            영화제 화면에서 다시 체크해 주세요.
          </div>
        )}

        {visibleYears.map((year, index) => {
          const festivals = sortedFestivals.filter((f) => f.year === year);
          return (
            <section key={year} className="year-section">
              <div className="section-head">
                <div className="section-head-left">
                  <h2 className="section-heading">{year} 수상작</h2>
                  {index === 0 && !isLoggedIn && (
                    <span className="section-hint">
                      수상작중 내가 본 영화는 ?
                    </span>
                  )}
                </div>
                {index === 0 && (
                  <div className="year-filter">
                    <select
                      className="year-select"
                      aria-label="연도 선택"
                      value={activeYear}
                      onChange={(event) => setYearFilter(event.target.value)}
                    >
                      <option value="all">전체</option>
                      {years.map((y) => (
                        <option key={y} value={String(y)}>
                          {y}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon className="year-select-caret" />
                  </div>
                )}
              </div>

              <div className="festival-grid">
                {festivals.map((festival) => {
                  const done = festival.movies.filter((m) =>
                    watched.has(m.id)
                  ).length;
                  return (
                    <FestivalCard
                      key={festival.id}
                      festival={festival}
                      done={done}
                      total={festival.movies.length}
                      isLoggedIn={isLoggedIn}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        watched={watched}
        pendingIds={pendingIds}
        onToggle={toggleWatched}
        isLoggedIn={isLoggedIn}
      />

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}

      {isLoggedIn && displayName && (
        <span className="sr-only">{displayName} 님으로 로그인됨</span>
      )}
    </>
  );
}
