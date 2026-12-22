/**
 * 영화 상세(`/movie/[id]`)의 "<" 뒤로가기가 돌아갈 "원점" 페이지 관리.
 *
 * - 사용자가 영화가 아닌 페이지(영화제·시상식·감독·홈·본 영화·내 기록·보고싶은 영화 등)를
 *   보고 있으면 그 URL 을 sessionStorage 에 원점으로 저장한다.
 * - 영화 상세 → 영화 상세("같은 감독의 다른 수상작") 이동에서는 원점을 덮어쓰지 않는다.
 *   (그 카드들은 `replace` 로 이동해 히스토리도 쌓이지 않으므로 브라우저 뒤로가기 한 번에도
 *   원점으로 돌아간다.)
 * - 직접 주소를 열어 저장값·같은 사이트 리퍼러가 없으면 null → 호출부에서 홈("/")으로 보낸다.
 */

export const MOVIE_ORIGIN_KEY = "ma_movie_origin_v1";

/** `/movie` 또는 `/movie/...` 경로인가 */
export function isMoviePath(pathname: string): boolean {
  return pathname === "/movie" || pathname.startsWith("/movie/");
}

/** 같은 사이트 내부 경로("/...")인지 — "//evil.com", "javascript:" 등은 거른다 */
function isSafeOrigin(value: string): boolean {
  if (!value.startsWith("/") || value.startsWith("//")) return false;
  if (value.startsWith("/\\")) return false;
  const path = value.split(/[?#]/)[0] ?? "";
  return !isMoviePath(path) && path !== "/login";
}

/** sessionStorage 에 저장된 원점 — 없으면 null */
export function readStoredMovieOrigin(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = sessionStorage.getItem(MOVIE_ORIGIN_KEY);
    return saved && isSafeOrigin(saved) ? saved : null;
  } catch {
    return null;
  }
}

/** 현재 페이지가 영화 상세가 아니면 "영화 상세로 들어오기 직전 페이지"로 저장한다. */
export function rememberMovieOrigin(): void {
  if (typeof window === "undefined") return;
  const { pathname, search, hash } = window.location;
  // 영화 → 영화 이동 중에는 처음 들어왔던 원점을 그대로 유지한다.
  if (isMoviePath(pathname)) return;
  // 로그인·인증 경로는 원점으로 삼지 않는다 (로그인 후 router.back() 으로 영화 페이지에 돌아오므로).
  if (
    pathname === "/login" ||
    pathname.startsWith("/api/") ||
    pathname.startsWith("/auth/")
  ) {
    return;
  }
  try {
    sessionStorage.setItem(MOVIE_ORIGIN_KEY, `${pathname}${search}${hash}`);
  } catch {
    // sessionStorage 를 못 쓰면 저장하지 않는다 (뒤로가기는 홈으로)
  }
}

/**
 * 뒤로가기 버튼이 이동할 원점 URL.
 * 1) sessionStorage 저장값 (이 탭에서 영화 상세로 들어오기 직전에 본 페이지)
 * 2) 없으면 같은 사이트 리퍼러의 경로 (새 탭에서 링크로 바로 열어 온 경우)
 * 3) 둘 다 없으면 null → 호출부에서 홈("/")으로 보낸다.
 */
export function getMovieOrigin(): string | null {
  const stored = readStoredMovieOrigin();
  if (stored) return stored;
  if (typeof document === "undefined") return null;
  try {
    if (!document.referrer) return null;
    const ref = new URL(document.referrer);
    if (ref.origin !== window.location.origin) return null;
    const candidate = `${ref.pathname}${ref.search}${ref.hash}`;
    return isSafeOrigin(candidate) ? candidate : null;
  } catch {
    return null;
  }
}
