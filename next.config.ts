import type { NextConfig } from "next";

/**
 * 포스터·인물 사진은 파일명이 고정(내용 기준 URL)이라 자주 바뀌지 않는다.
 * 7일 fresh + 30일 stale-while-revalidate — 일시적 네트워크 오류로 깨진 이미지가 보이는 일을 줄이고,
 * 나중에 같은 파일명을 교체해도 백그라운드 재검증으로 자연스럽게 갱신된다.
 */
const IMAGE_CACHE_CONTROL =
  "public, max-age=604800, stale-while-revalidate=2592000";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/posters/:path*",
        headers: [{ key: "Cache-Control", value: IMAGE_CACHE_CONTROL }],
      },
      {
        source: "/people/:path*",
        headers: [{ key: "Cache-Control", value: IMAGE_CACHE_CONTROL }],
      },
      {
        source: "/trophies/:path*",
        headers: [{ key: "Cache-Control", value: IMAGE_CACHE_CONTROL }],
      },
    ];
  },
};

export default nextConfig;
