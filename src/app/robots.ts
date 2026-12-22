import type { MetadataRoute } from "next";

/**
 * robots.txt — 검색엔진 크롤링 규칙.
 * 공개 콘텐츠(홈·영화제·시리즈·감독 페이지)는 허용하고,
 * 관리자·로그인·API 경로는 색인하지 않도록 막는다.
 */
const SITE_URL = "https://www.awardseen.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/login", "/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
