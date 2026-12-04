# 포트폴리오 웹사이트

현재 운영 중인 사이트의 로컬 보관본. 2026-11-14 정리.
원본 작품은 `../포트폴리오/`, 실제 페이지와 웹용 미디어는 `dist/`에 있다.
이번 작업에서 원격 배포 상태와 로컬 커밋의 일치를 조회하지 않았으며 커밋·푸시·배포하지 않았다.

## 현재 구성

- `/`, `/dani`: DaNi 페이지. `/HSY`: 황서영 페이지.
- Motion 카드 순서(2026-11-18 변경): 2026 REEL, Until I Know, VOID, MORGENSHTERN, Cut-in Collection, Western. 두 페이지 모두 3번째는 VOID.
  릴은 페이지마다 다른 판: 기본 페이지 `reel`(DaNi판, 원본 `../포트폴리오/REEL_1.mp4`), HSY `reel-hsy`(본명판, `../포트폴리오/REEL.mp4`).
  릴 웹용: 1280x720 H.264 CRF 23 + AAC 128k(각 약 12MB), 썸네일은 4.8초 타이틀 카드, 하이라이트는 24.75~32.75초(Beetlejuice) 640x360 무음.
  릴 카드 썸네일은 사이트 전용 그림 `reel-thumb.jpg`(DaNi, 청록 배경) / `reel-hsy-thumb.jpg`(황서영, 잉크색 배경). 카드 비율 1.45로 그려 잘리지 않는다.
  만드는 코드는 `../포트폴리오-릴/사이트-썸네일/make_reel_thumbs.py`. 작품 항목의 `thumb` 값이 있으면 카드만 그 그림을 쓰고, 영상 포스터는 `슬러그.jpg`(16:9 타이틀 카드)를 쓴다.
  VOID 썸네일은 타이틀 카드(원본 25.5초)로 교체(2026-11-18).
  Backwards와 World Edge Sonata는 목록에서 뺐다(사용자: 일단 제외). `backwards-study*`, `world-edge-sonata*` 파일은 assets에 남겨 두었고 페이지에서 참조하지 않는다.
  2026-11-18 사용자 요청으로 커밋 2a63fec을 main에 푸시해 배포했다(2026-11-14 정리분 포함). 배포 후 실제 주소에서 새 app.js와 릴 파일 응답을 확인했다. `node tools/check-new-works.cjs` 통과(새 순서 기준으로 갱신). 브라우저 화면 확인은 하지 않았다.
  2026-11-19 VOID를 실루엣판으로 교체(캐릭터가 실루엣 + 그라디언트로만 보이는 판. 이름·대사는 원본). 원본 `../보이드/실루엣판/보이드-실루엣판.mp4`.
  `void.mp4`는 릴과 같은 규격(1280x720 H.264 CRF 23 + AAC 128k), `void-preview.mp4`는 26~34초(첫 번째 캐릭터 대사→등장) 640x360 무음 CRF 27. `void.jpg`(타이틀 카드)는 그대로.
  릴 두 판도 보이드 구간이 실루엣판인 v32로 교체: `reel.mp4` ← `../포트폴리오-릴/포트폴리오-릴-익명v32.mp4`(DaNi판), `reel-hsy.mp4` ← `../포트폴리오-릴/포트폴리오-릴-v32.mp4`(본명판).
  릴 썸네일·포스터·하이라이트(Beetlejuice 구간)는 내용이 같아 그대로 두었다. `../포트폴리오/보이드.mp4`와 `REEL_1.mp4`는 이전 판 그대로다(릴 AEP가 보이드.mp4를 푸티지로 쓴다).
  사용자 요청으로 main에 푸시해 배포했다. `node tools/check-new-works.cjs`, `node tools/test-range.mjs` 통과. 파일 이름이 같아 브라우저 캐시에는 이전 영상이 남아 있을 수 있다.
- Motion 카드 6개와 컷인 컬렉션 5개. 컬렉션의 상세 영상과 썸네일은 각 작품별로 유지한다.
  2026-11-23 컷인 컬렉션에서 찰나와 DGU를 뺐다(사용자: 진짜 컷인이 아님). 순서: 도쿄멸망 1999, 교차검증수사대, PARANOIA, Lemon, Mint.
  새 항목은 둘 다 대성공: `crosscheck`(원본 `../교차검증수사대/04_출력/대성공-목업.mp4`, 1280x720 30fps), `mint`(원본 `../민트 컷인/04_출력/WebP-6종-6초/민트-페어-대성공.webp`, 투명이라 흰 바탕에 올림, 724x542 18fps).
  만드는 코드: `python tools/make-cutin-media.py`. 프로그램 표기는 교차검증수사대 `HTML Canvas · JavaScript`, Mint `Blender · JavaScript`, 나머지는 After Effects.
  `chalna.*`, `dgu.*` 파일은 assets에 남겨 두었고 페이지에서 참조하지 않는다. 로컬 미리 보기에서 두 항목의 썸네일·영상 재생을 확인했고 `node tools/check-new-works.cjs`, `node tools/test-range.mjs` 통과. 사용자 요청으로 main에 푸시해 배포했다.
- 2026-12-05 변경(사용자 요청). 위 순서·항목 기록보다 이 항목이 현재 상태다.
  Motion 카드: 2026 REEL, Until I Know, VOID, MORGENSHTERN, Cut-in Collection, 데스트루도의 사자. Western을 빼고 `destrudo`를 넣었다.
  `destrudo` 원본은 `../포트폴리오/デストルドーの使者.mp4`(실루엣판), 미리보기는 `../포트폴리오/데사자-포트폴리오판-프리뷰-라이터.mp4`를 그대로 복사, 썸네일은 제목 화면(44.5초).
  컷인 컬렉션 6개, 순서: 비 오는 도시(`rain-city`), 저택(`mansion`), 인간실각살인벽(`ningen`), 교차검증수사대(`crosscheck-success`), 도쿄멸망 1999, Lemon(`lemon-success`). PARANOIA와 Mint를 뺐고 교차검증수사대·Lemon은 성공 판으로 바꿨다.
  비 오는 도시는 네 편을 2x2로 엮은 영상이다. 카드 비율(1.45)과 달라 카드 썸네일 `rain-city-thumb.jpg`와 카드 미리보기 `rain-city-preview.mp4`는 위아래를 검게 채웠고, 뷰어 목록의 작은 썸네일도 이 항목만 잘리지 않게 했다(`style.css`).
  Lemon 성공은 투명 GIF라 대성공 영상 첫 프레임에서 만든 종이 바탕 위에 올렸다. 저택은 원본이 480x270 GIF라 960x540으로 키웠다.
  만드는 코드: `python tools/make-media-20261205.py`(원본 대응은 파일 머리말). 컬렉션 카드의 프로그램 표기는 `After Effects · Python · JavaScript`.
  `western*`, `paranoia.*`, `mint.*`, `critical.*`, `crosscheck.*` 파일은 assets에 남겨 두었고 페이지에서 참조하지 않는다.
  로컬 미리 보기에서 두 페이지의 카드, 컬렉션 6개 전환, 데스트루도 재생 정보를 확인했고 `node tools/check-new-works.cjs`, `node tools/test-range.mjs` 통과.
  같은 날 일러스트 2번을 같은 캐릭터의 새 그림 `../포트폴리오/1 (10).png`로 교체했다(`tools/illustration/README.md` 마지막 항목). 사용자 요청으로 위 변경과 함께 main에 푸시해 배포했다.
- Illustration 6개: 스티커 5개, 흰 우표 1개.
  2026-11-18 네 번째 그림을 원본 `../포트폴리오/1 (8).png`로 교체. 기존 스티커 제작 코드(`a060876:refine_assets.py`)의 외곽 연결 흰 배경 제거·28px 여백·31px 최대 필터·미세 불규칙 크림색 테두리·내부 구멍 채움을 동일하게 적용했다. 웹용: `sticker-04.webp`, 재생성: `python tools/make-illustration-04.py`(Pillow 필요). 확대 보기 설명: `캐릭터 출처: Darkest Dungeon`. 원본과 기존 우표 파일은 보존했다.
  2026-11-18 다섯 번째 그림을 원본 `../포트폴리오/1 (9).png`로 교체(확대 보기 설명: `커미션 작업 · 캐릭터: 신청자 OC`)하고, 스티커 1~5번을 한 가지 종이색 방식으로 다시 만들었다. 상세와 재생성 방법은 `tools/illustration/README.md`의 마지막 항목. 4번 재생성은 `python tools/illustration/rebuild.py 4 --publish-assets`를 쓴다(`make-illustration-04.py`는 이전 방식). 사용자 요청으로 커밋 601422a를 main에 푸시해 배포했고, 실제 주소의 스티커 1~5번과 app.js가 로컬과 같은 것을 확인했다. 브라우저 화면 확인은 하지 않았다.
- 기본 테마만 남겼다. `?theme=legacy`로 열던 이전 테마 분기는 제거했다.
- `style.css`는 현재 테마도 사용하는 공통 스타일이므로 삭제하지 않는다.

## 수정과 배포 파일

- 일러스트 제작 코드와 원본 대응·재생성 방법: `tools/illustration/README.md`. 2026-11-18 Git 이력에서 과거 제작 원문을 복구하고 현재 6장용 실행 코드를 보존했다. 이 제작 입력은 정리 시 삭제하지 않는다.

- `dist/app.js`: 작품 목록, 동적 영상·썸네일 경로, 뷰어·컬렉션·탭.
- `dist/index.html`, `dani.html`, `HSY.html`: 페이지별 이름·소개·연락처·프로젝트 링크.
- `dist/style.css`, `bauhaus.css`, `bauhaus.js`, `peel.js`, `name-play.js`: 현재 화면과 상호작용.
- `dist/assets`, `fonts`, `vendor`: 현재 미디어, 폰트, 라이브러리와 라이선스.
- `dist/_worker.js`, `_routes.json`: Cloudflare 영상 Range 응답. 영상 탐색 기능에 필요하다.
- `preview.mjs`: `node preview.mjs`로 로컬 정적 서버 실행. localhost:4173. 확장자 없는 페이지 경로는 Cloudflare와 처리 방식이 다를 수 있다.
- Git 이력과 기존 로컬 라이선스 수정은 보존했다. 사용자 원격 저장소는 Spiderenity/Portfolio.

기존 배포 설정 기록: Cloudflare Pages, main 브랜치, Framework None, Build command `exit 0`, Output `dist`, Root 저장소 루트.
현재 원격 설정을 이번에 다시 확인한 것은 아니다. 배포 요청 없이 푸시하지 않는다.

## 정리 결과와 유지보수 자료

사용하지 않는 character-acting 영상·썸네일·하이라이트, 컷인 상세에서 사용하지 않는 하이라이트 4개,
이전 일러스트 중간본 6개와 옛 우표 2개, qa/v01의 초기 사이트와 검토용 이미지들을 삭제했다.
현재 카드가 사용하는 하이라이트 7개와 모든 현행 작품의 전체 영상·썸네일은 보존했다.

현재 유지보수 도구는 `tools/`에 모았다. 사이트 루트에서 다음을 실행한다.

- `node tools/check-new-works.cjs`: 페이지별 작품 목록·동적 미디어·컷인 전환·정리 동작·용량 제한.
- `node tools/test-email-wall.cjs`: 현재 Matter.js 이메일 글자와 충돌 경계·드래그 스트레스 검사.
- `node tools/test-sticker-gesture.cjs`: 모바일 스크롤과 길게 눌러 벗기기 동작 분리.
- `node tools/test-range.mjs`: Worker 영상 범위 응답.

Node.js 기본 모듈과 현재 dist/vendor만 사용한다. 브라우저 자동 조작이나 이미지 출력을 하지 않는다.
`preview.mjs`는 로컬 확인용으로 보존했다.

초기 미디어 일괄 변환·구 테마 스티커 제작 스크립트, 오래된 Canvas 시연·중복 테스트,
qa의 나머지 구 검토 영상·외부 참고 페이지·로컬 FFmpeg 패키지, 미사용 Sites 등록을 삭제했다.
현재 미디어를 갱신할 때는 원본과 원하는 썸네일·하이라이트 구간을 먼저 확정하고 해당 파일만 제작한다.
삭제한 초기 일괄 변환기를 재실행하거나 과거 선정값을 현재 정답으로 가정하지 않는다.

`tools/media.json`과 `media-selection.json`은 원본 대응·당시 선정값 참고 자료다.
`tools/cleanup-20261114.json`, `cleanup-tools-20261114.json`은 이번 정리의 해시·삭제 목록이다.
이번 추가 정리에서 테스트 4개가 모두 통과했고 dist의 모든 파일 해시가 작업 전과 일치했다.

이번 검증: JavaScript 문법, 현재 동적 영상·썸네일 경로 29개, HTML/CSS 파일 참조와 Range 처리 검사 통과.
현재 유지한 미디어는 변경 전 해시와 같다. 화면 자동화·렌더·영상 재인코딩·배포는 수행하지 않았다.

2026-12-05 추가: 뷰어를 닫은 뒤 스티커 오른쪽 위가 말린 채 남던 동작을 없앴다. `peel.js`의 초점 말림을 키보드 초점(`:focus-visible`)일 때만 하게 했다. 로컬 미리 보기에서 마우스·키보드 두 경우를 확인했고 사용자 요청으로 main에 푸시해 배포했다.

2026-12-05 추가: 영상 뷰어를 닫은 뒤 그 카드의 미리보기가 계속 재생되던 동작을 없앴다. `app.js`에서 카드 초점으로 미리보기를 시작하는 것을 키보드 초점(`:focus-visible`)일 때만 하게 했다. 로컬 미리 보기에서 마우스·키보드 두 경우를 확인했고 사용자 요청으로 main에 푸시해 배포했다.

2026-12-05 추가: 컷인 컬렉션 뷰어의 작품 목록을 가운데 정렬하고(`style.css`), 목록이 창보다 넓을 때는 스크롤 막대를 숨기고 쪽 점(`.collection-dots`, `app.js`의 `updateCollectionDots`)을 보여 주게 했다. 점을 누르면 그 쪽으로 넘어간다. 로컬 미리 보기 1440 너비와 모바일 375 너비에서 확인했다.
  사용자 요청으로 main에 푸시해 배포했다.
