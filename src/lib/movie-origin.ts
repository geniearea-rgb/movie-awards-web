/**
 * 영화 상세(`/movie/[id]`)·감독(`/director/[slug]`)·배우(`/actor/[name]`) 페이지의 "<" 뒤로가기·히스토리 원점 관리.
 *
 * 탐색 그룹(exploration) = `/movie/*` ∪ `/director/*` ∪ `/actor/*`
 *  - 영화 → 같은 감독의 다른 수상작, 영화 ↔ 감독 ↔ 배우 페이지, 감독·배우 → 다른 작품 이동은 모두
 *    `<Link replace>` 로 이동해 히스토리 엔트리를 쌓지 않는다.
 *  - 그래서 이 그룹 안에서 아무리 오가도 히스토리에는 "그룹에 처음 들어온 직전 페이지(원점)"
 *    바로 위의 엔트리 한 칸만 남는다 → 브라우저 뒤로가기 1회로 원점에 도착한다.
 *  - `<` 버튼도 브라우저 뒤로가기와 똑같이 `router.back()` 으로 그 한 칸을 pop 한다.
 *    (예전에는 `router.replace(origin)` 으로 이동해서 원점 엔트리가 두 번 겹쳤고,
 *     그 상태에서 뒤로가기를 한 번 더 누르면 같은 페이지만 다시 나와 홈으로 못 갔다.)
 *
 * 원점(origin) 규칙:
 *  - 탐색 그룹이 "아닌" 페이지(홈·영화제·시상식·본 영화·내 기록·보고싶은 영화 등)에 있을 때만
 *    그 URL 을 sessionStorage 에 원점 후보로 기억한다. 탐색 그룹 안에서는 덮어쓰지 않는다.
 *  - 비-탐색 페이지 → 탐색 그룹으로 push 로 들어오면 그 직전 페이지가 원점이고, 바로 이전
 *    히스토리 엔트리가 그 페이지이므로 canBack=true.
 *  - 직접 주소로 열었거나(원점 없음) 새 탭에서 링크로 처음 열었거나(뒤로 갈 엔트리 없음)를 구분한다.
 *    - 원점 없음(직접 접속)          → 호출부에서 `router.replace("/")`
 *    - 원점은 있고 canBack=false(새 탭) → 호출부에서 `router.replace(origin)`
 */

export const MOVIE_ORIGIN_KEY = "ma_movie_origin_v2";

export type MovieOriginState = {
  /** 저장 형식 버전 */
  v: 2;
  /** 탐색 그룹에 들어오기 직전에 본 페이지 URL (pathname + search + hash) */
  origin: string;
  /** 현재 히스토리 엔트리의 바로 이전 엔트리가 origin 인가 (이 탭에서 push 로 들어왔는가) */
  canBack: boolean;
};

/** `/movie` 또는 `/movie/...` 경로인가 */
export function isMoviePath(pathname: string): boolean {
  return pathname === "/movie" || pathname.startsWith("/movie/");
}

/** `/director` 또는 `/director/...` 경로인가 */
export function isDirectorPath(pathname: string): boolean {
  return pathname === "/director" || pathname.startsWith("/director/");
}

/** `/actor` 또는 `/actor/...` 경로인가 */
export function isActorPath(pathname: string): boolean {
  return pathname === "/actor" || pathname.startsWith("/actor/");
}

/** 영화·감독·배우를 오가는 "탐색 그룹" 경로인가 (서로 replace 로 이동해 히스토리를 공유한다) */
export function isExplorationPath(pathname: string): boolean {
  return isMoviePath(pathname) || isDirectorPath(pathname) || isActorPath(pathname);
}

/** 로그인·인증 경로 — 원점으로 삼지도, 원점을 덮어쓰지도 않는다 */
function isExcludedPath(pathname: string): boolean {
  return (
    pathname === "/login" ||
    pathname.startsWith("/api/") ||
    pathname.startsWith("/auth/")
  );
}

/** 같은 사이트 내부의 "비-탐색" 페이지 경로("/...")인지 — "//evil.com", "javascript:" 등은 거른다 */
function isSafeOriginUrl(value: string): boolean {
  if (!value.startsWith("/") || value.startsWith("//")) return false;
  if (value.startsWith("/\\")) return false;
  const path = value.split(/[?#]/)[0] ?? "";
  if (!path.startsWith("/")) return false;
  return !isExplorationPath(path) && !isExcludedPath(path);
}

function currentUrl(): string {
  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}

/** sessionStorage 에 저장된 원점 상태 — 없거나 형식이 깨졌으면 null */
export function readMovieOriginState(): MovieOriginState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(MOVIE_ORIGIN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<MovieOriginState> | null;
    if (!parsed || parsed.v !== 2) return null;
    if (typeof parsed.origin !== "string" || !isSafeOriginUrl(parsed.origin)) {
      return null;
    }
    return {
      v: 2,
      origin: parsed.origin,
      canBack: parsed.canBack === true,
    };
  } catch {
    return null;
  }
}

function writeMovieOriginState(origin: string, canBack: boolean): void {
  try {
    const state: MovieOriginState = { v: 2, origin, canBack };
    sessionStorage.setItem(MOVIE_ORIGIN_KEY, JSON.stringify(state));
  } catch {
    // sessionStorage 를 못 쓰면 저장하지 않는다 (뒤로가기는 홈으로)
  }
}

function clearMovieOriginState(): void {
  try {
    sessionStorage.removeItem(MOVIE_ORIGIN_KEY);
  } catch {
    // ignore
  }
}

/** 같은 사이트 리퍼러의 경로(전체 이동으로 들어온 경우) — 없거나 외부면 null */
function sameSiteReferrerUrl(): string | null {
  if (typeof document === "undefined" || !document.referrer) return null;
  try {
    const ref = new URL(document.referrer);
    if (ref.origin !== window.location.origin) return null;
    return `${ref.pathname}${ref.search}${ref.hash}`;
  } catch {
    return null;
  }
}

/** 이 문서가 어떻게 열렸는지: "navigate" | "reload" | "back_forward" */
function documentNavigationType(): string {
  try {
    const entry = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;
    return entry?.type ?? "navigate";
  } catch {
    return "navigate";
  }
}

/**
 * 경로가 바뀔 때마다 원점 상태를 갱신한다. 루트 레이아웃의 MovieOriginTracker 가 호출한다.
 *
 * @param currentPathname  지금 화면의 pathname
 * @param previousPathname 직전 화면의 pathname (이 문서의 첫 진입이면 null)
 */
export function trackMovieOrigin(
  currentPathname: string,
  previousPathname: string | null
): void {
  if (typeof window === "undefined") return;

  // 로그인·인증 경로는 원점 판단에 끼어들지 않는다 (로그인 후 원래 화면으로 돌아오는 흐름 보호)
  if (isExcludedPath(currentPathname)) return;

  if (isExplorationPath(currentPathname)) {
    if (previousPathname === null) {
      // ── 이 문서의 첫 진입 (새 탭 · 새로고침 · 직접 주소 · 전체 이동) ──
      const navType = documentNavigationType();
      if (navType === "reload") {
        // 새로고침: 히스토리 스택과 원점이 그대로다. 저장된 상태가 있으면 유지한다.
        if (readMovieOriginState()) return;
      } else if (navType === "back_forward") {
        // 문서 단위 back/forward(앱 안 이동은 popstate 로 처리됨): 직전 엔트리를 알 수 없으니 초기화
        clearMovieOriginState();
        return;
      }

      const ref = sameSiteReferrerUrl();
      if (ref && isSafeOriginUrl(ref)) {
        // 전체 이동으로 같은 사이트의 비-탐색 페이지에서 링크를 따라온 경우
        // 리퍼러 페이지가 곧 직전 히스토리 엔트리다. (새 탭이면 history.length 가 1)
        writeMovieOriginState(ref, window.history.length > 1);
        return;
      }
      // 리퍼러가 없거나, 탐색 그룹 내부 페이지·로그인 등에서 전체 이동해 온 경우 → 직접 접속으로 본다
      clearMovieOriginState();
      return;
    }

    // ── 클라이언트 내비게이션 ──
    if (isExplorationPath(previousPathname) || isExcludedPath(previousPathname)) {
      // 탐색 그룹 내부 이동(replace) 또는 로그인 왕복: 기존 원점·canBack 유지
      return;
    }

    // 비-탐색 페이지 → 탐색 그룹으로 push 로 들어옴:
    // 그 직전 페이지가 원점이고 바로 이전 히스토리 엔트리다.
    const stored = readMovieOriginState();
    const origin = stored?.origin ?? previousPathname;
    writeMovieOriginState(origin, window.history.length > 1);
    return;
  }

  // ── 비-탐색 페이지: 다음에 탐색 그룹으로 들어올 때의 원점 후보로 저장 ──
  const url = currentUrl();
  if (isSafeOriginUrl(url)) {
    writeMovieOriginState(url, false);
  }
}

/** 뒤로가기 버튼이 참고할 현재 원점 상태 — 없으면 null (직접 접속) */
export function getMovieOrigin(): MovieOriginState | null {
  return readMovieOriginState();
}
