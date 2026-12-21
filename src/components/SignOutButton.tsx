"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { clearPendingRatingCookie, clearRatingsCache } from "@/lib/ratings-sync";
import { clearPendingReviewCookie, clearReviewsCache } from "@/lib/reviews-sync";
import { clearWatchedSnapshot } from "@/lib/watched-sync";
import { clearWatchlistSnapshot } from "@/lib/watchlist-sync";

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
    clearWatchedSnapshot();
    clearRatingsCache();
    clearPendingRatingCookie();
    clearReviewsCache();
    clearPendingReviewCookie();
    clearWatchlistSnapshot();
    setBusy(false);
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      className="logout-btn"
      onClick={handleSignOut}
      disabled={busy}
    >
      {busy ? "Logging out..." : "Logout"}
    </button>
  );
}
