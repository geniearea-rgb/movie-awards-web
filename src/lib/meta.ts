/**
 * 영화 meta 문자열("나홍진 감독 · 2026", "매기 강 · 크리스 애펠한스 · 2025")을
 * 감독 표시용 이름과 개봉 연도로 나눈다.
 */
export function parseMeta(meta: string): { director: string; year: string } {
  const parts = (meta || "")
    .split(" · ")
    .map((part) => part.trim())
    .filter(Boolean);

  let year = "";
  if (parts.length > 0 && /^\d{4}$/.test(parts[parts.length - 1])) {
    year = parts[parts.length - 1];
    parts.pop();
  }

  let director = parts.join(" · ");
  if (director && !director.endsWith("감독")) {
    director = `${director} 감독`;
  }
  return { director, year };
}

/** 수상 내역 문자열을 알약 배지에는 쉼표로 이어 준다. */
export function formatAwards(awards: string): string {
  return (awards || "")
    .split(" · ")
    .map((part) => part.trim())
    .filter(Boolean)
    .join(", ");
}
