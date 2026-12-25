import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import MovieOriginTracker from "@/components/MovieOriginTracker";
import NavigationProgress from "@/components/NavigationProgress";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const SITE_URL = "https://www.awardseen.com";
const SITE_TITLE = "AWARDSEEN — 영화제 수상작 기록";
const SITE_DESCRIPTION =
  "AWARDSEEN(어워드 수상) — 1990~2026년 청룡·백상·부일·칸·베니스·베를린·골든글로브·아카데미·BAFTA·대종상·부산국제영화제 수상작을 골드 트로피 카드로 모아 보고, 영화 검색과 연도별 정렬로 찾아 본 영화와 별점을 Google·Kakao 로그인 후 남기는 도장 깨기.";
// SNS·카카오톡 공유 카드 (public/og-image.png · 1200×630)
const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "AWARDSEEN — 세계 17대 영화제 수상작, 내가 몇 편 봤을까?",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  verification: {
    // Google Search Console 소유권 확인 메타태그
    google: "k0WKD47uFJ0x7TuyFRPFRupzn6IJ-LMzlxpk7s4ZKAA",
    // 네이버 서치어드바이저 소유권 확인 메타태그
    other: {
      "naver-site-verification": "37289751c614c98f9473b1eabe2b0751b5dd897d",
    },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "AWARDSEEN",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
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
        {/* Google 태그 (Analytics/GTM) — 서버 HTML <head> 에 그대로 출력되어야 태그가 잡힌다 */}
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-T5TV78R9"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`,
          }}
        />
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
        <MovieOriginTracker />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
