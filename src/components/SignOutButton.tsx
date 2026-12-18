"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export default function SignOutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleSignOut() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase || busy) return;

    setBusy(true);
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error("[auth] signOut failed:", err);
    }
    setBusy(false);
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      className="signout-btn"
      onClick={handleSignOut}
      disabled={busy}
    >
      {busy ? "로그아웃 중..." : "로그아웃"}
    </button>
  );
}
