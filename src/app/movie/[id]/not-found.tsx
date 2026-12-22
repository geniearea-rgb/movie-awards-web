import Link from "next/link";

export default function MovieNotFound() {
  return (
    <main className="wrap">
      <div className="notfound">
        <h1>이 영화를 찾을 수 없어요</h1>
        <p>주소가 바뀌었거나 없는 영화예요.</p>
        <Link href="/" className="empty-link">
          영화제 목록으로
        </Link>
      </div>
    </main>
  );
}
