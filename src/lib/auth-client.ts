import {
  isSupabaseConfigured,
  PENDING_MOVIE_COOKIE,
  SUPABASE_CONFIG_HELP,
} from "./supabase/config";
import { getSupabaseBrowserClient } from "./supabase/client";

/** 로그인은 Google과 Kakao를 지원한다. */
export type OAuthProvider = "google" | "kakao";

export type StartLoginResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "failed"; message: string };

export const PENDING_MOVIE_STORAGE_KEY = "ma_pending_movie";
export { SUPABASE_CONFIG_HELP };

/**
 * 로그인 전에 "방금 누르려던 영화"를 기억해 둔다.
 * - sessionStorage: 브라우저 탭에서 백업용으로 보관
 * - 쿠키: OAuth 인증 후 /auth/callback 서버가 읽어서 DB에 바로 저장
 */
export function rememberPendingMovie(movieId: string): void {
  try {
    window.sessionStorage.setItem(PENDING_MOVIE_STORAGE_KEY, movieId);
  } catch {
    // 시크릿 모드 등에서 sessionStorage가 막혀 있어도 쿠키로 계속 진행
  }
  document.cookie = `${PENDING_MOVIE_COOKIE}=${encodeURIComponent(
    movieId
  )}; Path=/; Max-Age=600; SameSite=Lax`;
}

export function clearPendingMovie(): void {
  try {
    window.sessionStorage.removeItem(PENDING_MOVIE_STORAGE_KEY);
  } catch {
    // ignore
  }
  document.cookie = `${PENDING_MOVIE_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}

/** OAuth 로그인 시작(Google·Kakao 모두 Supabase OAuth). 성공하면 브라우저가 해당 로그인 화면으로 이동한다. */
export async function startOAuthLogin(
  provider: OAuthProvider = "google"
): Promise<StartLoginResult> {
  if (!isSupabaseConfigured) {
    return { ok: false, reason: "not_configured", message: SUPABASE_CONFIG_HELP };
  }

  const supabase = getSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, reason: "not_configured", message: SUPABASE_CONFIG_HELP };
  }

  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      return { ok: false, reason: "failed", message: error.message };
    }
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { ok: false, reason: "failed", message };
  }
}

export function providerLabel(provider: OAuthProvider): string {
  return provider === "google" ? "Google" : "Kakao";
}
