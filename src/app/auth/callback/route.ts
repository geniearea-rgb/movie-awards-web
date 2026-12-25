import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { clearPendingCookies, savePendingAuthActions } from "@/lib/auth-pending";
import { getPublicOrigin } from "@/lib/google-oauth";
import {
  isSupabaseConfigured,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
} from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

/**
 * Supabase OAuth(Google·Kakao) 로그인 인증이 끝나 돌아오는 콜백.
 * 1) code → 세션 교환
 * 2) 로그인 전에 눌렀던 영화(ma_pending_movie 쿠키)가 있으면 watched_movies에 자동 저장
 * 3) / (메인 페이지) 로 이동 — 상단 프로필/관람달성률 위젯을 누르면 /me 내 기록으로 이동
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const origin = getPublicOrigin(request, new URL(request.url));
  const code = searchParams.get("code");
  const oauthError = searchParams.get("error");
  const oauthErrorDescription = searchParams.get("error_description");

  if (!isSupabaseConfigured) {
    return NextResponse.redirect(new URL("/?auth_error=config", origin));
  }

  if (oauthError) {
    console.warn("[auth/callback] OAuth error:", oauthError, oauthErrorDescription);
    const code =
      oauthError === "access_denied" ? "cancelled" : "failed";
    return NextResponse.redirect(new URL(`/?auth_error=${code}`, origin));
  }

  if (!code) {
    return NextResponse.redirect(new URL("/?auth_error=failed", origin));
  }

  // 세션 쿠키를 최종 리다이렉트 응답에 그대로 실어 보내기 위한 임시 응답
  let sessionResponse = NextResponse.next({ request });

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        sessionResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          sessionResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) {
    console.error("[auth/callback] exchangeCodeForSession failed:", error?.message);
    return NextResponse.redirect(new URL("/?auth_error=failed", origin));
  }

  const { pendingMovieId, saveFailed } = await savePendingAuthActions(
    supabase,
    request,
    data.user.id
  );

  const redirectUrl = new URL("/", origin);
  if (pendingMovieId) redirectUrl.searchParams.set("checked", pendingMovieId);
  if (saveFailed) redirectUrl.searchParams.set("save", "error");

  const redirectResponse = NextResponse.redirect(redirectUrl);

  // exchangeCodeForSession이 쓴 세션 쿠키를 리다이렉트 응답으로 옮긴다.
  for (const cookie of sessionResponse.cookies.getAll()) {
    redirectResponse.cookies.set(cookie);
  }

  // 사용한 대기 쿠키는 지운다.
  clearPendingCookies(redirectResponse);
  redirectResponse.headers.set("Cache-Control", "private, no-store");

  return redirectResponse;
}
