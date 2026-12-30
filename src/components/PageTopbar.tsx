import Link from "next/link";
import LanguageToggle from "./LanguageToggle";
import SignOutButton from "./SignOutButton";
import TopNav from "./TopNav";
import { GoldTrophyIcon } from "./icons";
import { isAdminEmail } from "@/lib/admin";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/watched";

/**
 * 서브페이지 공통 상단바 (홈 · 영화제 회차 · 내 기록 등과 같은 모양).
 * 서버에서 로그인 상태를 읽어 Login / SignOutButton 과 관리자 메뉴를 맞춘다.
 * 우측에 KOR/ENG 언어 토글을 함께 둔다.
 */
export default async function PageTopbar() {
  const supabase = await getSupabaseServerClient();
  const user = await getCurrentUser(supabase);
  const isLoggedIn = user !== null;

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="brand" aria-label="AWARDSEEN home">
          <GoldTrophyIcon className="brand-icon" />
          <span className="brand-name">AWARDSEEN</span>
        </Link>

        <TopNav isLoggedIn={isLoggedIn} isAdmin={isAdminEmail(user?.email)} />

        <div className="topbar-actions">
          <LanguageToggle />
          {isLoggedIn ? (
            <SignOutButton />
          ) : (
            <Link href="/login" className="login-cta">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
