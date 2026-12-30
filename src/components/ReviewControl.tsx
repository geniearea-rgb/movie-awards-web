"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useT } from "@/lib/i18n";
import { REVIEW_MAX_LENGTH } from "@/lib/reviews";
import { PencilIcon } from "./icons";

type Props = {
  movieId: string;
  movieTitle: string;
  /** 작성된 한줄평 (없으면 빈 문자열/undefined) */
  review?: string;
  /** 한줄평 저장 (빈 문자열이면 삭제) */
  onSave: (movieId: string, comment: string) => void;
  /** 비로그인 상태면 입력 모달을 열지 않고 /login 으로 이동한다 (본 영화 버튼과 같은 규칙) */
  isLoggedIn: boolean;
  busy?: boolean;
};

/**
 * 개인 한줄평 컨트롤.
 * - 비로그인 상태에서 연필 버튼을 누르면 모달을 열지 않고 즉시 /login 으로 이동한다.
 * - 포스터 좌하단 별점 옆의 원형 연필 버튼: 작성 전 흰색 연필 / 작성 후 #15FF00 초록 연필
 * - 누르면 어두운 모달이 열려 짧은 한줄평(최대 120자)을 입력·수정·삭제한다.
 * - 모달은 body 포털로 그려 포스터 overflow 에 잘리지 않는다.
 * - 바깥 클릭 · ESC · 닫기 버튼으로 닫힌다.
 */
export default function ReviewControl({
  movieId,
  movieTitle,
  review = "",
  onSave,
  isLoggedIn,
  busy = false,
}: Props) {
  const router = useRouter();
  const t = useT();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  const toggle = () => {
    if (!isLoggedIn) {
      // 비로그인: 입력 모달을 열지 않고 본 영화 버튼과 같은 흐름으로 로그인 페이지로 이동
      router.push("/login");
      return;
    }
    if (!open) {
      setDraft(review);
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 40);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [open, close]);

  const trimmed = draft.trim();
  const canSave = trimmed.length > 0 && trimmed !== (review ?? "");

  const submit = () => {
    if (!canSave || busy) return;
    if (!isLoggedIn) {
      close();
      router.push("/login");
      return;
    }
    close();
    onSave(movieId, trimmed);
  };

  const remove = () => {
    if (busy) return;
    if (!isLoggedIn) {
      close();
      router.push("/login");
      return;
    }
    close();
    onSave(movieId, "");
  };

  return (
    <>
      <button
        type="button"
        className={`review-btn${review ? " has-review" : ""}`}
        aria-label={
          review
            ? t("{title} 한줄평 수정", { title: movieTitle })
            : t("{title} 한줄평 작성", { title: movieTitle })
        }
        aria-haspopup="dialog"
        aria-expanded={open}
        title={review || t("한줄평 남기기")}
        disabled={busy}
        onClick={toggle}
      >
        <PencilIcon className="review-btn-icon" />
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="review-backdrop"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <div
              className="review-modal"
              role="dialog"
              aria-modal="true"
              aria-label={t("{title} 한줄평", { title: movieTitle })}
            >
              <div className="review-modal-head">
                <span className="review-modal-eyebrow">
                  <PencilIcon className="review-modal-pencil" />
                  {t("한줄평")}
                </span>
                <h3 className="review-modal-title">{movieTitle}</h3>
                <p className="review-modal-sub">
                  {review
                    ? t("남겨 둔 한줄평을 고치거나 지울 수 있어요.")
                    : t("이 영화를 한 줄로 남겨 보세요.")}
                </p>
              </div>

              <input
                ref={inputRef}
                className="review-modal-input"
                type="text"
                value={draft}
                maxLength={REVIEW_MAX_LENGTH}
                placeholder={t("한 줄 평을 입력하세요 (최대 120자)")}
                aria-label={t("{title} 한줄평 입력", { title: movieTitle })}
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="done"
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    submit();
                  }
                }}
              />
              <div className="review-modal-meta">
                <span className="review-modal-count" aria-live="polite">
                  {draft.length} / {REVIEW_MAX_LENGTH}
                </span>
              </div>

              <div className="review-modal-actions">
                {review ? (
                  <button
                    type="button"
                    className="review-modal-delete"
                    disabled={busy}
                    onClick={remove}
                  >
                    {t("삭제")}
                  </button>
                ) : (
                  <span />
                )}
                <div className="review-modal-actions-right">
                  <button
                    type="button"
                    className="review-modal-cancel"
                    onClick={close}
                  >
                    {t("닫기")}
                  </button>
                  <button
                    type="button"
                    className="review-modal-save"
                    disabled={!canSave || busy}
                    onClick={submit}
                  >
                    {t("저장")}
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
