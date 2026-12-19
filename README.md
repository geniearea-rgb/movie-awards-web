# 🎬 어워드 수상 — 영화제 BEST

청룡·백상·부일·칸·베니스·베를린·골든글로브·아카데미 영화제 수상작을 **골드 트로피 카드**로 모아 보고,
**본 영화는 체크해서 계정에 저장**하는 도장 깨기 웹서비스입니다.

- 비로그인 방문자: 영화제 카드 그리드 · 수상작 포스터 · 상세 화면을 로그인 없이 모두 볼 수 있음
- 첫 화면: Figma 시안 그대로 — 상단 **어워드 수상** 헤더(검색창 + 파란 로그인 버튼), **연도별 섹션**(`2026 수상작`, `2025 수상작`), 우측 위 **연도 필터 드롭다운**(전체 / 2026 / 2025), 6열 카드 그리드
- 카드: `47회 청룡영화제`·`2026.11` 같은 짧은 제목/날짜, 좌측 하단 **초록 원형 도넛 게이지**(`4/7`), 우측 하단 **영화제 별 골드 트로피**(`public/trophies/`)
- 상단 검색창: 영화 제목·감독·수상 내역·영화제 이름으로 검색하면 어느 영화제, 언제 수상했는지와 함께 결과가 떠오르고, 결과에서 바로 **체크/체크 해제**하거나 **영화제 상세로 이동** 가능
- `봤다면 체크` 클릭 → 비로그인이면 **"내 기록을 저장하려면 3초 로그인"** 모달 → **Google / Kakao 로그인**
- 로그인 완료(`/auth/callback`) → 방금 누른 영화가 자동으로 DB에 저장되고 **내 기록(`/me`)** 페이지로 이동
- 로그인 상태: 유저별 체크 기록이 Supabase(`watched_movies`)에 저장되어 새로고침·다른 기기에서도 유지

## 화면과 주소

| 주소 | 설명 |
| --- | --- |
| `/` | 어워드 수상 홈 — 연도별 카드 그리드, 연도 필터, 영화 검색(비로그인도 조회 가능) |
| `/festival/[id]` | 영화제 상세 — 수상작 포스터·체크 버튼·전체/안 본 영화/본 영화 필터 |
| `/me` | 내 기록 — 전체 진행률, 영화제별 진행률, 본 영화 목록, 로그아웃 (비로그인 시 로그인 카드) |
| `/auth/callback` | Supabase OAuth 코드 교환 + 눌렀던 영화 자동 저장 콜백 |

## 프로젝트 구조

```
movie-awards-web/
├─ public/
│  ├─ posters/                # 포스터 이미지 31장 (mini-apps/movie-awards/posters 에서 복사)
│  └─ trophies/               # 영화제별 골드 트로피 일러스트 8종 (검은 배경 PNG, 카드에서 screen 블렌드)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx / globals.css
│  │  ├─ page.tsx              # 어워드 수상 홈 (/)
│  │  ├─ festival/[id]/page.tsx
│  │  ├─ me/page.tsx           # 내 기록 (/me)
│  │  ├─ auth/callback/route.ts
│  │  ├─ not-found.tsx / icon.svg
│  ├─ components/
│  │  ├─ HomeBoard.tsx         # 헤더 검색·연도 필터·카드 그리드·검색 결과·체크 토글
│  │  ├─ FestivalDetail.tsx    # 체크 토글 + 로그인 유도 모달
│  │  ├─ LoginModal.tsx / LoginPanel.tsx / SignOutButton.tsx / UncheckButton.tsx
│  │  └─ icons.tsx
│  ├─ data/festivals.ts        # 영화제·수상작 데이터 (shortTitle·date·year·trophy 포함)
│  └─ lib/
│     ├─ search.ts             # 제목·감독·수상·영화제 이름 검색
│     ├─ auth-client.ts        # 로그인 시작, 눌렀던 영화 기억
│     ├─ watched.ts            # 서버에서 내 체크 목록 읽기
│     └─ supabase/ (config.ts, client.ts, server.ts)
├─ supabase/schema.sql         # watched_movies 테이블 + RLS 정책
├─ .env.local.example
└─ package.json
```

---

## 윤이 따라 하는 배포 순서

준비물: **Supabase 무료 계정**, **Vercel 무료 계정**, Google/Kakao 로그인용 무료 개발자 앱.
아래 4단계만 하면 실제 링크로 서비스가 열립니다. (전체 20~30분)

### 1단계. Supabase 프로젝트 만들기

1. <https://supabase.com> 로그인 → **New project**
2. 이름은 아무거나(예: `movie-awards`), **Database Password**는 잘 적어 두고,
   Region은 **Northeast Asia (Seoul)** 선택 → **Create new project** (1~2분 기다림)

### 2단계. SQL 실행해서 테이블 만들기

1. Supabase 왼쪽 메뉴 **SQL Editor** → **New query**
2. 이 프로젝트의 `supabase/schema.sql` 내용을 **전부 복사해서 붙여넣기** → **Run**
3. `Success. No rows returned` 가 나오면 OK.
   - 왼쪽 **Table Editor**에 `watched_movies` 테이블이 생기고,
   - **Authentication → Policies**(또는 테이블의 RLS 표시)에 본인만 조회/추가/삭제하는 정책 4개가 잡혀 있으면 정상입니다.

### 3단계. Supabase 주소·키 복사해서 환경변수 넣기

1. Supabase 왼쪽 **Project Settings → API**(또는 **Data API**)에서 두 값을 복사
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / publishable key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     (요즘 화면에는 `Publishable key`로 보일 수 있고, `sb_publishable_...` 로 시작해도 그대로 쓰면 됩니다. **secret/service_role 키는 절대 쓰지 마세요.**)
2. 이 폴더(`movie-awards-web`)에서:

```bash
npm install
cp .env.local.example .env.local
# .env.local 파일을 열어 위 두 값을 붙여넣기
npm run dev
```

3. 브라우저에서 <http://localhost:3000> 확인 — 영화제 목록과 포스터가 보이면 1차 성공.

### 4단계. Google / Kakao 로그인 켜기

두 로그인 모두 **공급자(Google·Kakao) → Supabase → 우리 앱** 순서로 이어집니다.
공급자 설정 화면에 넣을 **Redirect URI(콜백 주소)** 는 항상 이 모양입니다:

```
https://<Supabase 프로젝트 ref>.supabase.co/auth/v1/callback
```

> `<프로젝트 ref>`는 Project URL의 `https://`와 `.supabase.co` 사이의 문자열입니다.
> Supabase **Authentication → Sign In / Providers → Google(또는 Kakao)** 을 펼치면
> **Callback URL**이 있어서 복사 버튼으로 바로 복사할 수 있습니다.

#### 4-A. Google 로그인

1. <https://console.cloud.google.com> → 프로젝트 만들기(또는 선택)
2. **Google Auth Platform → 시작하기(Get started)** 에서
   - 앱 이름(예: `영화제 BEST`), 지원 이메일(윤 이메일) 입력
   - 대상(Audience): **External(외부)** → 저장
3. **Clients(클라이언트) → Create client(클라이언트 만들기)**
   - 애플리케이션 유형: **웹 애플리케이션**
   - 승인된 리디렉션 URI → **Add URI** → 위의 `https://<ref>.supabase.co/auth/v1/callback` 입력 → 만들기
   - 생성된 **Client ID**와 **Client secret** 복사
4. Supabase **Authentication → Sign In / Providers → Google**
   - **Enable** 켜기 → Client ID / Client Secret 붙여넣기 → **Save**

#### 4-B. Kakao 로그인

1. <https://developers.kakao.com> 로그인 → **내 애플리케이션 → 애플리케이션 추가하기**
   - 앱 이름(예: `영화제 BEST`), 사업자명(본인 이름 가능) → 저장
2. **앱 설정 → 앱 키 / 플랫폼 키** 에서 **REST API 키** 복사
   (또는 앱 → **일반(General)** 에서 확인)
3. **REST API 키 → 리디렉션 URI(Redirect URI)** 에 위의 `https://<ref>.supabase.co/auth/v1/callback` 등록 → 저장
   - 같은 화면의 **Client secret** 코드도 복사 (없으면 새로 발급)
4. **제품 설정 → 카카오 로그인** 에서 **사용 설정 ON**
   - **동의항목**에서 `profile_nickname(닉네임)` 을 켜 두세요. (`account_email`은 비즈 앱만 가능하니 안 켜도 됩니다)
5. Supabase **Authentication → Sign In / Providers → Kakao**
   - **Enable** 켜기 → REST API 키(Client ID)와 Client Secret 붙여넣기
   - **Allow users without an email(이메일 없는 사용자 허용)** 을 꼭 **ON** (카카오는 이메일 동의 없이도 로그인되게)
   - **Save**

> 이 앱은 이메일이 없어도 닉네임으로 표시되고 정상 로그인되도록 만들어져 있습니다.

### 5단계. Supabase에 우리 사이트 주소 허용하기

Supabase **Authentication → URL Configuration**:

- **Site URL**: Vercel 배포 후 받는 주소 (예: `https://movie-awards-web.vercel.app`) — 배포 전 임시로는 `http://localhost:3000`
- **Redirect URLs** 에 아래를 추가:
  - `http://localhost:3000/auth/callback`
  - `https://<윤의 Vercel 주소>/auth/callback`
  - `https://<윤의 Vercel 주소>/**`  ← 미리보기·외부 도메인까지 허용하려면 함께 추가
- **Save**

### 6단계. Vercel 무료 배포

**방법 A — GitHub로 올리기 (추천)**

1. GitHub에 새 저장소(예: `movie-awards-web`)를 만들고 이 폴더를 올리기
   ```bash
   cd projects/movie-awards-web
   git init
   git add .
   git commit -m "영화제 BEST 웹서비스 v1"
   git branch -M main
   git remote add origin https://github.com/<깃허브아이디>/movie-awards-web.git
   git push -u origin main
   ```
   (`.env.local`은 `.gitignore`에 있어서 올라가지 않습니다)
2. <https://vercel.com> → **Add New… → Project** → 위 저장소 **Import**
3. Framework Preset: **Next.js** 자동 인식 → **Environment Variables** 에 두 개 추가
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   (Production · Preview · Development 모두 체크)
4. **Deploy** → 1~2분 뒤 `https://<프로젝트명>.vercel.app` 주소 발급
5. 이 주소를 **5단계(Supabase URL Configuration)** 에 넣고, 바꼈으면 Vercel에서 **Redeploy**

**방법 B — 터미널에서 바로 올리기**

```bash
npm i -g vercel
vercel login
vercel            # 미리보기 배포 (처음에 프로젝트 연결 질문에 Enter)
vercel --prod     # 운영 배포
```

- 배포 후 <https://vercel.com> → 프로젝트 → **Settings → Environment Variables** 에서 두 환경변수 추가 → **Deployments → Redeploy**
- 환경변수는 **빌드할 때** 코드에 들어가므로, 값을 추가/변경하면 **반드시 Redeploy** 해야 반영됩니다.

> 무료 요금제: Supabase Free + Vercel Hobby 로 시작 비용 0원. (커스텀 도메인은 별도 연 2~3만 원)

---

## 배포 후 꼭 해 볼 테스트 (A 역할)

1. **시크릿 창**(또는 다른 브라우저/폰)에서 Vercel 링크 열기 → 로그인 없이 영화제 목록·포스터가 보임
2. 영화제 하나 클릭 → 수상작 포스터·제목·수상 내역 확인
3. 아무 영화의 **`봤다면 체크`** 클릭 → **"내 기록을 저장하려면 3초 로그인"** 모달 뜸
4. **Google 로그인** (또는 **Kakao 로그인**) → 인증 완료 → `/me` **내 기록** 페이지로 이동
   - 상단 초록 배너: "방금 누른 '○○'를 내 기록에 저장했어요!"
   - 전체 진행률·영화제별 진행률·내가 본 영화 목록에 방금 작품이 들어가 있음
5. 새로고침해도 유지, 다른 기기에서 같은 계정으로 로그인해도 유지
6. 영화제 화면에서 체크를 다시 누르면 초록 체크가 해제되고 `/me`에서도 사라짐
7. 우측 상단 **로그아웃** → 다시 비로그인 상태

## 문제가 생기면

| 증상 | 원인 · 해결 |
| --- | --- |
| 로그인 버튼을 누르면 "아직 Supabase가 연결되지 않았어요" | `.env.local`(로컬) 또는 Vercel 환경변수에 두 값이 없음. 넣고 다시 실행 / **Redeploy** |
| Google `redirect_uri_mismatch` | Google Console의 승인된 리디렉션 URI가 `https://<ref>.supabase.co/auth/v1/callback` 과 **한 글자도 다르지 않게** 일치해야 함 |
| 카카오 `KOE006` / `KOE004` / `KOE205` | KOE006=Redirect URI 불일치, KOE004=카카오 로그인 사용 설정 OFF, KOE205=이메일 동의 문제 → Supabase Kakao 설정의 **Allow users without an email** ON |
| 로그인 후 `localhost`나 엉뚱한 주소로 감 | Supabase **URL Configuration**의 Site URL·Redirect URLs에 Vercel 주소(`.../auth/callback`) 추가 |
| `Unsupported provider` / 로그인 창이 안 열림 | Supabase Providers에서 해당 로그인 **Enable** 및 키 저장 확인 |
| 로그인은 되는데 체크 저장 실패 배너 | `supabase/schema.sql`을 SQL Editor에서 실행했는지 확인. RLS 정책 4개 확인 |
| 카카오 로그인 후 이름이 "회원"으로 보임 | Supabase Kakao의 `Allow users without an email` ON + 카카오 동의항목 `닉네임` ON |
| Vercel에서 영화제 상세가 404 | 프로젝트 루트가 `movie-awards-web`인지 확인 (Root Directory 설정) |

## 영화제·수상작 추가하는 법

- 데이터: `src/data/festivals.ts` 의 `FESTIVALS` 배열에 객체를 추가
  ```ts
  {
    id: "blue-dragon-27",
    title: "27 청룡영화제",
    subtitle: "제48회 청룡영화상 · 2027.11",
    shortTitle: "48회 청룡영화제",   // 카드에 보이는 짧은 제목
    date: "2027.11",                  // 카드 날짜 + 연도 섹션 구분
    year: 2027,
    trophy: "bluedragon",             // bluedragon | buil | venice | cannes | baeksang | oscar | berlin | globes
    movies: [
      { id: "some_movie", title: "영화 제목", meta: "감독 · 2027", awards: "최우수작품상", poster: "posters/some_movie.jpg" },
    ],
  }
  ```
- 포스터: `public/posters/` 에 `some_movie.jpg` 저장
- 트로피: `public/trophies/` 의 검은 배경 PNG를 쓰고, 새 트로피는 `TROPHY_IMAGES`에 한 줄 추가 (카드에서 `mix-blend-mode: screen`으로 합성되어 검은 배경이 사라짐)
- `movie.id`는 **영화마다 고유하게** 정하고, 여러 영화제에 같은 영화가 오르면 **같은 id**를 쓰면 한 번 체크할 때 모든 영화제에서 함께 체크됩니다.
- 수정 후 `git push`(또는 `vercel --prod`)하면 자동 반영. Supabase는 그대로 씁니다.

## 개발 명령어

```bash
npm run dev        # 로컬 개발 서버 (http://localhost:3000)
npm run build      # 프로덕션 빌드 + 타입 검사
npm run start      # 빌드 결과 실행
npm run typecheck  # TypeScript 검사만
```

- 환경변수가 비어 있어도 `npm run build` 와 모든 화면(목록·상세·`/me`)은 정상 렌더링됩니다.
  설정 안내는 **로그인을 시도할 때만** 모달/카드에 표시됩니다.
