import Link from "next/link";

export default function ActorNotFound() {
  return (
    <main className="wrap">
      <div className="notfound">
        <h1>이 배우를 찾을 수 없어요</h1>
        <p>주소가 바뀌었거나 출연 수상작이 2편 미만인 배우예요.</p>
        <Link href="/" className="empty-link">
          영화제 목록으로
        </Link>
      </div>
    </main>
  );
}
