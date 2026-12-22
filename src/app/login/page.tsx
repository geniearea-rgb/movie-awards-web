import { redirect } from "next/navigation";
import type { Metadata } from "next";
import LoginPage from "@/components/LoginPage";
import { isCustomGoogleOAuthConfigured } from "@/lib/google-oauth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/watched";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "로그인 · AWARDSEEN",
  alternates: { canonical: "/login" },
};

export default async function Page() {
  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);

  if (user) redirect("/");

  // GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET 이 둘 다 있을 때만 자체 Google OAuth(/api/auth/google)를 쓴다.
  // 없으면 기존 Supabase OAuth(startOAuthLogin)로 폴백해 로그인이 끊기지 않는다.
  const useCustomGoogleOAuth = isCustomGoogleOAuthConfigured();

  return <LoginPage useCustomGoogleOAuth={useCustomGoogleOAuth} />;
}
