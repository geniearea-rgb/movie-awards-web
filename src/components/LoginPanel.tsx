"use client";

import { useEffect, useState } from "react";
import {
  providerLabel,
  startOAuthLogin,
  type OAuthProvider,
} from "@/lib/auth-client";
import { GoldTrophyIcon, GoogleIcon, KakaoIcon } from "./icons";
import type { LoginNotice } from "./LoginModal";

export default function LoginPanel() {
  const [busy, setBusy] = useState<OAuthProvider | null>(null);
  const [notice, setNotice] = useState<LoginNotice>(null);

  useEffect(() => {
    const onPageShow = () => setBusy(null);
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  async function handleLogin(provider: OAuthProvider) {
    setNotice(null);
    setBusy(provider);
    const result = await startOAuthLogin(provider);
    if (result.ok) return;

    setBusy(null);
    if (result.reason === "not_configured") {
      setNotice({ kind: "config" });
    } else {
      setNotice({
        kind: "error",
        text: `로그인 창을 열지 못했어요. Supabase Authentication에서 ${providerLabel(
          provider
        )} 로그인이 켜져 있는지 확인해 주세요. (${result.message})`,
      });
    }
  }

  return (
    <section className="login-card">
      <GoldTrophyIcon className="login-card-icon" />
      <h2>내가 본 영화, 기기에 상관없이 저장</h2>
      <p>
        Google 또는 Kakao 계정으로 3초 로그인하면 영화제별 도장 깨기 기록이
        계정에 쌓여요.
      </p>

      <div className="oauth-buttons">
        <button
          type="button"
          className="oauth-btn google"
          onClick={() => handleLogin("google")}
          disabled={busy !== null}
        >
          <GoogleIcon />
          <span>Google 로그인</span>
        </button>
        <button
          type="button"
          className="oauth-btn kakao"
          onClick={() => handleLogin("kakao")}
          disabled={busy !== null}
        >
          <KakaoIcon />
          <span>Kakao 로그인</span>
        </button>
      </div>

      {busy && (
        <p className="login-progress" role="status">
          로그인 창으로 이동하는 중...
        </p>
      )}

      {notice && (
        <div
          className={`modal-notice ${notice.kind === "config" ? "config" : "error"}`}
          role="alert"
        >
          {notice.kind === "config" ? (
            <>
              아직 Supabase가 연결되지 않았어요.
              <br />
              <code>.env.local</code>에 <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>를 넣고 다시 실행해
              주세요. (Vercel이라면 환경변수 추가 후 재배포)
              <br />
              순서는 <code>README.md</code>에 정리해 뒀어요.
            </>
          ) : (
            notice.text
          )}
        </div>
      )}
    </section>
  );
}
