import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { findMovie } from "@/data/festivals";
import { RATINGS_TABLE } from "@/lib/ratings";
import { normalizeReview, REVIEWS_TABLE } from "@/lib/reviews";
import {
  isSupabaseConfigured,
  PENDING_MOVIE_COOKIE,
  PENDING_RATING_COOKIE,
  PENDING_REVIEW_COOKIE,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
} from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

/** Vercel(프록시) 뒤에서도 실제 공개 도메인으로 리다이렉트하기 위한 origin 계산 */
function getPublicOrigin(request: NextRequest, url: URL): string {
  const forwardedHost =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const forwardedProto =
    request.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "");
  if (forwardedHost) return `${forwardedProto}://${forwardedHost}`;
  return url.origin;
}

/**
 * Google 로그인 인증이 끝나 돌아오는 콜백.
 * 1) code → 세션 교환
 * 2) 로그인 전에 눌렀던 영화(ma_pending_movie 쿠키)가 있으면 watched_movies에 자동 저장
 * 3) / (메인 페이지) 로 이동 — 상단 프로필/정복률 위젯을 누르면 /me 내 기록으로 이동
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

  const userId = data.user.id;

  // 로그인 전에 "봤다면 체크"를 눌렀던 영화
  const rawPending = request.cookies.get(PENDING_MOVIE_COOKIE)?.value;
  let pendingMovieId: string | null = null;
  if (rawPending) {
    try {
      pendingMovieId = decodeURIComponent(rawPending);
    } catch {
      pendingMovieId = rawPending;
    }
  }
  const pending = pendingMovieId ? findMovie(pendingMovieId) : undefined;

  let saveFailed = false;
  if (pending) {
    // 이미 체크돼 있으면 그대로 두고, 없을 때만 추가 (ON CONFLICT DO NOTHING)
    const { error: insertError } = await supabase
      .from("watched_movies")
      .upsert(
        { user_id: userId, movie_id: pending.movie.id },
        { onConflict: "user_id,movie_id", ignoreDuplicates: true }
      );

    if (insertError) {
      console.error("[auth/callback] saving pending movie failed:", insertError.message);
      saveFailed = true;
    }
  }

  // 로그인 전에 고른 별점 (쿠키 값: "movie_id:rating") — 테이블이 아직 없으면 조용히 넘어간다.
  const rawPendingRating = request.cookies.get(PENDING_RATING_COOKIE)?.value;
  if (rawPendingRating) {
    try {
      const decoded = decodeURIComponent(rawPendingRating);
      const sep = decoded.lastIndexOf(":");
      const ratingMovieId = sep > 0 ? decoded.slice(0, sep) : "";
      const ratingValue = sep > 0 ? Number(decoded.slice(sep + 1)) : 0;
      const target = ratingMovieId ? findMovie(ratingMovieId) : undefined;
      if (
        target &&
        Number.isInteger(ratingValue) &&
        ratingValue >= 1 &&
        ratingValue <= 5
      ) {
        const { error: ratingError } = await supabase
          .from(RATINGS_TABLE)
          .upsert(
            {
              user_id: userId,
              movie_id: target.movie.id,
              rating: ratingValue,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,movie_id" }
          );
        if (ratingError) {
          console.warn(
            "[auth/callback] saving pending rating failed:",
            ratingError.message
          );
        }
      }
    } catch (err) {
      console.warn("[auth/callback] pending rating parse failed:", err);
    }
  }

  // 로그인 전에 쓰고 /login 으로 넘어온 한줄평 (쿠키 값: JSON { m: movie_id, c: comment })
  const rawPendingReview = request.cookies.get(PENDING_REVIEW_COOKIE)?.value;
  if (rawPendingReview) {
    try {
      const decoded = JSON.parse(decodeURIComponent(rawPendingReview)) as {
        m?: unknown;
        c?: unknown;
      };
      const reviewMovieId = typeof decoded.m === "string" ? decoded.m : "";
      const reviewComment = normalizeReview(decoded.c);
      const target = reviewMovieId ? findMovie(reviewMovieId) : undefined;
      if (target && reviewComment) {
        const { error: reviewError } = await supabase
          .from(REVIEWS_TABLE)
          .upsert(
            {
              user_id: userId,
              movie_id: target.movie.id,
              comment: reviewComment,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,movie_id" }
          );
        if (reviewError) {
          console.warn(
            "[auth/callback] saving pending review failed:",
            reviewError.message
          );
        }
      }
    } catch (err) {
      console.warn("[auth/callback] pending review parse failed:", err);
    }
  }

  const redirectUrl = new URL("/", origin);
  if (pending) redirectUrl.searchParams.set("checked", pending.movie.id);
  if (saveFailed) redirectUrl.searchParams.set("save", "error");

  const redirectResponse = NextResponse.redirect(redirectUrl);

  // exchangeCodeForSession이 쓴 세션 쿠키를 리다이렉트 응답으로 옮긴다.
  for (const cookie of sessionResponse.cookies.getAll()) {
    redirectResponse.cookies.set(cookie);
  }

  // 사용한 대기 쿠키는 지운다.
  redirectResponse.cookies.set(PENDING_MOVIE_COOKIE, "", {
    path: "/",
    maxAge: 0,
  });
  redirectResponse.cookies.set(PENDING_RATING_COOKIE, "", {
    path: "/",
    maxAge: 0,
  });
  redirectResponse.cookies.set(PENDING_REVIEW_COOKIE, "", {
    path: "/",
    maxAge: 0,
  });
  redirectResponse.headers.set("Cache-Control", "private, no-store");

  return redirectResponse;
}
