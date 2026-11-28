# 실제 브라우저 캡처

2026-11-26 Asia/Seoul. 모두 가상 사용자 정보. 원본 문서/실제 사용자 정보 없음.

- `input-{320,360,390,430,768,1280}.jpg`: 최종 빌드 IAB 입력 화면,높이900px 뷰포트의 전체 페이지.
- `result-{320,360,390,430,768,1280}.jpg`: 최종 빌드 IAB 예시(양력2000-05-15 09:30),총운72,흐름69/69/72. 같은 뷰포트 조건.
- `chrome-result.jpg`: Chrome 데스크톱 기본 창 크기,가상P 저장 후 복원 결과. 후속 색상 대비 보완 이전 캡처.
- `storage-restricted.jpg`: 저장소 접근이 차단된 sandbox iframe에서 가상P의 총운72 및 제한 안내. 실제 오프라인/file:// 캡처가 아니다.
- `layout-first-pass.json`: 수정 전 가로 넘침 측정(입력4개 너비 FAIL).
- `layout-final.json`: 최종 코드 기준12조건 모두 실제 너비 확인 및 가로 넘침0.

실제 모바일 장치/Firefox/별도WebKit 화면이 아니다. 브라우저 도구 스크린샷은 JPEG이며 캡처 전체에 대해 UI 내용 외 개인정보가 없는지 확인했다.

## 2026-11-29 · 최종 제출 비교 화면

| 화면 | 중간 제출 | 최종 v1.0 |
|---|---|---|
| 데스크톱 입력 | [보고서 그림 1 원본](interim/input-desktop.jpg) | [1440px](final/input-1440.png) |
| 데스크톱 결과 | [보고서 그림 2 원본](interim/result-desktop.jpg) | [1440px](final/result-1440.png) |
| 모바일 입력 | — | [390px](final/input-390.png) |
| 모바일 결과 | [보고서 그림 3 원본](interim/result-390.jpg) | [390px](final/result-390.png) |

결과 화면에 사용한 가상 입력은 양력 2000-05-15 09:30, 성별 미선택입니다. 비교용 기준일은 한국 시간 2026-11-08이고 두 구현에서 총운 69점과 70 → 70 → 69 → ?를 확인했습니다. 중간 원본에는 저장 체크가 표시되며 최종 첫 화면에서는 기본 해제를 확인했습니다. 최종 캡처는 Playwright Chromium에서 실제 동작을 촬영한 결과입니다. 모바일 너비는 브라우저 에뮬레이션입니다.

- [잘못된 양력 날짜](final/invalid-date.png)
- [저장 완료](final/saved-profile.png), [삭제 확인](final/delete-dialog.png), [삭제 완료](final/deleted-profile.png)
- [저장소 차단 환경](final/storage-restricted.png)
- [자동 테스트 원문](../test-results.txt), [브라우저 검사와 뷰포트 실측](../docs/validation/v1.0/playwright-results.json)
