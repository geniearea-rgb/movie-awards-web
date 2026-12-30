import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import MovieOriginTracker from "@/components/MovieOriginTracker";
import NavigationProgress from "@/components/NavigationProgress";
import ResumeImageRecovery from "@/components/ResumeImageRecovery";
import SiteFooter from "@/components/SiteFooter";
import { getAllMovieIds } from "@/data/festivals";
import { FESTIVAL_SERIES } from "@/lib/festival-series";
import { LanguageProvider } from "@/lib/i18n";
import { EnDataProvider } from "@/lib/i18n-data";
import {
  buildHomeDescription,
  HOME_TITLE,
  OG_IMAGE,
  SITE_URL,
} from "@/lib/seo";
import "./globals.css";

// 홈(/)과 검색 결과에 쓰는 사이트 대표 제목·설명.
// 데이터가 늘어도 문구가 낡지 않도록 영화제·수상작 수는 데이터에서 바로 센다.
const SITE_TITLE = HOME_TITLE;
const SITE_DESCRIPTION = buildHomeDescription(
  FESTIVAL_SERIES.length,
  getAllMovieIds().length
);

/**
 * 기본 메타데이터 — 홈(`/`)이 그대로 쓰고, 각 세부 페이지는 자기 title·description·
 * Open Graph·canonical 을 따로 내보낸다. (표시 문구·화면에는 관여하지 않는다)
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/`,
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
    url: `${SITE_URL}/`,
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
        {/* 클라이언트 언어 토글(KOR/ENG) 컨텍스트 — 서버 컴포넌트·메타데이터는 그대로 둔다 */}
        <LanguageProvider>
          <EnDataProvider>
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          <MovieOriginTracker />
          <ResumeImageRecovery />
          {children}
          <SiteFooter />
          </EnDataProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
