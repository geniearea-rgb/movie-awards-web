import Link from "next/link";

/**
 * 비로그인 빈 상태 페이지(/watched · /me · /watchlist) 맨 위에 붙는 얇은 로그인 안내 줄.
 * 다크 톤(#0d0d0d · rgba(255,255,255,0.07))을 유지하며 한 줄만 차지한다.
 * 읽기(빈 대시보드 미리보기)는 그대로 보여 주고, 저장은 로그인 후에만 된다는 점만 알린다.
 */
export default function GuestNotice({
  message = "로그인하면 나만의 기록이 저장돼요",
}: {
  message?: string;
}) {
  return (
    <div className="guest-note" role="note">
      <span className="guest-note-text">{message}</span>
      <Link href="/login" className="guest-note-link">
        로그인하기 →
      </Link>
    </div>
  );
}
