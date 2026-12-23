import type { MetadataRoute } from "next";
import { FESTIVALS } from "@/data/festivals";
import { DIRECTORS } from "@/lib/directors";
import { FESTIVAL_SERIES } from "@/lib/festival-series";
import { getAllMovieIds } from "@/lib/movies";

/**
 * sitemap.xml — 검색엔진에 알리는 공개 페이지 목록.
 *
 * 정적 핵심 페이지(홈·본 영화·보고싶은 영화) + 데이터 기반 동적 페이지
 * (영화제 시리즈 18 · 영화제 회차 615 · 감독 1,383 · 영화 상세 1,837) = 약 3,819 URL.
 * `/admin`, `/login`, `/me` 등 개인/비공개 페이지는 넣지 않는다.
 */
const BASE_URL = "https://www.awardseen.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/watched`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/watchlist`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.5,
    },
  ];

  const seriesPages: MetadataRoute.Sitemap = FESTIVAL_SERIES.map((series) => ({
    url: `${BASE_URL}/award/${encodeURIComponent(series.slug)}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const festivalPages: MetadataRoute.Sitemap = FESTIVALS.map((festival) => ({
    url: `${BASE_URL}/festival/${encodeURIComponent(festival.id)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // 한글 감독 슬러그는 퍼센트 인코딩해서 loc 에 넣는다 (sitemap 프로토콜: URL 은 이스케이프).
  const directorPages: MetadataRoute.Sitemap = DIRECTORS.map((director) => ({
    url: `${BASE_URL}/director/${encodeURIComponent(director.slug)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  // 영화 상세 페이지 1,837편 — 기존 movie.id 를 그대로 경로에 쓴다.
  const moviePages: MetadataRoute.Sitemap = getAllMovieIds().map((id) => ({
    url: `${BASE_URL}/movie/${encodeURIComponent(id)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...seriesPages,
    ...festivalPages,
    ...directorPages,
    ...moviePages,
  ];
}
