// Supabase 연결 설정.
// 환경변수가 비어 있어도 앱은 정상 렌더링·빌드되고,
// 로그인을 시도할 때만 설정 안내 메시지를 보여 준다.

export const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").trim();
export const SUPABASE_ANON_KEY = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "").trim();

export const isSupabaseConfigured =
  SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0;

// 로그인 유도 전에 "방금 누르려던 영화"를 기억해 두는 쿠키 (OAuth 리다이렉트를 건너와야 해서 쿠키 사용)
export const PENDING_MOVIE_COOKIE = "ma_pending_movie";

// 로그인 유도 전에 "누르려던 별점"을 기억해 두는 쿠키 (값: "movie_id:rating")
export const PENDING_RATING_COOKIE = "ma_pending_rating";

// 로그인 유도 전에 "쓰려던 한줄평"을 기억해 두는 쿠키 (값: JSON { m: movie_id, c: comment })
export const PENDING_REVIEW_COOKIE = "ma_pending_review";

export const SUPABASE_CONFIG_HELP =
  "아직 Supabase가 연결되지 않았어요. 프로젝트의 .env.local 파일에 NEXT_PUBLIC_SUPABASE_URL과 NEXT_PUBLIC_SUPABASE_ANON_KEY를 넣고 다시 실행해 주세요. (Vercel이라면 환경변수를 추가한 뒤 재배포) 자세한 순서는 README.md에 정리해 뒀어요.";
