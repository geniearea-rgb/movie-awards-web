import type { Metadata } from "next";
import Link from "next/link";
import FloatingBackButton from "@/components/FloatingBackButton";
import PageTopbar from "@/components/PageTopbar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const PRIVACY_TITLE = "개인정보처리방침 · AWARDSEEN";
const PRIVACY_DESCRIPTION =
  "AWARDSEEN 개인정보처리방침 — 수집하는 정보, 이용 목적, 보관과 파기, 쿠키·분석·광고, 이용자의 권리를 안내합니다.";

export const metadata: Metadata = {
  title: PRIVACY_TITLE,
  description: PRIVACY_DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "AWARDSEEN",
    title: PRIVACY_TITLE,
    description: PRIVACY_DESCRIPTION,
    url: `${SITE_URL}/privacy`,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: PRIVACY_TITLE,
    description: PRIVACY_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageTopbar />

      <main className="wrap legal-wrap">
        <h1 className="legal-title">개인정보처리방침</h1>
        <p className="legal-updated">시행일 2027-01-01 · 운영 Yoon Studio</p>

        <section className="legal-section">
          <h2>1. 수집하는 정보</h2>
          <ul>
            <li>
              Google 로그인 시: 이메일 주소, 이름(닉네임), 프로필 사진
            </li>
            <li>
              Kakao 로그인 시: 닉네임, 프로필 사진, 선택적 이메일(카카오 계정에
              연결된 경우)
            </li>
            <li>
              서비스 이용 과정에서: 본 영화, 별점, 한줄평, 보고싶은 영화 목록
            </li>
            <li>
              방문·이용 통계: 쿠키를 통한 페이지 방문, 체류 시간, 기기·브라우저
              정보
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>2. 이용 목적</h2>
          <ul>
            <li>로그인한 사용자 구분과 관람 기록 저장</li>
            <li>서비스 이용 현황 분석과 품질 개선</li>
            <li>광고 게재 시 이용자에게 맞는 광고 표시</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. 보관 및 파기</h2>
          <p>
            수집한 정보는 Supabase에 저장되며, Google·Kakao 계정으로 본인을
            구분합니다.
            삭제를 요청하면 지체 없이 파기합니다. 요청처:{" "}
            <a href="mailto:yoonstudio.help@gmail.com" className="legal-link">
              yoonstudio.help@gmail.com
            </a>
            <br />
            계정과 저장된 기록을 삭제하는 방법은{" "}
            <Link href="/account-deletion" className="legal-link">
              계정 및 데이터 삭제 안내
            </Link>
            에서 확인할 수 있습니다.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. 제3자 제공 및 처리 위탁</h2>
          <p>
            수집한 정보를 제3자에게 판매하거나 제공하지 않습니다. 서비스 운영을
            위해 Supabase(로그인·데이터 저장), Vercel(호스팅), Google·Kakao(로그인)를
            이용합니다.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. 쿠키·분석·광고</h2>
          <ul>
            <li>
              Google 애널리틱스(GA4)로 방문·이용 통계를 수집합니다.
            </li>
            <li>
              Google AdSense 광고를 게재할 수 있으며, Google을 포함한 제3자
              광고 사업자가 광고 쿠키를 사용할 수 있습니다.
            </li>
            <li>
              맞춤 광고는 Google 광고 설정(adssettings.google.com)에서 끌 수
              있습니다.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>6. 이용자의 권리</h2>
          <p>
            자신의 정보를 열람·정정·삭제하거나 처리 정지를 요청할 수 있습니다.{" "}
            <a href="mailto:yoonstudio.help@gmail.com" className="legal-link">
              yoonstudio.help@gmail.com
            </a>
            로 요청해 주세요. 계정 삭제 절차는{" "}
            <Link href="/account-deletion" className="legal-link">
              계정 및 데이터 삭제 안내
            </Link>
            를 참고해 주세요.
          </p>
        </section>

        <section className="legal-section">
          <h2>7. 문의처</h2>
          <p>
            운영: Yoon Studio (AWARDSEEN)
            <br />
            이메일:{" "}
            <a href="mailto:yoonstudio.help@gmail.com" className="legal-link">
              yoonstudio.help@gmail.com
            </a>
          </p>
        </section>
      </main>

      <ScrollToTopButton />
      <FloatingBackButton />
    </>
  );
}
