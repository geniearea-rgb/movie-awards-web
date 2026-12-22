import { redirect } from "next/navigation";
import type { Metadata } from "next";
import LoginPage from "@/components/LoginPage";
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

  return <LoginPage />;
}
