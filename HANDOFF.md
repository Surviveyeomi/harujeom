# 하루점 v1.0 작업 인수인계

공개 배포 완료. 배포에 사용한 커밋은 `5a01cf94b23211ba0a4ef9f04d74c75106fa85c4`입니다. build·deploy 성공, 공개본 Playwright 72개 통과. 발표자료에는 [공개 배포 화면](screenshots/README.md#공개-배포-화면)과 [배포 검증 결과](docs/validation/deployment/playwright-results.json)를 사용합니다. [공개 사이트](https://surviveyeomi.github.io/harujeom/) · [GitHub 저장소](https://github.com/Surviveyeomi/harujeom) · [빌드·배포 실행](https://github.com/Surviveyeomi/harujeom/actions/runs/46202594748)


보고서와 PPT에서 참고할 배포 전 자료는 [최종 QA 화면](screenshots/README.md#승인된-v10-최종-화면), [검증 기록](docs/validation/release/), [AI 개발 사례](AI-DEVELOPMENT-LOG.md#최종-보고서용-ai-개발-사례)입니다.

## 단계 2에 사용할 자료

| 자료 | 위치 |
|---|---|
| 실행 산출물 | [dist/harujeom.html](dist/harujeom.html) |
| 초기 기획·중간 제출·2차 개발·v1.0 비교 | [CHANGELOG.md](CHANGELOG.md) |
| 기능·계산 규칙·빌드 설명 | [README.md](README.md) |
| 실측 결과 및 제한 | [QA-REPORT.md](QA-REPORT.md), [자동 테스트 원문](test-results.txt), [최신 검증 로그](docs/validation/release/) |
| 실제 프롬프트 발췌와 적용 사례 | [AI-DEVELOPMENT-LOG.md](AI-DEVELOPMENT-LOG.md) |
| 중간·최종 실제 화면 | [스크린샷 목록](screenshots/README.md) |
| 사용자 확인 및 평가 문항 | [manual-test-checklist.md](manual-test-checklist.md) |

최종 보고서는 PDF와 DOCX로 문제 정의, 서비스 설계, 구현, 테스트, 기획 변경 이유, 대표 AI 사례를 설명합니다. PPTX는 실제 설명 없이 읽을 수 있는 8분 분량으로 준비합니다. 원본 PDF는 로컬에 보존돼 있습니다. 학교 제출 문서와 개인 식별 정보는 공개 저장소에 올리지 않습니다.

## 산출물과 검증 기준

- 작업 브랜치 `feat/final-development`, 시작 커밋 `e3acb7687db5ac54436417d4738ebe4feeb75fea`. v0.1 기준 `a8e76d637330fc8d8ebb77a2370323da01e32a15`. 이전 인수인계는 시작 커밋의 이 파일에 있습니다.
- `npm run build`는 개발용 JS와 통합 HTML을 생성합니다. 최종 제출과 배포의 기준은 `dist/harujeom.html`입니다. Pages 준비 단계는 배포 폴더에서만 파일을 `index.html`로 복사합니다.
- manseryeok 2.0.0, 서비스 계산 v0.1, 분야 60·총운 15·추세 15·주의 20종을 사용합니다. 문장 선택은 생일·시간과 날짜에 따라 고정됩니다. 가상 사용자 기준일 2026-11-08에는 69점, 최근 흐름 70 → 70 → 69 → ?입니다.
- 자동 테스트 42개, Playwright Chromium 검사 74개를 통과했습니다. 기능과 7개 너비를 검증했습니다. 에뮬레이션한 자정과 실제 자정 대기, HTTP 로드 후 오프라인 계산과 오프라인 `file://` 시작을 보고서에서 구분합니다.
- 성별 입력을 삭제한 이유는 일일 점수에 쓰이지 않는 개인정보를 줄이고 입력을 간소화하기 위해서입니다. 이전 저장값을 읽을 때 성별만 정리하며 같은 입력과 날짜의 계산 결과는 유지합니다.
- Firefox·별도 WebKit, 실제 iPhone·Android·다른 PC, 사용자 평가 3~5명은 후속 확인 항목입니다. 피드백 수집은 미실시입니다.
- 사용자 승인 후 main 병합과 공개 배포를 완료했습니다.
