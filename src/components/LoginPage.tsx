"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { providerLabel, startOAuthLogin, type OAuthProvider } from "@/lib/auth-client";
import { useT } from "@/lib/i18n";
import { SUPABASE_CONFIG_HELP } from "@/lib/supabase/config";
import { ArrowLeftIcon, GoldTrophyIcon, GoogleIcon, KakaoIcon } from "./icons";
import LanguageToggle from "./LanguageToggle";
import TopNav from "./TopNav";

type Notice = { kind: "config" } | { kind: "error"; text: string } | null;

export default function LoginPage({
  useCustomGoogleOAuth = false,
}: {
  useCustomGoogleOAuth?: boolean;
}) {
  const router = useRouter();
  const t = useT();
  // 지금 로그인 창으로 이동 중인 제공자 (null 이면 아무 버튼도 누르지 않은 상태)
  const [busyProvider, setBusyProvider] = useState<OAuthProvider | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const busy = busyProvider !== null;

  // OAuth 페이지에서 뒤로 돌아왔을 때 버튼이 잠긴 채 남지 않도록
  useEffect(() => {
    const onPageShow = () => setBusyProvider(null);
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

  async function handleProviderLogin(provider: OAuthProvider) {
    if (busyProvider) return;
    setNotice(null);
    setBusyProvider(provider);

    if (provider === "google" && useCustomGoogleOAuth) {
      // 자체 Google OAuth: Google 동의 화면에 www.awardseen.com 이 표시된다.
      // /api/auth/google → Google 로그인 → /api/auth/google/callback → / (메인) 흐름.
      window.location.assign("/api/auth/google");
      return;
    }

    // Supabase OAuth(Google은 환경변수가 없을 때 폴백, Kakao는 항상 이 경로).
    // 성공 후 /auth/callback → / (메인) 흐름.
    const result = await startOAuthLogin(provider);
    if (result.ok) {
      // 브라우저가 해당 로그인 화면으로 이동한다.
      return;
    }

    setBusyProvider(null);
    if (result.reason === "not_configured") {
      setNotice({ kind: "config" });
    } else {
      setNotice({
        kind: "error",
        text: t(
          "로그인 창을 열지 못했어요. Supabase Authentication에서 {provider} 로그인이 켜져 있는지 확인해 주세요. ({msg})",
          { provider: providerLabel(provider), msg: result.message }
        ),
      });
    }
  }

  const progressText =
    busyProvider === "kakao"
      ? t("카카오 로그인 창으로 이동하는 중...")
      : busyProvider === "google"
        ? t("Google 로그인 창으로 이동하는 중...")
        : "";

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="back-link"
            onClick={goBack}
            aria-label={t("뒤로 가기")}
          >
            <ArrowLeftIcon className="glyph" />
            <span className="back-link-text">{t("로그인")}</span>
          </button>
          <div className="topnav-right">
            <Link href="/" className="brand" aria-label={t("AWARDSEEN 홈으로")}>
              <GoldTrophyIcon className="brand-icon" />
              <span className="brand-name">AWARDSEEN</span>
            </Link>
            <TopNav isLoggedIn={false} />
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="login-wrap">
        <div className="login-center">
          <div className="login-copy">
            <p className="login-copy-text">
              {t("AWARDSEEN의 별점과 감상평은 다른 사람에게 공개되지 않습니다.")}
              <br />
              {t("평균 평점도, 다른 사람의 평가도 없습니다.")}
            </p>
            <p className="login-copy-text">
              {t("이 기록은 오롯이 내 영화 취향의 역사입니다.")}
            </p>
          </div>
          <h1 className="login-tagline">
            {t("타인의 평가에 휘둘리지 않는, 나만의 영화 기록.")}
          </h1>

          <div className="login-buttons">
            <button
              type="button"
              className="google-btn"
              onClick={() => handleProviderLogin("google")}
              disabled={busy}
            >
              <GoogleIcon />
              <span>{t("Google 로그인")}</span>
            </button>

            <button
              type="button"
              className="kakao-btn"
              onClick={() => handleProviderLogin("kakao")}
              disabled={busy}
            >
              <KakaoIcon />
              <span>{t("카카오 로그인")}</span>
            </button>
          </div>

          {busyProvider && (
            <p className="login-progress" role="status">
              {progressText}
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
                  {t("자세한 순서는 ")}
                  <code>README.md</code>
                  {t("에 정리해 뒀어요.")}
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
