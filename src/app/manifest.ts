import type { MetadataRoute } from "next";

/**
 * 웹 앱 매니페스트 — Next.js App Router 파일 규칙(`src/app/manifest.ts`)이라
 * `/manifest.webmanifest` 로 서빙되고 `<link rel="manifest">` 도 자동으로 붙는다.
 * TWA(구글 플레이 래퍼)가 설치형 앱처럼 보이려면 이 매니페스트가 필수다.
 * 값은 사이트 브랜드(#000000 바탕 · AWARDSEEN)에 맞춘다.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AWARDSEEN — 영화제 수상작 체크",
    short_name: "AWARDSEEN",
    description:
      "오스카·칸·베니스·백상 등 30개 영화제 수상작을 한곳에서. 본 영화를 체크하고 나만의 관람 기록을 남겨 보세요.",
    lang: "ko",
    dir: "ltr",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#000000",
    theme_color: "#000000",
    categories: ["entertainment"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
