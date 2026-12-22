import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { clearPendingCookies, savePendingAuthActions } from "@/lib/auth-pending";
import {
  getGoogleCallbackUrl,
  getGoogleClientId,
  getGoogleClientSecret,
  getGoogleTokenEndpoint,
  getPublicOrigin,
  GOOGLE_OAUTH_NONCE_COOKIE,
  GOOGLE_OAUTH_STATE_COOKIE,
  isCustomGoogleOAuthConfigured,
  timingSafeEqualStr,
} from "@/lib/google-oauth";
import {
  isSupabaseConfigured,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
} from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

/** OAuth 임시 쿠키(state·nonce)를 지우면서 리다이렉트 */
function redirectClearingOAuthCookies(target: URL): NextResponse {
  const response = NextResponse.redirect(target, 302);
  response.cookies.set(GOOGLE_OAUTH_STATE_COOKIE, "", { path: "/", maxAge: 0 });
  response.cookies.set(GOOGLE_OAUTH_NONCE_COOKIE, "", { path: "/", maxAge: 0 });
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

function fail(origin: string): NextResponse {
  return redirectClearingOAuthCookies(new URL("/?auth_error=failed", origin));
}

/**
 * 자체 Google OAuth 콜백.
 * 1) state 검증 → Google token 엔드포인트에서 code 를 id_token 으로 교환
 * 2) Supabase signInWithIdToken(provider: "google", token: id_token, nonce: rawNonce)로 세션 생성
 * 3) 로그인 직전에 눌렀던 영화·별점·한줄평 쿠키를 계정에 반영하고 / 로 이동
 */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const origin = getPublicOrigin(request, url);
  const searchParams = url.searchParams;

  if (!isSupabaseConfigured || !isCustomGoogleOAuthConfigured()) {
    return redirectClearingOAuthCookies(new URL("/?auth_error=config", origin));
  }

  const oauthError = searchParams.get("error");
  if (oauthError) {
    console.warn(
      "[api/auth/google/callback] OAuth error:",
      oauthError,
      searchParams.get("error_description")
    );
    const code = oauthError === "access_denied" ? "cancelled" : "failed";
    return redirectClearingOAuthCookies(new URL(`/?auth_error=${code}`, origin));
  }

  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const stateCookie = request.cookies.get(GOOGLE_OAUTH_STATE_COOKIE)?.value ?? "";
  const nonceCookie = request.cookies.get(GOOGLE_OAUTH_NONCE_COOKIE)?.value ?? "";

  if (
    !code ||
    !state ||
    !stateCookie ||
    !nonceCookie ||
    !timingSafeEqualStr(state, stateCookie)
  ) {
    console.warn("[api/auth/google/callback] invalid code/state/nonce cookie");
    return fail(origin);
  }

  // code → id_token 교환 (client_secret 은 서버에서만 쓰고 로그에 남기지 않는다)
  let tokenResponse: Response;
  try {
    tokenResponse = await fetch(getGoogleTokenEndpoint(), {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: new URLSearchParams({
        code,
        client_id: getGoogleClientId(),
        client_secret: getGoogleClientSecret(),
        redirect_uri: getGoogleCallbackUrl(origin),
        grant_type: "authorization_code",
      }).toString(),
      cache: "no-store",
    });
  } catch (err) {
    console.error(
      "[api/auth/google/callback] token endpoint request failed:",
      err instanceof Error ? err.message : String(err)
    );
    return fail(origin);
  }

  if (!tokenResponse.ok) {
    console.error(
      "[api/auth/google/callback] token endpoint returned:",
      tokenResponse.status
    );
    return fail(origin);
  }

  let tokenJson: { id_token?: unknown } | null = null;
  try {
    tokenJson = (await tokenResponse.json()) as { id_token?: unknown };
  } catch {
    tokenJson = null;
  }
  const idToken = typeof tokenJson?.id_token === "string" ? tokenJson.id_token : "";
  if (!idToken) {
    console.error("[api/auth/google/callback] token response has no id_token");
    return fail(origin);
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

  // Supabase가 id_token 안의 hashed nonce(sha256(rawNonce))를 검증하므로 rawNonce 를 넘긴다.
  const { data, error } = await supabase.auth.signInWithIdToken({
    provider: "google",
    token: idToken,
    nonce: nonceCookie,
  });
  if (error || !data.user) {
    console.error("[api/auth/google/callback] signInWithIdToken failed:", error?.message);
    return fail(origin);
  }

  const { pendingMovieId, saveFailed } = await savePendingAuthActions(
    supabase,
    request,
    data.user.id
  );

  const redirectUrl = new URL("/", origin);
  if (pendingMovieId) redirectUrl.searchParams.set("checked", pendingMovieId);
  if (saveFailed) redirectUrl.searchParams.set("save", "error");

  const redirectResponse = NextResponse.redirect(redirectUrl, 302);

  // signInWithIdToken이 쓴 세션 쿠키를 리다이렉트 응답으로 옮긴다.
  for (const cookie of sessionResponse.cookies.getAll()) {
    redirectResponse.cookies.set(cookie);
  }

  // 사용한 대기 쿠키 + OAuth 임시 쿠키는 지운다.
  clearPendingCookies(redirectResponse);
  redirectResponse.cookies.set(GOOGLE_OAUTH_STATE_COOKIE, "", { path: "/", maxAge: 0 });
  redirectResponse.cookies.set(GOOGLE_OAUTH_NONCE_COOKIE, "", { path: "/", maxAge: 0 });
  redirectResponse.headers.set("Cache-Control", "private, no-store");

  return redirectResponse;
}
