# 공식 YouTube 예고편 매칭 파이프라인

`src/data/trailers.ts` — 영화 ID → YouTube videoId 표를 다시 만들거나 다른 연도로 확장할 때 쓰는 스크립트입니다.
영상 파일은 저장하지 않고 `youtube-nocookie.com` 임베드로만 재생합니다(서버 트래픽·용량 0).

## 실행

```bash
# 1) 영화 목록 추출 → .trailers-work/movies.json
node scripts/trailers/extract-movies.mjs

# 2) YouTube 검색 → 검증 → oEmbed 확인 → .trailers-work/results.jsonl
FROM_YEAR=2020 TO_YEAR=2026 CONCURRENCY=4 node scripts/trailers/match-trailers.mjs
# 실패분만 재시도                      STATUS=no_match,no_embed node scripts/trailers/match-trailers.mjs
# 특정 영화만                         IDS="parasite_2019,possible_love" node scripts/trailers/match-trailers.mjs
# 오래된 연도 확장 예                  FROM_YEAR=1990 TO_YEAR=1999 node scripts/trailers/match-trailers.mjs

# 3) results.jsonl → src/data/trailers.ts (+ .trailers-work/trailers-audit.csv 검수표)
node scripts/trailers/write-trailers-ts.mjs
```

- Node 22.18+ / 26 에서 `src/data/festivals.ts` 를 바로 import 하므로 TypeScript 의존성 설치가 필요 없습니다.
- 검색은 YouTube 웹 내부 검색(innertube)을 사용하며, 결과는 `.trailers-work/`(git 추적 안 함)에만 쌓이고 소스에는 `trailers.ts` 만 반영됩니다.
- 2026-12-21 기준 2000~2026년 수상작에서 513편을 매칭했습니다.

## 매칭 검증 규칙 (`match-trailers.mjs`)

1. **제목 일치**: 영화 제목(괄호 부제·앞의 "더/디/The" 제외 변형 포함)이 영상 제목의 제목 위치(대괄호·따옴표 안, 맨 앞, 예고편 키워드 직전)에 있어야 함. 1~2자 짧은 제목은 괄호/따옴표 안에서만 인정.
   철자 변형(에밀리아 페레스↔페레즈, 올 앤↔올 앳, 햄닛↔햄넷)은 한글 자모 유사도(≥0.88)로만 허용.
2. **예고편 키워드**: 제목에 `예고편|티저|trailer|teaser` 포함.
3. **공식성**: 공식 배급사·스튜디오·제작사·영화제·OTT 채널 화이트리스트 또는 제목에 `공식|official` 표기. 개인/리뷰/리액션/패러디/번역 자막 채널은 제외, `공식 예고편 아님` 같은 문구·게임 트레일러·시사회/인터뷰 영상도 제외.
4. **연도**: 제목에 4자리 연도가 있으면 개봉 연도 ±1년, 없으면 게시 시점(상대 시간) 기준 ±2~3년. 2012년 이전 구작은 예고편이 훗날 재업로드된 경우에 한해 제목·설명에 충돌 연도가 없고 게시 연도가 개봉 +6년 이내면 허용.
5. **임베드 가능 확인**: `https://www.youtube.com/oembed?url=...&format=json` 이 `200` 을 돌려주는 영상만 최종 채택.
6. **수동 검수**: 결과 표(`trailers-audit.csv`)를 육안 확인하고 잘못 걸린 영화는 `excluded-ids.json` 에 ID를 넣어 제외합니다(`result.jsonl` 의 해당 영화는 다시 검색되지 않음).

## 참고

- YouTube 검색 HTML을 직접 받는 방식은 몇 번 만에 `google.com/sorry` 로 리다이렉트되므로, 스크립트는 innertube 검색 API를 사용합니다.
- 새 영화제/영화를 데이터에 추가한 뒤에는 2→3단계만 다시 돌리면 새 영화의 예고편이 자동으로 붙습니다(이미 처리된 영화는 건너뜀).
