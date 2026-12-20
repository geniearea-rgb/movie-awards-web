# 🎬 AWARDSEEN — 영화제 수상작 기록 (어워드 수상)

1990~2026년 청룡·백상·부일·칸·베니스·베를린·골든글로브·아카데미·영국 BAFTA·대종상·부산국제영화제 11개 영화제 수상작을 **골드 트로피 카드**로 모아 보고,
**본 영화는 체크해서 Google 계정에 저장**하는 도장 깨기 웹서비스입니다. 상단 헤더·페이지 제목·로그인 화면의 브랜드 로고는 **AWARDSEEN**(골드 트로피 + 흰색 대문자 워드마크)입니다.

- **메인 상단 랜덤 히어로 배너**(로그인·로그아웃 동일): 우측에 가로 300px 이상 선명한 수상작 포스터를 크게 깔고 다중 마스크로 `#0f0f0f`에 스며들게 한 뒤, 좌측에 해당 영화제 실제 트로피 · `{회차}회 {영화제} {연도}` · 큰 제목 · 금색 수상 내역 · 별점 배지(`★ 0~5`) · `○/✔ 본 영화` 버튼을 보여 줍니다. 새로고침할 때마다 직전 작품을 피해 다른 수상작이 랜덤 선택되고(`sessionStorage["ma_hero_last_v1"]`), **10분마다** 크로스페이드로 자동 교체됩니다. 제목/정보를 누르면 해당 영화제 회차(`/festival/[id]`)로 이동합니다.
- 로그인 전에도 히어로·별점·`○ 본 영화` 버튼이 보이고, 누르면 기존처럼 방문 기록을 저장한 뒤 `/login`으로 이동합니다. 로그인 후에는 저장된 별점·본 영화가 히어로·상단 정복률 바·11개 영화제 스트립 카운터·하단 카드 그리드에 즉시 반영됩니다.

- 비로그인 방문자: 영화제 카드 그리드 · 수상작 포스터 · 상세 화면을 로그인 없이 모두 볼 수 있음
- 첫 화면(로그아웃): 상단 **AWARDSEEN** 헤더(로그인 안내 + 돋보기 검색 + 파란 `로그인` 버튼), **랜덤 히어로 배너**, 그 아래 50% 반투명·테두리 없는 **11개 영화제 트로피 스트립**(영화제별 트로피·이름·카운터), **연도별 섹션**(`2026 수상작` … `1990 수상작`), 우측 위 **연도 필터 드롭다운**(전체 / 2026 / … / 1990), 6열 카드 그리드
  - `전체` 보기에서는 최신 **5년(2026~2022)**만 먼저 보여 주고, 아래 가운데 버튼 **`더 보기 (+5년)`**(남은 연도 수 표시)을 누를 때마다 5년씩 더 펼칩니다. 연도를 하나 고르면 그 해만 바로 보여 주고 `더 보기` 버튼은 나오지 않습니다.
  - 카드: 대표 수상작 **포스터 배경 + 어두운 그라데이션**, 좌상단 `47회 청룡영화제`·`2026.11`, 좌하단 `총 {N}` 배지, 우하단 영화제별 골드 트로피
- 첫 화면(로그인): 상단 헤더(프로필 사진 + `{이름} 님` + 전체 정복률 `{본 수} / {전체}편`·`{퍼센트}%` 진행률 바 → 누르면 `/me` 내 기록, 돋보기 검색, `로그아웃`), 카드도 **로그아웃과 같은 대표 수상작 포스터 배경 + 어두운 그라데이션**, 좌하단 **초록 원형 도넛 게이지**(`{본 영화}/{전체}`, 안쪽 반투명 검정 원판), 우하단 골드 트로피
- 상단 돋보기 클릭 → **검색 모달**: 영화 제목·감독·영화제·수상명으로 검색하면 연도·영화제·수상 내역이 표시되고, 결과에서 바로 **본 영화 체크** 또는 **영화제 화면으로 이동**
- 영화제 화면(서브페이지): 상단 `< {회차}회 {영화제명}`, 필터(`전체` / `✔ 본 영화` / `○ 본 영화`) + `총 {N}편`, 포스터 카드(좌상단 제목·수상명 알약 · 좌하단 개인 별점 배지 `★ 0~5` · 아래 감독/연도 · `○ 본 영화`/`✔ 본 영화` 버튼)
- 영화제 화면에서 **뒤로가기(브라우저 뒤로가기 또는 상단 ← 버튼)** 하면 홈의 이전 스크롤 위치, 연도 필터, **펼쳐 둔 연도 수(더 보기 상태)**가 그대로 복원됩니다(영화제 카드 클릭 직전 `sessionStorage["ma_home_state_v1"]`에 `{scrollY, yearFilter, visibleYears}` 저장 → 홈 마운트 후 레이아웃이 잡히면 `requestAnimationFrame`으로 스크롤 복원).
- `○ 본 영화` 클릭 → 비로그인이면 **`/login` 페이지**로 이동(방금 누른 영화를 기억) → **Google 로그인** → `/auth/callback`에서 방금 누른 영화(`ma_pending_movie`)를 자동 저장하고 `/` **메인**으로 이동(상단 초록 배너로 저장 안내, 헤더 프로필을 누르면 `/me` 내 기록)
- **개인 별점**: 포스터 좌하단 `★ 0` 배지를 누르면 위로 `★ 5 / 4 / 3 / 2 / 1 / 0` 팝오버가 열리고, 선택하면 즉시 저장·닫힘. 0은 해제. `watched_movies`와 분리된 `movie_ratings` 테이블에 저장되며, SQL 마이그레이션 전에는 이 브라우저(`localStorage`)에 저장됐다가 테이블 생성 후 자동 업로드됩니다. 바깥 클릭·ESC·스크롤로 닫힙니다.
- 로그인 상태: 유저별 체크 기록이 Supabase(`watched_movies`)에 저장되어 새로고침·다른 기기에서도 유지
- 로그인은 **Google 로그인만** 지원합니다.

## 화면과 주소

| 주소 | 설명 |
| --- | --- |
| `/` | AWARDSEEN 홈 — 랜덤 히어로 배너, 11개 영화제 트로피 스트립, 연도별 카드 그리드, 연도 필터, 돋보기 검색 모달(비로그인도 조회 가능) |
| `/login` | 로그인 페이지 — `영화제 수상작 도장 깨기 !! 여기부터`, Google 로그인 버튼 (이미 로그인돼 있으면 `/`로 이동) |
| `/festival/[id]` | 영화제 보기 — 수상작 포스터 카드·상태 버튼·별점·전체/✔ 본 영화/○ 본 영화 필터 |
| `/award/[series]` | 영화제별 연도 페이지 — 한 영화제의 회차를 연도별로 모아 보기 |
| `/director/[slug]` | 감독별 연도 페이지 — 카드의 감독 이름을 누르면 그 감독의 수상작을 연도별로 보기 (여러 영화제 수상은 1장 카드 + 수상 내역 병합, 공동 감독은 이름마다 링크) |
| `/me` | 내 기록 — 전체 진행률, 내가 본 영화 목록, 연도별 영화제 진행률, 로그아웃 (비로그인 시 `/login`으로 이동) |
| `/auth/callback` | Supabase OAuth 코드 교환 + 눌렀던 영화 자동 저장 콜백 |

## 프로젝트 구조

```
movie-awards-web/
├─ public/
│  ├─ posters/                # 영화 포스터 이미지 1,211장(참조 1,210편 + 미참조 1장) (로컬 JPEG, 가로 182~400px · 세로 전단 비율)
│  └─ trophies/               # 영화제별 골드 트로피 일러스트 11종 (검은 배경 PNG, 카드에서 screen 블렌드)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx / globals.css
│  │  ├─ page.tsx              # 어워드 수상 홈 (/)
│  │  ├─ login/page.tsx        # 로그인 페이지 (/login)
│  │  ├─ festival/[id]/page.tsx
│  │  ├─ award/[series]/page.tsx
│  │  ├─ director/[slug]/page.tsx
│  │  ├─ me/page.tsx           # 내 기록 (/me)
│  │  ├─ auth/callback/route.ts
│  │  ├─ not-found.tsx / icon.svg
│  ├─ components/
│  │  ├─ HomeBoard.tsx         # 헤더·랜덤 히어로·연도 필터·카드 그리드(로그아웃/로그인 카드)·검색 모달
│  │  ├─ HeroBanner.tsx        # 메인 상단 랜덤 히어로 배너(10분 자동 교체·별점·본 영화)
│  │  ├─ FestivalDetail.tsx    # 필터·포스터 카드·상태 버튼
│  │  ├─ SeriesDetail.tsx / DirectorDetail.tsx # 영화제별·감독별 연도 페이지
│  │  ├─ DirectorNames.tsx     # 카드 감독명(이름마다 /director/[slug] 링크)
│  │  ├─ UserProgressWidget.tsx # 상단 프로필 사진 + 이름 + 전체 정복률 바 (클릭 시 /me)
│  │  ├─ LoginPage.tsx         # /login 화면
│  │  ├─ SearchModal.tsx       # 돋보기 검색 모달
│  │  ├─ Poster.tsx            # 포스터 이미지 + 타이포그래피 포스터 폴백(onError 포함)
│  │  ├─ SignOutButton.tsx / UncheckButton.tsx
│  │  └─ icons.tsx
│  ├─ data/festivals.ts        # 영화제·수상작 데이터 (1990~2026, 376개 영화제·고유 1,210편·수상 항목 1,754개)
│  ├─ data/hero-pool.ts        # 히어로 후보 영화 ID 748편 (포스터 가로 300px 이상)
│  └─ lib/
│     ├─ search.ts             # 제목·감독·수상·영화제 이름 검색
│     ├─ meta.ts               # "감독 · 연도" 파싱, 감독 이름 분리·슬러그
│     ├─ directors.ts          # 감독별 수상작 집계(영화 ID 병합·수상 내역 합치기)
│     ├─ use-watched.ts        # 본 영화 체크 상태 + Supabase 저장 훅
│     ├─ auth-client.ts        # Google 로그인 시작, 눌렀던 영화 기억
│     ├─ watched.ts            # 서버에서 내 체크 목록 읽기
│     └─ supabase/ (config.ts, client.ts, server.ts)
├─ supabase/schema.sql         # watched_movies + movie_ratings 테이블 + RLS 정책
├─ supabase/add-ratings.sql    # 기존 프로젝트에 개인 별점 테이블만 추가하는 SQL
├─ .env.local.example
└─ package.json
```

## 수상작 데이터 (1990~2026)

- **1990~1999** (93개 회차: 청룡·백상·대종·아카데미·골든글로브·BAFTA·칸·베니스·베를린 각각 10개 회차 중 대종상 1998년 제외, 부산국제영화제 4개 회차): 한국어·영어 위키백과의 수상자 목록을 출처로, 감독·개봉 연도는 위키데이터로 대조해 채운 실제 수상 기록입니다.
  - 청룡영화상은 1990~1999년 모두 12월(제11~20회) 개최, 대종상영화제는 1998년 IMF 외환위기로 개최되지 않아 제35회(1997) 다음이 제36회(1999.04)이며, 부산국제영화제는 1996년 창설(제1회)부터 1999년 제4회까지, 부일영화상은 휴지기(1974~2007)여서 1990년대 회차가 없습니다. 칸 1990년대 10개 회차 모두 개최됐습니다.
- **장편애니메이션상** 수상작을 아카데미(제74회 2002 ~ 제98회 2026 중 데이터에 있는 24개 회차), 골든글로브(2007 ~ 2026 중 19개 회차), 영국 BAFTA(2007 ~ 2026, 20개 회차)에 추가했습니다(총 63개 회차·신규 영화 30편). 이미 수상 목록에 있던 `케이팝 데몬 헌터스`(아카데미·골든글로브 2026)처럼 같은 회차에 이미 있는 작품은 중복 항목을 만들지 않고 `awards`에 `장편애니메이션상`만 덧붙였습니다. 2025년 회차 `oscar-25`·`globes-25`도 보충해 《플로우》의 장편애니메이션상 수상이 들어갔습니다.
- **2000~2024** (263개 회차: 기존 191개 + 새로 추가한 영국 BAFTA 25개 회차 · 대종상영화제 22개 회차 · 부산국제영화제 25개 회차): 한국어·영어 위키백과의 수상자 목록을 출처로, 감독·개봉 연도는 위키데이터로 대조해 채운 실제 수상 기록입니다.
  - 청룡영화상: 최우수작품상·감독상·남우주연상·여우주연상 (수상작이 1~2편뿐이던 회차는 조연상·각본상·신인감독상·신인연기상 보강)
  - 부일영화상: 최우수작품상·최우수감독상·남우주연상·여우주연상 (2008년 제17회 부활 이후 ~ 2024, 적은 회차는 조연상·각본상·신인상 보강)
  - 백상예술대상(영화부문): 영화 대상·작품상·감독상·남자최우수연기상·여자최우수연기상 (적은 회차는 각본상·신인감독상·신인연기상 보강)
  - 칸: 황금종려상·그랑프리·감독상 (2020년은 영화제 미개최로 없음, 적은 회차는 남우·여우주연상·각본상·심사위원상 보강)
  - 베니스: 황금사자상·심사위원대상·감독상 (2026년 제83회는 감독상·남우주연상·각본상·심사위원특별상 보강)
  - 베를린: 황금곰상·심사위원대상·감독상
  - 아카데미: 작품상·감독상·남우주연상·여우주연상 (적은 회차는 남우·여우조연상·각본상 보강)
  - 골든글로브: 드라마 작품상·뮤지컬·코미디 작품상·감독상 (적은 회차는 남우·여우조연상·각본상·드라마·뮤지컬/코미디 주연상 보강)
  - 영국 BAFTA(제53회 2000 ~ 제79회 2026): 작품상·감독상·남우주연상·여우주연상·남우조연상·여우조연상·각본상
  - 대종상영화제(2000~2023): 작품상·감독상·남우주연상·여우주연상·남우조연상·여우조연상·신인감독상·각본상 (2021년 제57회·2024~2026년 제60회는 개최되지 않아 없음)
  - 부산국제영화제(2000~2026): 대상·뉴 커런츠상·뉴 커런츠 특별언급·김지석상·심사위원특별상·감독상·남우주연상·FIPRESCI상·NETPAC상
- **2025년** 빠져 있던 7개 회차(`oscar-25`, `globes-25`, `baeksang-25`, `venice-25`, `cannes-25`, `berlin-25`, `buil-25`)를 위키백과 수상자 목록으로 보충했습니다(51개 수상 항목, 신규 영화 33편).
- 같은 영화가 여러 영화제에서 수상하면 **하나의 `movie.id`**를 공유해 한 번 체크하면 모든 영화제에서 함께 체크됩니다. 기존 영화 ID와 영화제 ID는 확장 과정에서도 그대로 보존했습니다.
- **포스터**: 1,210편 모두 `public/posters/`의 로컬 JPEG(세로 전단 비율, 가로 182~400px)를 씁니다. 200~249px로 작던 100편 중 99편은 더 선명한 세로 포스터(가로 300~320px)로 교체했습니다(`the_bird_who_stops_in_the_air_1999`만 유효한 고해상 후보가 없어 유지). 2025~2026 주요 작품은 위키백과·공식 배포 이미지에서 받아 가로 400px·품질 83으로, 2000~2026 포스터는 위키백과(영어·한국어·기타 언어판) 문서 대표 이미지와 TMDB, 1990~1999 포스터는 위키백과 대표 이미지와 한국영화데이터베이스(KMDb)·이미지 검색에서 받아 가로 320px·품질 76으로 리사이즈했고, 파일명은 `posters/{movie.id}.jpg`입니다. 상세 화면·검색 결과·내 기록의 포스터는 `object-fit: contain`으로 **전체 포스터가 잘리지 않고** 보입니다. 혹시라도 포스터가 비어 있거나 이미지를 못 불러오면(`onError`)에는 영화제 컬러·연도·제목·감독을 살린 **다크 시네마틱 타이포그래피 포스터**가 대신 그려지고, 홈 카드에서는 좌상단 제목·날짜 및 `총 N` 배지·트로피와 겹치지 않는 위치에 배치됩니다.

---

## 배포 순서 (이미 되어 있는 부분은 건너뛰세요)

준비물: **Supabase 무료 계정**, **Vercel 무료 계정**, Google 로그인용 무료 개발자 앱.
이미 Supabase·Vercel·Google 로그인이 연결돼 있다면 **6단계(코드 올리기)**만 하면 됩니다.

### 1단계. Supabase 프로젝트 만들기

1. <https://supabase.com> 로그인 → **New project**
2. 이름은 아무거나(예: `movie-awards`), **Database Password**는 잘 적어 두고,
   Region은 **Northeast Asia (Seoul)** 선택 → **Create new project** (1~2분 기다림)

### 2단계. SQL 실행해서 테이블 만들기

1. Supabase 왼쪽 메뉴 **SQL Editor** → **New query**
2. 이 프로젝트의 `supabase/schema.sql` 내용을 **전부 복사해서 붙여넣기** → **Run**
3. `Success. No rows returned` 가 나오면 OK.
   - 왼쪽 **Table Editor**에 `watched_movies`·`movie_ratings` 테이블이 생기고,
   - **Authentication → Policies**(또는 테이블의 RLS 표시)에 본인만 조회/추가/수정/삭제하는 정책이 잡혀 있으면 정상입니다.
   - 이미 예전에 `schema.sql`을 실행한 프로젝트라면 **`supabase/add-ratings.sql`** 내용만 SQL Editor에 붙여넣고 Run 하면 됩니다(기존 본 영화 체크는 그대로 유지).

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

### 4단계. Google 로그인 켜기

**공급자(Google) → Supabase → 우리 앱** 순서로 이어집니다.
공급자 설정 화면에 넣을 **Redirect URI(콜백 주소)** 는 항상 이 모양입니다:

```
https://<Supabase 프로젝트 ref>.supabase.co/auth/v1/callback
```

> `<프로젝트 ref>`는 Project URL의 `https://`와 `.supabase.co` 사이의 문자열입니다.
> Supabase **Authentication → Sign In / Providers → Google** 을 펼치면
> **Callback URL**이 있어서 복사 버튼으로 바로 복사할 수 있습니다.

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

1. GitHub 저장소(`movie-awards-web`)에 이 폴더의 내용을 덮어쓰기 업로드
   ```bash
   cd projects/movie-awards-web
   git add -A
   git commit -m "어워드 수상 v2 — 피그마 리뉴얼 + 2000~2024 수상작"
   git push
   ```
   (`.env.local`은 `.gitignore`에 있어서 올라가지 않습니다)
2. **GitHub 웹 화면에서 zip을 업로드하는 경우(터미널 없이):**
   이번 버전에서 없어진 아래 두 파일을 저장소에서 먼저(또는 업로드 후) **삭제**해 주세요.
   남아 있으면 지워진 `KakaoIcon`을 찾는 옛 코드 때문에 Vercel 빌드가 실패합니다.
   - `src/components/LoginModal.tsx`
   - `src/components/LoginPanel.tsx`
   (GitHub 저장소에서 해당 파일 → 오른쪽 위 `...` → **Delete file** → Commit)
3. push하면 Vercel이 자동으로 다시 배포합니다. (처음 연결할 때: <https://vercel.com> → **Add New… → Project** → 저장소 **Import** → **Environment Variables** 에 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` 추가 → **Deploy**)
4. 환경변수를 추가/변경했다면 **Deployments → Redeploy** 로 다시 배포해야 반영됩니다.

> 무료 요금제: Supabase Free + Vercel Hobby 로 시작 비용 0원. (커스텀 도메인은 별도 연 2~3만 원)

---

## 배포 후 꼭 해 볼 테스트 (A 역할)

1. **시크릿 창**(또는 다른 브라우저/폰)에서 Vercel 링크 열기 → 로그인 없이 영화제 카드(포스터 배경 + `총 N`)가 보임
2. `전체` 보기에서 최신 5년(2026~2022)만 먼저 보이고 **`더 보기 (+5년)`** 버튼으로 1990년까지 펼쳐지는지, 연도 드롭다운에서 `1997`을 골라 1990년대 영화제(예: `97 칸 영화제`)도 보이는지 확인 (1997 회차에 들어갔다가 뒤로가기 → 펼쳐 둔 연도·스크롤 위치가 그대로 복원되는지도 확인)
3. 아무 영화제나 클릭 → 수상작 포스터 카드(제목·수상명 알약)와 `총 N편` 확인
4. 아무 영화의 **`○ 본 영화`** 클릭 → **`/login` 페이지**로 이동
5. **`Google 로그인`** → 인증 완료 → **`/` 메인** 페이지로 이동
   - 상단 초록 배너: "방금 누른 '○○'를 내 기록에 저장했어요!"
   - 헤더 우측 프로필에 Google 사진·이름과 전체 정복률(예: `37 / 520`, `7%`)이 보이고, 누르면 `/me` 내 기록으로 이동
   - `/me` 전체 진행률·내가 본 영화 목록에 방금 작품이 들어가 있음
6. 홈 카드가 **포스터 배경 + 초록 도넛 게이지**로 표시되고, 영화제 화면 헤더에도 같은 프로필·정복률 위젯이 보임
7. 새로고침해도 유지, 다른 기기에서 같은 계정으로 로그인해도 유지
8. 영화제 화면에서 `✔ 본 영화`를 다시 누르면 체크가 해제되고 `/me`에서도 사라짐
8-1. 포스터 좌하단 **`★ 0`** 배지 → 팝오버에서 `★ 5` 선택 → 배지가 `★ 5`로 바뀌고 새로고침·뒤로가기 후에도 유지(`/me`·검색 결과에서도 동일)
9. 우측 상단 **`로그아웃`** → 다시 비로그인 상태(포스터 배경 카드)로 돌아감

## 문제가 생기면

| 증상 | 원인 · 해결 |
| --- | --- |
| 로그인 버튼을 누르면 "아직 Supabase가 연결되지 않았어요" | `.env.local`(로컬) 또는 Vercel 환경변수에 두 값이 없음. 넣고 다시 실행 / **Redeploy** |
| Google `redirect_uri_mismatch` | Google Console의 승인된 리디렉션 URI가 `https://<ref>.supabase.co/auth/v1/callback` 과 **한 글자도 다르지 않게** 일치해야 함 |
| 로그인 후 `localhost`나 엉뚱한 주소로 감 | Supabase **URL Configuration**의 Site URL·Redirect URLs에 Vercel 주소(`.../auth/callback`) 추가 |
| `Unsupported provider` / 로그인 창이 안 열림 | Supabase Providers에서 Google **Enable** 및 키 저장 확인 |
| 로그인은 되는데 체크 저장 실패 배너 | `supabase/schema.sql`을 SQL Editor에서 실행했는지 확인. RLS 정책 4개 확인 |
| Vercel에서 영화제 상세가 404 | 프로젝트 루트가 `movie-awards-web`인지 확인 (Root Directory 설정) |

## 영화제·수상작 추가하는 법

- 데이터: `src/data/festivals.ts` 의 `FESTIVALS` 배열에 객체를 추가
  ```ts
  {
    id: "bluedragon-27",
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
- 포스터: `public/posters/` 에 `some_movie.jpg` 저장. `poster: ""` 로 두면 타이포그래피 포스터로 자동 표시됩니다.
- 트로피: `public/trophies/` 의 검은 배경 PNG를 쓰고, 새 트로피는 `TROPHY_IMAGES`에 한 줄 추가 (카드에서 `mix-blend-mode: screen`으로 합성되어 검은 배경이 사라짐)
- `movie.id`는 **영화마다 고유하게** 정하고, 여러 영화제에 같은 영화가 오르면 **같은 id**를 쓰면 한 번 체크할 때 모든 영화제에서 함께 체크됩니다. **이미 배포된 영화·영화제의 id는 바꾸지 마세요** (저장된 체크 기록이 끊깁니다).
- 수정 후 `git push`(또는 `vercel --prod`)하면 자동 반영. Supabase는 그대로 씁니다.

## 개발 명령어

```bash
npm run dev        # 로컬 개발 서버 (http://localhost:3000)
npm run build      # 프로덕션 빌드 + 타입 검사
npm run start      # 빌드 결과 실행
npm run typecheck  # TypeScript 검사만
```

- 환경변수가 비어 있어도 `npm run build` 와 모든 화면(목록·상세·`/login`)은 정상 렌더링됩니다.
  설정 안내는 **로그인을 시도할 때만** 표시됩니다.
