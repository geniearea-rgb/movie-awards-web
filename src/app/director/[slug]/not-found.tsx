import Link from "next/link";

export default function DirectorNotFound() {
  return (
    <main className="wrap">
      <div className="notfound">
        <h1>이 감독을 찾을 수 없어요</h1>
        <p>주소가 바뀌었거나 수상작이 등록되지 않은 감독이에요.</p>
        <Link href="/" className="empty-link">
          영화제 목록으로
        </Link>
      </div>
    </main>
  );
}
