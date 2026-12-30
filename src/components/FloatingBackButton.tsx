"use client";

import { useRouter } from "next/navigation";
import { useT } from "@/lib/i18n";
import { ArrowLeftIcon } from "./icons";

/** 홈에서 영화제/시리즈 페이지로 떠날 때 저장하는 스크롤·연도 필터 상태 키 */
const HOME_STATE_KEY = "ma_home_state_v1";

/**
 * 서브페이지 우측 하단에 떠 있는 "<" 뒤로가기 버튼.
 * - 상단 좌측의 < 버튼까지 스크롤하지 않아도 한 번에 돌아갈 수 있다.
 * - 홈에서 (스크롤 위치를 저장하며) 넘어온 경우에는 브라우저 뒤로가기로 돌아가
 *   홈의 스크롤 위치를 복원하고, 그 밖에는 홈("/")으로 이동한다.
 * - "맨 위로" 버튼(.scroll-top)과 10px 간격으로 위쪽에 쌓여 서로 겹치지 않는다.
 */
export default function FloatingBackButton({
  onBack,
}: {
  /** 헤더의 < 버튼과 같은 동작을 쓰고 싶을 때 직접 지정 */
  onBack?: () => void;
}) {
  const router = useRouter();
  const t = useT();

  const goBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    try {
      const hasSavedHome = sessionStorage.getItem(HOME_STATE_KEY) !== null;
      if (hasSavedHome && window.history.length > 1) {
        router.back();
        return;
      }
    } catch {
      // sessionStorage를 못 쓰면 홈으로 이동한다.
    }
    router.push("/");
  };

  return (
    <button
      type="button"
      className="floating-back"
      aria-label={t("뒤로가기")}
      onClick={goBack}
    >
      <ArrowLeftIcon className="floating-back-icon" />
    </button>
  );
}
