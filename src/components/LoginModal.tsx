"use client";

import { useEffect } from "react";
import type { OAuthProvider } from "@/lib/auth-client";
import { GoogleIcon, KakaoIcon } from "./icons";

export type LoginNotice =
  | { kind: "config" }
  | { kind: "error"; text: string }
  | null;

type Props = {
  open: boolean;
  movieTitle?: string;
  busy: boolean;
  notice: LoginNotice;
  onClose: () => void;
  onLogin: (provider: OAuthProvider) => void;
};

export default function LoginModal({
  open,
  movieTitle,
  busy,
  notice,
  onClose,
  onLogin,
}: Props) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }}
    >
      <div className="modal-sheet login-sheet">
        <div className="modal-head">
          <h3 className="modal-title" id="login-modal-title">
            내 기록을 저장하려면 3초 로그인
          </h3>
          <button
            className="modal-close"
            type="button"
            aria-label="닫기"
            onClick={onClose}
            disabled={busy}
          >
            ×
          </button>
        </div>

        <p className="login-desc">
          {movieTitle ? (
            <>
              방금 누른 <strong>&lsquo;{movieTitle}&rsquo;</strong>를 바로 체크해
              두고, 어느 기기에서 열어도 본 영화 기록이 그대로 남아요.
            </>
          ) : (
            <>본 영화 체크를 어느 기기에서 열어도 그대로 남게 보관해요.</>
          )}
        </p>

        <div className="oauth-buttons">
          <button
            type="button"
            className="oauth-btn google"
            onClick={() => onLogin("google")}
            disabled={busy}
          >
            <GoogleIcon />
            <span>Google 로그인</span>
          </button>
          <button
            type="button"
            className="oauth-btn kakao"
            onClick={() => onLogin("kakao")}
            disabled={busy}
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
                <code>.env.local</code>에{" "}
                <code>NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>를 넣고 다시
                실행해 주세요. (Vercel이라면 환경변수 추가 후 재배포)
                <br />
                순서는 <code>README.md</code>에 정리해 뒀어요.
              </>
            ) : (
              notice.text
            )}
          </div>
        )}

        <p className="login-foot">
          체크한 영화 기록만 저장해요. 비밀번호는 넘기지 않고 Google·Kakao
          계정으로 인증해요.
        </p>
      </div>
    </div>
  );
}
