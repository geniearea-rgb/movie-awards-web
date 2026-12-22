import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import NavigationProgress from "@/components/NavigationProgress";
import "./globals.css";

export const metadata: Metadata = {
  title: "AWARDSEEN — 영화제 수상작 기록",
  description:
    "AWARDSEEN(어워드 수상) — 1990~2026년 청룡·백상·부일·칸·베니스·베를린·골든글로브·아카데미·BAFTA·대종상·부산국제영화제 수상작을 골드 트로피 카드로 모아 보고, 영화 검색과 연도별 정렬로 찾아 본 영화와 별점을 Google 로그인 후 남기는 도장 깨기.",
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
      <head>
        {/* Google AdSense 게시자 스크립트 — 서버 HTML <head> 에 그대로 출력되어야 AdSense 크롤러가 찾는다 */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5732386144373112"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
