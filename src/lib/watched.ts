import type { SupabaseClient, User } from "@supabase/supabase-js";

export const WATCHED_TABLE = "watched_movies";

/** 현재 로그인한 사용자. 미설정·비로그인·오류는 모두 null. */
export async function getCurrentUser(
  supabase: SupabaseClient | null
): Promise<User | null> {
  if (!supabase) return null;
  try {
    const { data, error } = await supabase.auth.getUser();
    if (error) return null;
    return data.user ?? null;
  } catch (err) {
    console.error("[auth] getUser failed:", err);
    return null;
  }
}

/** 로그인한 사용자가 체크한 movie_id 목록. 실패해도 화면은 비어 있는 상태로 계속 보여 준다. */
export async function getWatchedMovieIds(
  supabase: SupabaseClient | null,
  userId: string | null
): Promise<string[]> {
  if (!supabase || !userId) return [];
  try {
    const { data, error } = await supabase
      .from(WATCHED_TABLE)
      .select("movie_id")
      .eq("user_id", userId);

    if (error) {
      console.error("[watched_movies] select failed:", error.message);
      return [];
    }

    return (data ?? [])
      .map((row) => row.movie_id)
      .filter((id): id is string => typeof id === "string");
  } catch (err) {
    console.error("[watched_movies] select failed:", err);
    return [];
  }
}

/** 상단 프로필에 보여 줄 프로필 사진 주소(Google·Kakao). 없으면 null. */
export function getUserAvatarUrl(user: User): string | null {
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const candidates = [meta.avatar_url, meta.picture, meta.profile_image_url];
  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim().length > 0) {
      return candidate.trim();
    }
  }
  return null;
}

/** 화면에 보여 줄 이름(Google·Kakao 닉네임 / 이메일 앞부분). 이메일이 없는 Kakao 계정도 닉네임으로 표시된다. */
export function getUserDisplayName(user: User): string {
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const candidates = [
    meta.full_name,
    meta.name,
    meta.nickname,
    meta.preferred_username,
    meta.user_name,
    user.email ? user.email.split("@")[0] : undefined,
  ];

  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim().length > 0) {
      return candidate.trim();
    }
  }
  return "회원";
}
