import crypto from "node:crypto";
import type { NextRequest } from "next/server";

// 자체 Google OAuth(signInWithIdToken) 흐름에서만 쓰는 임시 쿠키.
// Supabase 기본 OAuth(startOAuthLogin)로 폴백할 때는 이 쿠키들을 쓰지 않는다.
export const GOOGLE_OAUTH_STATE_COOKIE = "ma_google_oauth_state";
export const GOOGLE_OAUTH_NONCE_COOKIE = "ma_google_oauth_nonce";
export const GOOGLE_OAUTH_COOKIE_MAX_AGE = 600;

export const GOOGLE_AUTH_ENDPOINT = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_TOKEN_ENDPOINT_DEFAULT = "https://oauth2.googleapis.com/token";

/**
 * 자체 Google OAuth에 필요한 환경변수(GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET)가
 * 모두 채워져 있는지. 둘 중 하나라도 비어 있으면 기존 Supabase OAuth로 폴백한다.
 */
export function isCustomGoogleOAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim()
  );
}

export function getGoogleClientId(): string {
  return (process.env.GOOGLE_CLIENT_ID ?? "").trim();
}

export function getGoogleClientSecret(): string {
  return (process.env.GOOGLE_CLIENT_SECRET ?? "").trim();
}

/** Vercel(프록시) 뒤에서도 실제 공개 도메인으로 리다이렉트하기 위한 origin 계산 */
export function getPublicOrigin(request: NextRequest, url: URL): string {
  const forwardedHost =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const forwardedProto =
    request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "");
  if (forwardedHost) return `${forwardedProto}://${forwardedHost}`;
  return url.origin;
}

export function getGoogleCallbackUrl(origin: string): string {
  return `${origin}/api/auth/google/callback`;
}

/** token 엔드포인트. 로컬 통합 테스트에서만 GOOGLE_OAUTH_TOKEN_ENDPOINT 로 바꿔 끼운다. */
export function getGoogleTokenEndpoint(): string {
  return process.env.GOOGLE_OAUTH_TOKEN_ENDPOINT?.trim() || GOOGLE_TOKEN_ENDPOINT_DEFAULT;
}

export function createOAuthState(): string {
  return crypto.randomBytes(24).toString("base64url");
}

export function createOAuthNoncePair(): { rawNonce: string; hashedNonce: string } {
  const rawNonce = crypto.randomBytes(24).toString("base64url");
  const hashedNonce = crypto.createHash("sha256").update(rawNonce).digest("hex");
  return { rawNonce, hashedNonce };
}

export function googleOAuthCookieOptions(origin: string) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: origin.startsWith("https://"),
    path: "/",
    maxAge: GOOGLE_OAUTH_COOKIE_MAX_AGE,
  };
}

/** 길이가 달라도 항상 같은 시간이 걸리도록 해시 비교 */
export function timingSafeEqualStr(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a).digest();
  const hashB = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}
