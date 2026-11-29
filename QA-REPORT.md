# 하루점 v1.0 QA · 2026-11-29 (한국 시간)

## iPhone Safari 별 아이콘 표시 수정

- 사용자 제보. 실제 iPhone Safari의 공개 서비스에서 상단 브랜드, 메인 원형 장식, 결과 총운 카드 우측 상단, 카드 하단 HARUJEOM 옆의 별이 녹색 이모지로 표시됐습니다.
- 수정. 네 위치의 U+2733 문자를 브라우저 글꼴에 의존하지 않는 인라인 SVG로 교체했습니다. 기존 색상·크기·선 굵기와 원형 장식의 12° 회전을 기준으로 맞췄습니다. 통합 HTML에 SVG 경로가 포함되며 별도 이미지 요청은 없습니다.
- 로컬 확인. 빌드 및 통합 HTML 의존성 검사 통과. 기존 42개와 SVG 회귀 검사 1개를 포함한 자동 테스트 43개 통과, 실패 0개. Playwright Chromium 158.0.8127.88 회귀 재실행 74개 통과. 7개 너비의 입력·결과 14조건에서 기존 화면과 측정 위치·크기가 일치했고, 가로 넘침 및 검사 대상 글자 잘림은 0건이었습니다.
- 실제 iPhone Safari 수정본 재검증은 **NOT TESTED**입니다. 공개본의 입력 화면에서 상단 브랜드와 원형 장식을, 예시 결과에서 총운 카드와 HARUJEOM 옆 별을 확인해야 합니다.

## GitHub Pages 공개본 검증

배포에 사용한 커밋은 `5a01cf94b23211ba0a4ef9f04d74c75106fa85c4`입니다. GitHub Actions의 build와 deploy가 모두 성공했습니다. 별도 로그인이나 설치 없이 브라우저에서 공개 주소가 HTTP 200으로 열렸습니다. 루트와 `/harujeom/harujeom.html`의 응답은 `dist/harujeom.html`과 바이트 단위로 일치했습니다. [공개 사이트](https://surviveyeomi.github.io/harujeom/) · [GitHub 저장소](https://github.com/Surviveyeomi/harujeom) · [빌드·배포 실행](https://github.com/Surviveyeomi/harujeom/actions/runs/46202594748)

- Chromium 검사 72개 통과, 실패 0개. 성별 제거, 생년월일·시간·양음력·윤달, 예시, 총운·최근 흐름·4분야·주의 포인트 및 저장·복원·수정·삭제를 확인했습니다. 가상 시계의 기준일은 2026-11-08 KST입니다.
- 320·360·390·430·768·1280·1440px의 입력·결과 14조건에서 가로 넘침·글자 잘림 0건. 공개 HTML URL 외 실행 리소스 요청 0건, 콘솔 오류·경고 0건.
- Pages 설정 조회에서 처음 HTTP 404가 반환됐습니다. 관리자 권한과 공개 저장소 상태를 확인하고 GitHub Actions 방식의 Pages 사이트를 생성한 뒤 main을 푸시했습니다. Actions의 Node.js 20 대상 액션 사용 중단 경고는 있었으나 빌드와 배포가 완료됐습니다.
- `file://` 직접 실행, 오프라인 첫 실행, 실제 모바일 기기, Firefox·WebKit은 NOT TESTED입니다. 모바일은 Chromium 뷰포트 및 터치 에뮬레이션입니다.

[공개본 Playwright 결과](docs/validation/deployment/playwright-results.json) · [공개 배포 화면](screenshots/README.md#공개-배포-화면)


## 승인된 v1.0 최종 QA

| 항목 | 결과 |
|---|---|
| 빌드·자동 테스트·통합 파일 검사 | PASS. 42개 통과, 실패·건너뜀 0개. HTML SHA-256 `54c6534cbd6b991019cfa9ec6d663cb47912347d10b66a3a48dbb65d51c61106` |
| Playwright MCP Chromium 158.0.8127.88 | PASS. 74개 검사 통과. 320·360·390·430·768·1280·1440px 입력·결과 14조건에서 가로 넘침·텍스트 잘림 0건, 콘솔 오류·경고 0건 |
| 성별 제거·이전 데이터 | PASS. 입력과 신규 저장에서 제거. 기존 저장값을 복원하면서 해당 필드만 제거. 쓰기 제한에서도 결과 복원과 안내 확인 |
| 운세·UI·가독성 | PASS. 이전과 현재 저장 형식에서 같은 운세 결과. 디자인 복원 요소와 카드 배열, 제목 20px, 그래프 실효 글자 크기 확인 |
| 단일 HTML | PASS. HTTP 로드 시 HTML URL 외 요청 없음. 로드 후 연결을 차단한 상태에서 예시 계산 성공 |
| 직접 실행·오프라인 첫 실행 | NOT TESTED. Playwright와 내장 브라우저의 file: 정책 차단이 이전 검증에서 확인됨. HTTP 로드 후 오프라인 계산과 구분. [수동 확인 방법](manual-test-checklist.md) |
| 다른 브라우저·기기 | NOT TESTED. Firefox·WebKit, 실제 iPhone·Android·다른 PC, 실제 자정 대기 및 사용자 평가 |

[빌드](docs/validation/release/build.txt) · [자동 테스트](test-results.txt) · [통합 HTML 검사](docs/validation/release/artifact-check.txt) · [Playwright 상세](docs/validation/release/playwright-results.json) · [보고서용 최종 화면](screenshots/README.md#승인된-v10-최종-화면)

## 성별 항목 제거 검증

| 항목 | 실제 결과 |
|---|---|
| 입력·신규 저장 | 성별 선택과 안내가 입력 화면에 없고 저장 키에도 성별이 포함되지 않습니다. 신규 저장·새로고침·수정·삭제를 확인했습니다. |
| 이전 저장값 | Chromium에서 성별이 포함된 가상 저장값을 복원했습니다. 성별 필드만 제거되고 다른 프로필 값과 별도 저장소 키는 유지됐습니다. |
| 쓰기 제한 | 이전 저장값의 정리 쓰기를 차단해도 결과를 복원하고 남아 있는 필드를 안내했습니다. 단위 테스트에서 다음 접근 시 정리 재시도와 최신 저장값 보호도 확인했습니다. |
| 운세 일관성 | 같은 가상 생년월일·시간과 기준일에 총운 69점, 흐름 70 → 70 → 69 → ?, 분야별 문장과 주의 포인트가 일치했습니다. 기존 점수 회귀 표본도 통과했습니다. |
| 화면·자동 검증 | Playwright Chromium **74개 통과**, 콘솔 오류·경고 0건. 320~1440px 7개 너비의 입력·결과 14조건에서 가로 넘침과 텍스트 잘림 0건. 자동 테스트 **42개 통과·0개 실패**, 빌드 및 통합 HTML 검사 통과. |

[Playwright 결과](docs/validation/profile-minimized/playwright-results.json) · [자동 테스트 원문](test-results.txt) · [빌드](docs/validation/profile-minimized/build.txt) · [통합 HTML 검사](docs/validation/profile-minimized/artifact-check.txt) · [최신 캡처](screenshots/README.md#성별-항목-제거-후-화면)

## 타이포그래피 보완 당시 검증

Playwright Chromium에서 CSS의 적용 글자 크기·굵기·행간·자간을 확인했습니다. 보완 전 총운 제목은 13px, 흐름·분야 제목은 17px, 주의 포인트 제목은 15px였습니다. 보완 후 네 제목이 20px·650으로 통일되고, 분야 제목은 17px, 본문은 16px·400입니다. 결과 제목 25~32px와 총운 숫자 100~112px는 기존 크기를 유지했습니다.

320·360·390·430·768·1280·1440px의 입력·결과 14조건에서 가로 넘침과 텍스트 잘림 0건을 확인했습니다. 320px에서는 SVG 확대율까지 적용한 날짜 글자가 11.9px로 측정되어 최종 12.5px로 보완했습니다. 390px에서 분야별 두 열과 예시 버튼 터치를 확인했습니다. Playwright 검사 69개 통과, 콘솔 오류·경고 0건. 자동 테스트 40개 통과·실패 0개이며, 통합 HTML 검사도 통과했습니다.

[글자 크기와 뷰포트 실측](docs/validation/ui-typography/playwright-results.json) · [자동 테스트 원문](test-results.txt) · [빌드](docs/validation/ui-typography/build.txt) · [통합 HTML 검사](docs/validation/ui-typography/artifact-check.txt) · [최신 캡처](screenshots/README.md#타이포그래피-보완-당시-화면)

## UI 복원 당시 검증

기준 커밋 `e3acb768`의 통합 HTML과 복원본을 Playwright MCP Chromium에서 열어 시각 비교했습니다. 데스크톱 1280×900과 모바일 390×844에서 각각 입력·결과를 캡처했습니다. 비교용 가상 입력은 양력 2000-05-15 09:30, 기준일은 한국 시간 2026-11-08입니다. 두 구현 모두 총운 69점 및 최근 흐름 70 → 70 → 69 → ?를 표시했습니다.

| 항목 | 결과 |
|---|---|
| 디자인 비교 | 기존 메인 문구, 원형 그래픽, 배지, 카드·아이콘, 헤더·푸터를 확인했습니다. 분야별 운세는 1280px 네 열, 390px 두 열입니다. |
| 빌드·자동 테스트 | `npm run build` 성공, `npm test` 40개 PASS·0개 FAIL·0개 SKIP, `node scripts/check-artifact.mjs` PASS |
| 브라우저 | 55개 검사 PASS. 320·360·390·430·768·1280·1440px의 입력·결과 14조건에서 가로 넘침 및 경계 밖 검사 요소 0건. 콘솔 오류·경고 0건 |
| 기능·접근성 | 양력·음력·윤달과 오류 칸 포커스, 저장·복원·삭제, 저장소 차단, 자정(가상 시계), 점수 설명 3단계, 키보드 조작 및 390px 예시 터치 확인 |
| 단일 HTML | 정적 검사와 브라우저 HTTP 실행에서 외부 실행 리소스 없음. 브라우저가 오프라인으로 전환된 후에도 예시 계산 성공 |

미검증 범위는 다른 브라우저 엔진·실제 모바일 기기, 실제 자정 대기, 오프라인 상태에서 파일을 처음 여는 검증입니다.

[최신 브라우저 결과](docs/validation/ui-restoration/playwright-results.json) · [자동 테스트 원문](test-results.txt) · [빌드 출력](docs/validation/ui-restoration/build.txt) · [통합 HTML 검사](docs/validation/ui-restoration/artifact-check.txt) · [최신 화면 캡처](screenshots/README.md#ui-복원-당시-화면)

## 첫 v1.0 구현 당시 검증 기록

### 당시 검증

| 검증 | 실제 결과 | 상태 |
|---|---|---|
| 기준 브랜치 | `e3acb76`에서 Node.js 22, 수정 전 테스트 37/37 | PASS |
| 빌드 및 전체 테스트 | 번들·통합 HTML 생성, 40/40 통과, 실패·건너뜀 각 0 | PASS |
| 점수·문장 규칙 | v0.1 점수 표본 10개 일치, 문장 110개, 366일 연속 문장 중복 검사, 최저점 동점 순서 통과 | PASS |
| 입력 검증 | 필수값, 없는 양력·음력 날짜, 미래 날짜, 일반 음력·윤달, 시간 미상, 성별 수정 확인 | PASS |
| 개인 정보 | 기본 미저장, 저장 후 복원, 수정, 예시 분리, 저장 해제, 삭제 취소/확정, 차단 상태의 계산·삭제 실패 안내 확인 | PASS |
| Chromium 실제 실행 | Playwright MCP 0.0.86, Chromium 158.0.8127.88, 브라우저 검사 50개 통과, 최종 콘솔 오류·경고 및 처리되지 않은 예외 0 | PASS |
| 뷰포트 | 320·360·390·430·768·1280·1440px × 입력·결과 14조건, 가로 넘침 및 경계를 넘은 검사 요소 0 | PASS |
| 키보드·터치·대비 | Tab 포커스, Enter 수정, 오류 칸 포커스, Escape 삭제 취소. 390px 탭 에뮬레이션 성공 및 예시 버튼 높이 44px 이상. 텍스트 대비 5.35:1 이상, 입력 경계 3.17:1 | PASS |
| 한국 자정 | 가상 시계로 11-08 23:59:59 → 11-09 00:00:01, 30초 폴링 실행 후 날짜와 그래프의 오늘 항목 변경 | PASS |
| 통합 HTML HTTP 실행·네트워크 | 여러 입력·리로드에서 HTML 문서 URL만 요청. 로드 후 브라우저 오프라인 상태에서 예시 재계산 성공. 내장 아이콘·MIT·리소스 정적 검사 통과 | PASS |
| 통합 HTML 직접 실행 | Playwright MCP가 `file:` 탐색을 정책으로 차단. 직접 열기, 다른 폴더에서 오프라인 시작, 해당 URL의 저장·복원 미실행 | NOT TESTED |
| 다른 엔진·실기기 | 현재 연결된 Playwright 브라우저는 Chromium. Firefox·WebKit, iPhone·Android, 다른 PC 미확인 | NOT TESTED |
| 실시간 자정·접근성 전수 | 실제 자정 대기·숨긴 실제 탭 복귀, 전체 스크린리더 및 확대 확인 미실행 | NOT TESTED |
| Pages 스테이징 | 로컬에서 배포 폴더 생성 후 index.html·harujeom.html이 통합 파일과 바이트 일치. main 배포 조건 확인 | PASS |
| 사용자 피드백 | 평가 질문 준비, 3~5명 실제 수집 전 | NOT TESTED |

HTML의 HTTP 후 오프라인 계산 기록을 오프라인 파일 첫 실행으로 분류하지 않습니다. 모바일의 너비와 터치는 에뮬레이션으로 확인했습니다. UI 비교용 시계는 중간보고서와 일치하는 2026-11-08, 입력은 가상 양력 2000-05-15 09:30, 성별 미선택입니다. 오늘 69점, 70 → 70 → 69 → ?를 확인했습니다.

[빌드 출력](docs/validation/v1.0/build.txt) · [자동 테스트 원문](test-results.txt) · [산출물 해시와 대비](docs/validation/v1.0/artifact-check.txt) · [브라우저 검사 결과](docs/validation/v1.0/playwright-results.json) · [화면 증빙](screenshots/README.md) · [Pages 준비](docs/validation/v1.0/pages-staging.txt)

브라우저 재현은 상위 작업 폴더에서 Playwright MCP의 [검증 스크립트](docs/validation/v1.0/playwright-check.js)를 빈 격리 탭에 실행합니다. 프로젝트 폴더에서 먼저 `npm run build`, `node scripts/browser-fixture.mjs`, `npm start`를 실행합니다. 테스트 스크립트의 시계 및 저장 상태 변경은 해당 격리 탭에 적용합니다.

### 독립 기준 표본

| 항목 | 기준 및 결과 |
|---|---|
| 과거 연도 | KASI 환산표의 1961-02-15 = 음력 1월 1일·기묘일과 일치 |
| 일반 음력·윤달 | KASI 역서의 2020 음력 4월 1일 = 4월 23일·병신일, 윤4월 1일 = 5월 23일·병인일과 일치 |
| 절기 | KASI 2020 입춘 02-04 18:03 KST를 분 단위로 대조하고 18:02/18:04 연·월주 전환 재현. 기존 2024-02-04 17:27 표본도 통과 |
| 자시 | 역서에서 2020-05-23과 05-24 일진을 대조. 서비스는 23시부터 자시, 00시부터 새 일진을 적용. 역서 표본은 일진 기준이며 시주 판정은 라이브러리·서비스 경계 테스트로 확인 |

이 표본은 선택한 경계만 확인합니다. 출생지 진태양시 보정은 적용하지 않으며, 시간이 미상인 절기 당일은 정오 기준 연·월주를 사용할 수 있습니다. [KASI 음·양력 환산표](https://astro.kasi.re.kr/resources/file/compressed.tracemonkey-pldi-09.pdf) · [KASI 2020 역서](https://astro.kasi.re.kr/file/astro_almanac_pdf/20200624134708539.pdf) · [KASI 2024 달력자료](https://astro.kasi.re.kr/kor/life/post/calendarData?year=2024)

### 실패 및 재검증

- 자동 1차 FAIL. SVG 라벨을 HTML로 옮긴 뒤 기존 F21이 `내일 ?` 텍스트를 찾지 못했습니다. 내일 항목에 읽을 수 있는 이름을 붙였고 기존 단언은 유지했습니다.
- 브라우저 1차 FAIL. 저장소 차단 iframe의 삭제 대화상자에서 `autofocus` 경고가 발생했습니다. 취소 버튼을 첫 번째에 두고 네이티브 기본 포커스를 사용하자 상위 문서에서 취소 버튼 포커스가 유지되고 제한 프레임에서도 콘솔 오류가 사라졌습니다.
- 첫 전체 페이지 캡처 일부에 상단 뷰포트가 반복됐습니다. 확인된 문서 높이로 캡처 시점의 뷰포트만 늘려 다시 촬영했습니다.
- 로컬 서버 기본 실행은 샌드박스에서 바인딩이 거부됐습니다. 승인된 루프백 서버에서 HTTP 검증을 진행했습니다.

## 2026-11-26 · 이전 QA 원문

## 범위와 환경

macOS, Node v22.5.1, manseryeok 2.0.0, esbuild 0.25.12. 실행 명령 `npm run build`, `npm test`. 실제 브라우저: Codex in-app browser(IAB, 엔진 버전 미확인), 설치된 Google Chrome(Chromium, 버전 미확인). 모바일은 뷰포트 에뮬레이션이며 실제 기기 검증이 아니다. `http://127.0.0.1:4173/harujeom.html`에서 통합 HTML을 검증했다. 웹 공개 배포는 하지 않았다.

수정 전 14 PASS / 0 FAIL. 확장 첫 실행 35 PASS / 1 FAIL. 최종 36 PASS / 0 FAIL / 0 SKIP. 원본 14개 테스트 파일의 SHA-256도 v0.1과 동일함을 검사했다. 최종 원문 로그는 [이전 테스트 로그](https://github.com/Surviveyeomi/harujeom/blob/e3acb7687db5ac54436417d4738ebe4feeb75fea/test-results.txt), 최초 확장 실패 로그는 [expanded-first-run.txt](docs/validation/stage1/expanded-first-run.txt)이다(개인 로컬 경로만 제거).

## 자동 테스트

모든 입력은 가상 데이터다. 기존 테스트 기본값 B=양력 1992-10-24 05:30, 추가 테스트 P=양력 2000-05-15 09:30, 성별 미선택. 아래 실제 결과의 ‘assert 통과’는 해당 입력과 기대 결과를 코드로 비교한 결과이며 육안 확인을 뜻하지 않는다.

| ID | 목적·입력 및 실행 조건 | 예상 결과 | 실제 결과 | 상태 |
|---|---|---|---|---|
| R01 | B, 2026-11-08 반복 | 전체 결과 동일 | deepEqual 통과 | PASS |
| R02 | B, 라이브러리 README 예시 | 임신/경술/계유/을묘 | 4기둥 일치 | PASS |
| R03 | B와 음력1992-09-29 | 전체 결과 동일 | deepEqual 통과 | PASS |
| R04 | 음력2020 윤4월1일 | 양력2020-05-23 | 일치 | PASS |
| R05 | 2023-02-29 | 거부 | 예외 확인 | PASS |
| R06 | 2026-12-31, 기준11-08 | 미래 거부 | 예외 확인 | PASS |
| R07 | 음력2024 윤1월1일 | 거부 | 예외 확인 | PASS |
| R08 | 시간24/월0/null | 거부 | 예외 확인 | PASS |
| R09 | 연말·3월1일 | 직전 연도 및 날짜 순서 | 일치 | PASS |
| R10 | UTC14:59:59→15:00 | KST 날짜 변경 | 11-07→11-08 | PASS |
| R11 | 미상, 01시와20시 | 결과 동일 | deepEqual 통과 | PASS |
| R12 | 남/여 변경 | 결과 동일 | deepEqual 통과 | PASS |
| R13 | B,2026년365일 | 점수 범위,4분야,주의,변화 | assert 통과 | PASS |
| R14 | 정상/손상/차단 저장소 | 복원 또는 null | assert 통과 | PASS |
| F01 | 수정 전 생성10개 fixture | v0.1 총운·분야 보존 | 10개 모두 일치 | PASS |
| F02 | 문장 데이터 | 분야60,보조50 | 개수·구간별 중복 검사 통과 | PASS |
| F03 | P,2024년366일 | 연속 분야 문장 비반복·구간 일치 | assert 통과 | PASS |
| F04 | P,60일 최저점 비교 | 동점 첫 분야 우선 | 주의 문장 일치 | PASS |
| F05 | P,60일 총운/추세 | 총운 구간 및 ±6 기준 일치 | assert 통과 | PASS |
| F06 | 연·월·일 각 공란 | 한국어 오류·포커스 필드 | 3항목 통과 | PASS |
| F07 | 시간 공란/미상 | 공란 거부, 미상12:00 | 일치 | PASS |
| F08 | 가상 Map 저장소 CRUD | 저장/수정/삭제, 다른 키 유지 | assert 통과 | PASS |
| F09 | 기억하기 해제 | 해당 키만 삭제 | 키 일치 | PASS |
| F10 | getter차단/용량오류 | 실패상태 반환, 계산 가능 | assert 통과 | PASS |
| F11 | 손상 JSON/null/빈 객체 | 유효하지 않은 프로필 미복원 | 모두 null | PASS |
| F12 | 연말 자정·화면 숨김 | 날짜 다르고 보이면 갱신 | 조건 함수 통과 | PASS |
| F13 | 2000윤년/2023비윤년/4월31일/잘못된 형식 | 유효 날짜만 허용 | assert 통과 | PASS |
| F14 | 출생1900/1899, 양력2300/2301, 음력2100/2101 | 서비스/라이브러리 상한 적용 | assert 통과 | PASS |
| F15 | 일진1800/2300와 범위 밖 | 범위 안만 계산 | assert 통과 | PASS |
| F16 | KASI2024 음력 초하루12개/일진 | 변환·일진 일치 | 12개 모두 일치 | PASS |
| F17 | 2024 입춘 | KST02-04 17:27,1분 이내 | 정확히17:27 | PASS |
| F18 | 입춘17:26→17:28 | 연·월주 변경,일주 유지 | 계묘→갑진,을축→병인 | PASS |
| F19 | 22:59/23:00/23:59/00:00/00:59/01:00 | 자정 일주 변경,자시/축시 | assert 통과 | PASS |
| F20 | P,1096일 | 정수0~100, 반복결정성 | assert 통과 | PASS |
| F21 | 빌드 HTML 정적 검사 | 외부 실행 리소스 없음,MIT,내일? | UTF-8 빌드 후 통과 | PASS |
| F22 | 기존 테스트 파일 SHA-256 | v0.1 원문 불변 | 일치 | PASS |

## 독립 대조의 한계

[KASI 2024 달력자료](https://astro.kasi.re.kr/kor/life/post/calendarData?year=2024)의 음력 초하루 12개와 일진, 입춘 시각을 대조했다. 해당 페이지 자체가 공식 발표 자료가 아니며 월력요항을 별도 확인하라고 명시한다. 특정 연도 표본의 일치이며 전체 지원 연도 정확성이나 전통 명리학의 해석 타당성을 보증하지 않는다. 나머지 경계 테스트는 라이브러리 및 서비스 정책의 일관성 검사다. 출생시간 미상은 정오를 대입하므로 절기 당일 연·월주가 실제 출생 순간과 다를 수 있다. 역사적 한국 표준시 처리는 라이브러리 기본 동작에 따른다.

## 실제 브라우저 테스트

P 및 P의 생일16일/시간미상 변형만 사용했다. 아래 점수는 실행일 2026-11-26 기준.

| ID | 조건/목적 | 예상 결과 | 실제 결과 | 상태 |
|---|---|---|---|---|
| B01 | IAB 빈 폼 제출 | 연도 오류와 포커스 | ‘출생 연도를 입력해주세요.’, year 포커스 | PASS |
| B02 | IAB 2000-02-30 | 오류, 결과 미표시 | 날짜·윤달·미래 오류 표시 | PASS |
| B03 | IAB P 정상 제출 | 계산 결과·4분야·흐름 | 총운72,64/83/78/64,69→69→72,내일? | PASS |
| B04 | 저장 선택 후 새로고침/수정 진입 | 복원 및 저장 선택 유지 | P 복원,remember=true | PASS |
| B05 | 16일/미상으로 수정 | 요약·결과 갱신 | 총운68,미상 표시 | PASS |
| B06 | 수정→예시→내 정보 수정 | 개인 프로필 유지 | 16일/미상/기억하기 유지 | PASS |
| B07 | 기억하기 해제, 삭제 취소/확정, 새로고침 | 취소 시 유지,확정 후 초기화 | 기대대로 입력 화면·공란 | PASS |
| B08 | 음력2020 윤4월1일12시 | 정상 결과 | 총운69 표시 | PASS |
| B09 | 음력2024 윤1월1일 | 오류 | 결과 진입 차단 | PASS |
| B10 | 입력/결과,6개 너비 | 가로 넘침0 | 최종12조건 모두 scrollWidth=innerWidth | PASS |
| B11 | IAB/Chrome 콘솔 | 실행 오류 없음 | 수집한 error/warn 각0건 | PASS |
| B12 | sandbox(allow-scripts allow-forms,동일출처 불허) | 저장 실패에도 결과 | 저장불가 안내+총운72,삭제 실패 안내 | PASS |
| B13 | Chrome P 입력/저장/리로드 | 동일 결과 복원 | 총운72,동일 문장,저장복원 안내 | PASS |
| B14 | Chrome Enter/Tab/Escape | 수정진입·월 포커스·dialog취소 | 기대대로 동작 | PASS |
| B15 | file:// 직접 실행 | 통합 파일 실행 | 도구가 프로토콜 정책으로 차단 | NOT TESTED |
| B16 | 인터넷 차단 및 다른 폴더로 파일 이동 후 실행 | 오프라인 실행 | 실제 브라우저 테스트 불가,정적 의존성 검사만 PASS | NOT TESTED |
| B17 | Firefox/WebKit 별도 엔진 | 같은 핵심기능 | 연결된 별도 엔진 없음(IAB 엔진 미확인) | NOT TESTED |
| B18 | 실제 iPhone/Android, 다른 PC | 터치/파일실행/복원 | 기기 미접근 | NOT TESTED |
| B19 | 실제 자정 대기/백그라운드 복귀 | 자동 갱신 | 조건함수/날짜 테스트만 실행 | NOT TESTED |
| B20 | 전체 스크린리더·확대 접근성 | 읽기순서/확대 정상 | 기본 포커스와 색상 대비만 검사 | NOT TESTED |

B10: 320,360,390,430,768,1280px × 입력/결과, 높이900px, IAB. [최종 측정](screenshots/layout-final.json), [최초 실패 측정](screenshots/layout-first-pass.json). 모든 캡처는 실제 브라우저 출력이다. Chrome 캡처는 기본 데스크톱 창 크기, storage-restricted는 테스트 iframe이다.

## 발생 문제와 재검증

- UI-01: 초기 입력 화면 320→326,360→366,390→412,430→452px 넘침. 장식 원 가상요소가 원 밖으로 회전되어 발생. 원을 안쪽으로 이동하고 작은 화면 여백/줄바꿈 조정. 최종12조건 모두 PASS. 관련 ca406b8,7c51172.
- UI-02: 필수 연도 오류 ‘연도을’ 조사 오타. 항목별 조사를 포함한 문구로 수정. B01 재확인 PASS. ca406b8.
- T-01: 확장 첫 실행 F21 실패(35/1). esbuild 기본 ASCII 이스케이프로 HTML 내 한국어 문자열 검색 실패. UTF-8 빌드 설정 후 동일 assertion 유지,36/0. ca406b8. 서비스 실행 오류는 아니었다.
- T-02: 저장 제한 iframe 첫 설정에서 allow-forms 누락으로 제출 자체가 차단됨. 테스트 fixture에 allow-forms만 추가하고 동일출처는 계속 불허. B12 재검증 PASS. 운영 코드 변경 없음.
- TOOL-01: file:// URL 보안정책 차단. 우회하지 않았으며 B15/B16은 미검증으로 남김.
- TOOL-02: 다른 탭 활성화 이후 viewport 설정 대상과 측정 탭 불일치로 실제632px가 측정됨. 해당 결과를 통과 근거로 사용하지 않음. 새 IAB 검증 탭에서 요청 너비와 실제 innerWidth를 매번 비교한 뒤 최종12조건 재측정.

주요 텍스트 5쌍 색상 대비는 5.35:1 이상. 전체 WCAG 적합성 검사는 아니다. [아티팩트/대비 검사](docs/validation/stage1/artifact-check.txt) 참조. 코드상 점수 공식 변경 없음, 자동 무작위 없음. 제출용 파일 직접 실행은 사용자 체크리스트의 필수 후속 확인이다.

로컬 서버 종료 시 접근 로그에서 브라우저의 자동 `/favicon.ico` 요청에 대한 404를 확인했다. 별도 파비콘이 없는 상태이며 계산·화면 리소스 요청은 정상이다. 위 콘솔0건은 도구가 수집한 error/warn 로그에 한정하며 모든 HTTP 요청이200이라는 뜻이 아니다. 파비콘 추가는 후속의 선택적 개선이다.
