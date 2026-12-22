import { NextResponse, type NextRequest } from "next/server";
import {
  createOAuthNoncePair,
  createOAuthState,
  getGoogleCallbackUrl,
  getGoogleClientId,
  getPublicOrigin,
  GOOGLE_AUTH_ENDPOINT,
  GOOGLE_OAUTH_NONCE_COOKIE,
  GOOGLE_OAUTH_STATE_COOKIE,
  googleOAuthCookieOptions,
  isCustomGoogleOAuthConfigured,
} from "@/lib/google-oauth";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

/**
 * 자체 Google OAuth 시작.
 * - GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET 이 Vercel에 없으면 /login?auth_error=config 로 보낸다.
 *   (로그인 버튼은 이 경우 기존 Supabase OAuth로 폴백하므로 평소에는 여기까지 오지 않는다.)
 * - Google 동의 화면에 www.awardseen.com 이 표시되도록 Google 계정으로 직접 리다이렉트한다.
 */
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const origin = getPublicOrigin(request, url);

  if (!isSupabaseConfigured || !isCustomGoogleOAuthConfigured()) {
    const fallback = NextResponse.redirect(new URL("/login?auth_error=config", origin), 302);
    fallback.headers.set("Cache-Control", "private, no-store");
    return fallback;
  }

  const state = createOAuthState();
  const { rawNonce, hashedNonce } = createOAuthNoncePair();

  const authUrl = new URL(GOOGLE_AUTH_ENDPOINT);
  authUrl.searchParams.set("client_id", getGoogleClientId());
  authUrl.searchParams.set("redirect_uri", getGoogleCallbackUrl(origin));
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("nonce", hashedNonce);
  authUrl.searchParams.set("prompt", "select_account");

  const cookieOptions = googleOAuthCookieOptions(origin);
  const response = NextResponse.redirect(authUrl, 302);
  response.cookies.set(GOOGLE_OAUTH_STATE_COOKIE, state, cookieOptions);
  response.cookies.set(GOOGLE_OAUTH_NONCE_COOKIE, rawNonce, cookieOptions);
  response.headers.set("Cache-Control", "private, no-store");

  return response;
}
