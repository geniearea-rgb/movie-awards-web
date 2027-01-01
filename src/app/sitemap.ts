import type { MetadataRoute } from "next";
import { FESTIVALS } from "@/data/festivals";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { ACTORS } from "@/lib/actors";
import { DIRECTORS, isThinDirector } from "@/lib/directors";
import { FESTIVAL_SERIES } from "@/lib/festival-series";
import { getAllMovieIds } from "@/lib/movies";

/**
 * sitemap.xml — 검색엔진에 알리는 공개 페이지 목록.
 *
 * 정적 핵심 페이지(홈·본 영화·보고싶은 영화·소개·개인정보처리방침) + 저널(/journal · /journal/[slug])
 * + 데이터 기반 동적 페이지(영화제 시리즈 · 영화제 회차 · 감독 · 배우(출연 수상작 2편 이상) · 영화 상세).
 * `/admin`, `/login`, `/me` 등 개인/비공개 페이지는 넣지 않는다.
 *
 * 다이어트(2027-01-01): 감독 페이지 1,933명 가운데 수상작이 1편뿐이고 프로필 사진도 없는
 * 722명은 영화 상세와 내용이 거의 겹치는 빈약 페이지라 sitemap 에서 빼고 `noindex, follow` 로 둔다.
 * (수상작 2편 이상 · 사진 있는 감독 · 모든 영화·회차·시리즈·배우 페이지는 그대로 유지)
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
    {
      url: `${BASE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/account-deletion`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.2,
    },
  ];

  const journalArticlePages: MetadataRoute.Sitemap = JOURNAL_ARTICLES.map(
    (article) => ({
      url: `${BASE_URL}/journal/${encodeURIComponent(article.slug)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })
  );

  const journalPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/journal`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...journalArticlePages,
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
  // 빈약한 감독 페이지(수상작 1편 · 사진 없음)는 제외한다 (isThinDirector).
  const directorPages: MetadataRoute.Sitemap = DIRECTORS.filter(
    (director) => !isThinDirector(director)
  ).map((director) => ({
    url: `${BASE_URL}/director/${encodeURIComponent(director.slug)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  // 배우 페이지(`/actor/[name]`) — 경로 값이 배우 이름 그대로라 이름도 퍼센트 인코딩한다.
  const actorPages: MetadataRoute.Sitemap = ACTORS.map((actor) => ({
    url: `${BASE_URL}/actor/${encodeURIComponent(actor.name)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.4,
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
    ...journalPages,
    ...seriesPages,
    ...festivalPages,
    ...directorPages,
    ...actorPages,
    ...moviePages,
  ];
}
