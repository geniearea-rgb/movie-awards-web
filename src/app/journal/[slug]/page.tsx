import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import FloatingBackButton from "@/components/FloatingBackButton";
import JsonLd from "@/components/JsonLd";
import PageTopbar from "@/components/PageTopbar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import {
  JOURNAL_ARTICLES,
  formatJournalDate,
  getJournalArticle,
  journalArticlePath,
  type JournalBlock,
} from "@/data/journal";
import {
  OG_IMAGE,
  buildJournalArticleJsonLd,
  buildJournalArticleTitle,
  journalPostPath,
} from "@/lib/seo";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) {
    return { title: "AWARDSEEN", robots: { index: false, follow: false } };
  }
  const title = buildJournalArticleTitle(article.title);
  const canonical = journalPostPath(article.slug);
  return {
    title,
    description: article.summary,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      locale: "ko_KR",
      siteName: "AWARDSEEN",
      title,
      description: article.summary,
      url: canonical,
      publishedTime: article.publishedAt,
      section: article.category,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: article.summary,
      images: [OG_IMAGE],
    },
  };
}

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

/**
 * 본문 문자열 안의 `[라벨](/경로)` 를 링크로 바꾼다.
 * - `/` 로 시작하는 내부 링크는 Next `Link` 로 (클라이언트 내비게이션)
 * - `http(s)` 외부 링크는 새 탭으로
 */
function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    if (href.startsWith("/")) {
      nodes.push(
        <Link key={`l${key}`} href={href} className="journal-link">
          {label}
        </Link>
      );
    } else if (/^https?:\/\//i.test(href)) {
      nodes.push(
        <a
          key={`l${key}`}
          href={href}
          className="journal-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {label}
        </a>
      );
    } else {
      nodes.push(label);
    }
    lastIndex = pattern.lastIndex;
    key += 1;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

function JournalBlockView({ block }: { block: JournalBlock }) {
  if (block.kind === "h2") {
    return <h2 className="journal-h2">{block.text}</h2>;
  }
  if (block.kind === "ul") {
    return (
      <ul className="journal-ul">
        {block.items.map((item, i) => (
          <li key={i}>{renderInline(item)}</li>
        ))}
      </ul>
    );
  }
  return <p className="journal-p">{renderInline(block.text)}</p>;
}

/**
 * 저널 상세 (`/journal/[slug]`) — 오리지널 가이드·해설 본문.
 * 상단바·푸터는 공통 컴포넌트를 그대로 쓰고, 본문만 다크 미니멀 타이포로 읽는다.
 */
export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) notFound();

  const canonical = journalPostPath(article.slug);
  const jsonLd = buildJournalArticleJsonLd({
    slug: article.slug,
    title: article.title,
    description: article.summary,
    category: article.category,
    publishedAt: article.publishedAt,
    canonical,
  });

  // 하단 '다른 글' — 목록 순서대로 이 글의 다음 3편 (끝에 닿으면 처음으로)
  const index = JOURNAL_ARTICLES.findIndex((item) => item.slug === article.slug);
  const related = [1, 2, 3].map(
    (offset) => JOURNAL_ARTICLES[(index + offset) % JOURNAL_ARTICLES.length]
  );

  return (
    <>
      <PageTopbar />

      <main className="wrap journal-wrap journal-article-wrap">
        <nav className="journal-crumb" aria-label="저널">
          <Link href="/journal" className="journal-crumb-link">
            ← 저널
          </Link>
        </nav>

        <article className="journal-article">
          <header className="journal-article-head">
            <p className="journal-item-meta">
              <span className="journal-item-category">{article.category}</span>
              <span className="journal-item-dot" aria-hidden="true">
                ·
              </span>
              <time dateTime={article.publishedAt}>
                {formatJournalDate(article.publishedAt)}
              </time>
              <span className="journal-item-dot" aria-hidden="true">
                ·
              </span>
              <span>{article.readMinutes}분 읽기</span>
            </p>
            <h1 className="journal-article-title">{article.title}</h1>
            <p className="journal-article-lead">{article.lead}</p>
          </header>

          <div className="journal-body">
            {article.blocks.map((block, i) => (
              <JournalBlockView key={i} block={block} />
            ))}
          </div>
        </article>

        <section className="journal-related" aria-label="다른 글">
          <h2 className="journal-related-heading">다른 글</h2>
          <ul className="journal-related-list">
            {related.map((item) => (
              <li key={item.slug} className="journal-related-item">
                <Link
                  href={journalArticlePath(item.slug)}
                  className="journal-related-link"
                >
                  <span className="journal-related-category">
                    {item.category}
                  </span>
                  <span className="journal-related-title">{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <nav className="journal-prevnext" aria-label="저널 목록 돌아가기">
          <Link href="/journal" className="journal-link">
            저널 전체 글 보기 →
          </Link>
        </nav>
      </main>

      <ScrollToTopButton />
      <FloatingBackButton />
      <JsonLd data={jsonLd} />
    </>
  );
}
