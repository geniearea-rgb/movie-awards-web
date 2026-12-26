import type { Metadata } from "next";
import FloatingBackButton from "@/components/FloatingBackButton";
import PageTopbar from "@/components/PageTopbar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { FESTIVALS, getAllMovieIds, getFestivalYears } from "@/data/festivals";
import { FESTIVAL_SERIES } from "@/lib/festival-series";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const ABOUT_TITLE = "소개 · AWARDSEEN";
const ABOUT_DESCRIPTION =
  "AWARDSEEN은 전 세계 영화제 및 비평가상 수상작을 한눈에 모아보고, 나만의 관람 기록·별점·한줄평을 남기는 영화 아카이브 서비스입니다.";

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "AWARDSEEN",
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    url: `${SITE_URL}/about`,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

function fmt(n: number): string {
  return n.toLocaleString("ko-KR");
}

export default function AboutPage() {
  const seriesCount = FESTIVAL_SERIES.length;
  const editionCount = FESTIVALS.length;
  const movieCount = getAllMovieIds().length;
  const years = getFestivalYears();
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);

  return (
    <>
      <PageTopbar />

      <main className="wrap legal-wrap">
        <h1 className="legal-title">소개</h1>
        <p className="legal-lead">
          전 세계 영화제 및 비평가상 수상작을 한눈에 모아보고, 나만의 관람
          기록·별점·한줄평을 남기는 영화 아카이브 서비스입니다.
        </p>

        <dl className="legal-facts">
          <div className="legal-fact">
            <dt>수록 규모</dt>
            <dd>
              {seriesCount}개 시리즈 · {fmt(editionCount)}회차 ·{" "}
              {fmt(movieCount)}편 ({minYear}–{maxYear})
            </dd>
          </div>
          <div className="legal-fact">
            <dt>데이터 출처</dt>
            <dd>
              수상 기록은 한국어·영어 위키백과의 수상자 목록을 바탕으로 하며,
              감독·개봉 연도와 인물 사진은 위키데이터·위키미디어 공용(CC)
              자료를 씁니다.
            </dd>
          </div>
          <div className="legal-fact">
            <dt>문의</dt>
            <dd>
              <a href="mailto:master@awardseen.com" className="legal-link">
                master@awardseen.com
              </a>
            </dd>
          </div>
        </dl>
      </main>

      <ScrollToTopButton />
      <FloatingBackButton />
    </>
  );
}
