import type { Metadata } from "next";
import Link from "next/link";
import FloatingBackButton from "@/components/FloatingBackButton";
import JsonLd from "@/components/JsonLd";
import PageTopbar from "@/components/PageTopbar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import {
  JOURNAL_ARTICLES,
  formatJournalDate,
} from "@/data/journal";
import {
  JOURNAL_DESCRIPTION,
  JOURNAL_TITLE,
  OG_IMAGE,
  buildJournalListJsonLd,
  journalPath,
} from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const CANONICAL = journalPath();

export const metadata: Metadata = {
  title: JOURNAL_TITLE,
  description: JOURNAL_DESCRIPTION,
  alternates: { canonical: "/journal" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "AWARDSEEN",
    title: JOURNAL_TITLE,
    description: JOURNAL_DESCRIPTION,
    url: CANONICAL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: JOURNAL_TITLE,
    description: JOURNAL_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/**
 * 저널 목록 (`/journal`) — 영화제·시상식 읽을거리.
 * 법률 페이지(`/about` · `/privacy`)와 같은 다크 미니멀 톤: 카드/테두리 없이
 * 얇은 구분선과 여백만으로 글 목록을 나열한다.
 */
export default function JournalPage() {
  return (
    <>
      <PageTopbar />

      <main className="wrap journal-wrap">
        <header className="journal-head">
          <h1 className="journal-title">저널</h1>
          <p className="journal-lead">
            영화제와 시상식을 읽는 법. AWARDSEEN에 수록된 30개 시리즈·
            1,024회차·2,646편의 수상 기록을 바탕으로 쓴 가이드와 해설입니다.
          </p>
        </header>

        <ul className="journal-list">
          {JOURNAL_ARTICLES.map((article) => (
            <li key={article.slug} className="journal-item">
              <Link
                href={`/journal/${article.slug}`}
                className="journal-item-link"
              >
                <p className="journal-item-meta">
                  <span className="journal-item-category">
                    {article.category}
                  </span>
                  <span className="journal-item-dot" aria-hidden="true">
                    ·
                  </span>
                  <span>{formatJournalDate(article.publishedAt)}</span>
                  <span className="journal-item-dot" aria-hidden="true">
                    ·
                  </span>
                  <span>{article.readMinutes}분 읽기</span>
                </p>
                <h2 className="journal-item-title">{article.title}</h2>
                <p className="journal-item-summary">{article.summary}</p>
              </Link>
            </li>
          ))}
        </ul>

        <p className="journal-foot-note">
          수상 기록은{" "}
          <Link href="/about" className="journal-link">
            소개 페이지
          </Link>
          에서 밝힌 것처럼 위키백과·위키데이터 자료를 바탕으로 정리합니다.
          발표 직후 새 회차가 반영되면 관련 글의 숫자도 함께 갱신합니다.
        </p>
      </main>

      <ScrollToTopButton />
      <FloatingBackButton />
      <JsonLd data={buildJournalListJsonLd(JOURNAL_ARTICLES)} />
    </>
  );
}
