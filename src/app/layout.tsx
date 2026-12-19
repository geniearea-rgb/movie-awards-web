import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "어워드 수상 — 영화제 BEST",
  description:
    "2000~2026년 청룡·백상·부일·칸·베니스·베를린·골든글로브·아카데미 수상작을 골드 트로피 카드로 모아 보고, 영화 검색과 연도별 정렬로 찾아 본 영화는 Google 로그인 후 체크로 남기는 도장 깨기.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#000000" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
