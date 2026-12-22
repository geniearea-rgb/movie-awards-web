"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { startOAuthLogin } from "@/lib/auth-client";
import { SUPABASE_CONFIG_HELP } from "@/lib/supabase/config";
import { ArrowLeftIcon, GoldTrophyIcon, GoogleIcon } from "./icons";
import TopNav from "./TopNav";

type Notice = { kind: "config" } | { kind: "error"; text: string } | null;

export default function LoginPage({
  useCustomGoogleOAuth = false,
}: {
  useCustomGoogleOAuth?: boolean;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  // OAuth 페이지에서 뒤로 돌아왔을 때 버튼이 잠긴 채 남지 않도록
  useEffect(() => {
    const onPageShow = () => setBusy(false);
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  function goBack() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  }

  async function handleGoogleLogin() {
    if (busy) return;
    setNotice(null);
    setBusy(true);

    if (useCustomGoogleOAuth) {
      // 자체 Google OAuth: Google 동의 화면에 www.awardseen.com 이 표시된다.
      // /api/auth/google → Google 로그인 → /api/auth/google/callback → / (메인) 흐름.
      window.location.assign("/api/auth/google");
      return;
    }

    // 환경변수가 아직 없으면 기존 Supabase OAuth로 폴백.
    const result = await startOAuthLogin("google");
    if (result.ok) {
      // 브라우저가 Google 로그인 화면으로 이동한다. 성공 후 /auth/callback → / (메인) 흐름.
      return;
    }

    setBusy(false);
    if (result.reason === "not_configured") {
      setNotice({ kind: "config" });
    } else {
      setNotice({
        kind: "error",
        text: `로그인 창을 열지 못했어요. Supabase Authentication에서 Google 로그인이 켜져 있는지 확인해 주세요. (${result.message})`,
      });
    }
  }

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="back-link"
            onClick={goBack}
            aria-label="뒤로 가기"
          >
            <ArrowLeftIcon className="glyph" />
            <span className="back-link-text">로그인</span>
          </button>
          <div className="topnav-right">
            <Link href="/" className="brand" aria-label="AWARDSEEN 홈으로">
              <GoldTrophyIcon className="brand-icon" />
              <span className="brand-name">AWARDSEEN</span>
            </Link>
            <TopNav isLoggedIn={false} />
          </div>
        </div>
      </header>

      <main className="login-wrap">
        <div className="login-center">
          <GoldTrophyIcon className="login-trophy" />

          <div className="login-copy">
            <p className="login-copy-text">
              AWARDSEEN의 별점과 감상평은 다른 사람에게 공개되지 않습니다.
              <br />
              평균 평점도, 다른 사람의 평가도 없습니다.
            </p>
            <p className="login-copy-text">
              남들이 명작이라고 해서 높게 줄 필요도 없고, 혹평이 많다고 해서 낮게
              줄 필요도 없습니다.
              <br />
              그날 내가 느낀 그대로, 솔직하게 기록하면 됩니다.
              <br />
              이 기록은 오롯이 내 영화 취향의 역사입니다.
            </p>
          </div>
          <h1 className="login-tagline">
            타인의 평가에 휘둘리지 않는, 나만의 영화 기록.
          </h1>

          <button
            type="button"
            className="google-btn"
            onClick={handleGoogleLogin}
            disabled={busy}
          >
            <GoogleIcon />
            <span>Google 로그인</span>
          </button>

          {busy && (
            <p className="login-progress" role="status">
              Google 로그인 창으로 이동하는 중...
            </p>
          )}

          {notice && (
            <div
              className={`modal-notice ${notice.kind === "config" ? "config" : "error"}`}
              role="alert"
            >
              {notice.kind === "config" ? (
                <>
                  {SUPABASE_CONFIG_HELP}
                  <br />
                  자세한 순서는 <code>README.md</code>에 정리해 뒀어요.
                </>
              ) : (
                notice.text
              )}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
