import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * supabase/add-admin-stats.sql 의 public.get_admin_stats() 가 돌려주는 JSON.
 * - 테이블이 아직 없으면(예: watchlist) 해당 값은 null 로 온다.
 */
export type AdminRecentSignup = {
  email: string | null;
  created_at: string;
  last_sign_in_at: string | null;
};

export type AdminStats = {
  total_users: number;
  users_last_7d: number;
  users_today: number;
  total_watched: number | null;
  active_watchers: number | null;
  total_ratings: number | null;
  total_reviews: number | null;
  total_watchlist: number | null;
  recent_signups: AdminRecentSignup[];
};

export type AdminStatsResult =
  | { ok: true; stats: AdminStats }
  | {
      ok: false;
      /** not_installed: SQL 미실행(RPC 함수 없음) · forbidden: JWT 이메일 불일치 · error: 그 외 */
      reason: "not_installed" | "forbidden" | "error";
      message: string;
    };

function toNumber(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    if (Number.isFinite(n)) return n;
  }
  return 0;
}

function toNumberOrNull(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

function normalizeRecentSignups(value: unknown): AdminRecentSignup[] {
  if (!Array.isArray(value)) return [];
  const rows: AdminRecentSignup[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const createdAt = typeof row.created_at === "string" ? row.created_at : null;
    if (!createdAt) continue;
    rows.push({
      email: typeof row.email === "string" ? row.email : null,
      created_at: createdAt,
      last_sign_in_at:
        typeof row.last_sign_in_at === "string" ? row.last_sign_in_at : null,
    });
  }
  return rows;
}

/**
 * 관리자 통계 RPC(get_admin_stats) 호출.
 * - SQL 미실행(함수 없음)이면 reason: "not_installed" 로 돌려줘 페이지가 안내 배너를 띄운다.
 *   (Supabase PostgREST 는 스키마 캐시에 함수가 없을 때 code PGRST202 / 404 를 준다.)
 */
export async function fetchAdminStats(
  supabase: SupabaseClient | null
): Promise<AdminStatsResult> {
  if (!supabase) {
    return {
      ok: false,
      reason: "error",
      message: "Supabase가 연결되지 않았어요.",
    };
  }

  try {
    const { data, error } = await supabase.rpc("get_admin_stats");
    if (error) {
      const msg = (error.message ?? "").toLowerCase();
      if (error.code === "42501" || msg.includes("forbidden")) {
        return { ok: false, reason: "forbidden", message: error.message };
      }
      if (
        error.code === "PGRST202" ||
        msg.includes("could not find the function") ||
        msg.includes("get_admin_stats")
      ) {
        return { ok: false, reason: "not_installed", message: error.message };
      }
      console.error("[admin-stats] rpc failed:", error.message);
      return { ok: false, reason: "error", message: error.message };
    }

    // jsonb 반환값 — supabase-js 는 보통 객체로 파싱하지만 문자열로 와도 방어한다.
    let payload: unknown = data;
    if (typeof payload === "string") {
      try {
        payload = JSON.parse(payload);
      } catch {
        payload = null;
      }
    }
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return {
        ok: false,
        reason: "error",
        message: "통계 응답 형식이 올바르지 않아요.",
      };
    }

    const raw = payload as Record<string, unknown>;
    const stats: AdminStats = {
      total_users: toNumber(raw.total_users),
      users_last_7d: toNumber(raw.users_last_7d),
      users_today: toNumber(raw.users_today),
      total_watched: toNumberOrNull(raw.total_watched),
      active_watchers: toNumberOrNull(raw.active_watchers),
      total_ratings: toNumberOrNull(raw.total_ratings),
      total_reviews: toNumberOrNull(raw.total_reviews),
      total_watchlist: toNumberOrNull(raw.total_watchlist),
      recent_signups: normalizeRecentSignups(raw.recent_signups),
    };
    return { ok: true, stats };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[admin-stats] rpc threw:", message);
    return { ok: false, reason: "error", message };
  }
}
