import type { Metadata } from "next";
import Link from "next/link";
import FloatingBackButton from "@/components/FloatingBackButton";
import PageTopbar from "@/components/PageTopbar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const TITLE = "계정 및 데이터 삭제 안내 · AWARDSEEN";
const DESCRIPTION =
  "AWARDSEEN(Yoon Studio) 계정과 저장된 관람 기록을 삭제하는 방법, 삭제되는 데이터와 처리 기간을 안내합니다.";

const CONTACT_EMAIL = "yoonstudio.help@gmail.com";
const DELETE_SUBJECT = "[AWARDSEEN] 계정 및 데이터 삭제 요청";
const DELETE_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  DELETE_SUBJECT
)}&body=${encodeURIComponent(
  "- 가입한 Google/Kakao 이메일 주소:\n- 삭제를 원하는 범위(계정 전체 또는 일부 기록):\n"
)}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/account-deletion" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "AWARDSEEN",
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/account-deletion`,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function AccountDeletionPage() {
  return (
    <>
      <PageTopbar />

      <main className="wrap legal-wrap">
        <h1 className="legal-title">계정 및 데이터 삭제 안내</h1>
        <p className="legal-updated">시행일 2027-01-01</p>

        <p className="legal-lead">
          AWARDSEEN 계정과 저장된 관람 기록을 삭제하는 방법입니다. 앱 안에서
          바로 계정을 지우는 기능은 아직 없어, 아래 이메일로 요청해 주시면
          본인 확인 후 지체 없이 삭제해 드립니다.
        </p>

        <dl className="legal-facts">
          <div className="legal-fact">
            <dt>앱 이름</dt>
            <dd>AWARDSEEN</dd>
          </div>
          <div className="legal-fact">
            <dt>개발자 · 운영</dt>
            <dd>Yoon Studio</dd>
          </div>
          <div className="legal-fact">
            <dt>삭제 요청 · 문의</dt>
            <dd>
              <a href={`mailto:${CONTACT_EMAIL}`} className="legal-link">
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
        </dl>

        <section className="legal-section">
          <h2>1. 삭제 요청 방법</h2>
          <ul>
            <li>
              AWARDSEEN에 가입할 때 사용한 Google 또는 Kakao 계정의 이메일
              주소로{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="legal-link">
                {CONTACT_EMAIL}
              </a>
              {" "}로 메일을 보내 주세요. Kakao 계정에 이메일이 없다면 카카오
              닉네임을 적어 주세요.
            </li>
            <li>
              메일 제목: <strong>{DELETE_SUBJECT}</strong>
            </li>
            <li>
              메일 본문: 가입한 Google/Kakao 이메일 주소를 적어 주세요. 본인
              확인에 사용하며, 확인이 끝나면 바로 삭제를 진행합니다.
            </li>
            <li>
              <a href={DELETE_MAILTO} className="legal-link">
                메일 앱으로 삭제 요청 메일 쓰기 (제목 입력됨)
              </a>
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>2. 삭제되는 데이터</h2>
          <p>요청하시면 계정과 아래 데이터를 모두 삭제합니다.</p>
          <ul>
            <li>
              계정 정보: Google/Kakao 로그인으로 받은 이메일 주소, 이름(닉네임),
              프로필 사진
            </li>
            <li>관람 기록: 본 영화 체크, 별점, 한 줄 평</li>
            <li>보고 싶은 영화(찜) 목록</li>
            <li>
              위 정보와 연결된 Supabase 저장 데이터 일체
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. 처리 기간</h2>
          <p>
            삭제 요청을 확인한 뒤 지체 없이 계정과 데이터를 삭제합니다. 삭제가
            끝나면 요청에 사용한 이메일 주소로 완료 안내를 보내 드립니다.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. 보관되는 데이터</h2>
          <ul>
            <li>
              법령상 보관 의무가 있는 경우를 제외하고, 삭제 후에는 계정과 관람
              기록을 보관하지 않습니다. 현재 AWARDSEEN은 유료 결제나 구독을
              받지 않아 법령에 따라 따로 보관해야 하는 결제·거래 기록은
              없습니다.
            </li>
            <li>
              방문·이용 통계(Google 애널리틱스)와 광고 쿠키(Google AdSense)는
              Google이 처리하며 AWARDSEEN 계정과 직접 연결되지 않습니다. 브라우저
              쿠키는 브라우저 설정에서 삭제할 수 있고, 맞춤 광고는 Google 광고
              설정(adssettings.google.com)에서 끌 수 있습니다.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>5. 계정은 그대로 두고 기록만 지우기</h2>
          <p>
            계정 삭제 없이 일부 기록만 지우고 싶다면 앱의 내 기록(/me)에서 본
            영화 체크 해제, 찜 해제, 별점 해제(0점), 한 줄 평 삭제를 할 수
            있습니다.
          </p>
        </section>

        <section className="legal-section">
          <h2>6. 자세한 내용</h2>
          <p>
            수집하는 정보와 이용 목적 등은{" "}
            <Link href="/privacy" className="legal-link">
              개인정보처리방침
            </Link>
            에서 확인할 수 있습니다. 그 밖의 문의는{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="legal-link">
              {CONTACT_EMAIL}
            </a>
            로 보내 주세요.
          </p>
        </section>
      </main>

      <ScrollToTopButton />
      <FloatingBackButton />
    </>
  );
}
