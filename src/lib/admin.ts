/**
 * AWARDSEEN 관리자 설정 — 한 곳에서 관리한다.
 *
 * - 관리자 이메일을 바꾸려면 이 파일의 ADMIN_EMAIL 과
 *   supabase/add-admin-stats.sql 안의 이메일 조건을 함께 바꿔야 한다.
 *   (SQL 함수는 이 이메일의 JWT 로만 실행되도록 이중 잠겨 있다.)
 * - 관리자 링크 노출, /admin 라우트 가드는 모두 이 함수 하나를 기준으로 판단한다.
 */
export const ADMIN_EMAIL = "geniearea@gmail.com";

/** 대소문자 무시 이메일 비교 — 관리자 계정인지 판별. */
export function isAdminEmail(email: string | null | undefined): boolean {
  return (email ?? "").trim().toLowerCase() === ADMIN_EMAIL;
}
