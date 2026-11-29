<div align="center">
  <a href="https://surviveyeomi.github.io/harujeom/">
    <img src="assets/harujeom-banner.jpg" width="100%" alt="하루점 — 오늘 하루, 어떤 흐름일까요?" />
  </a>

  <br />
  <br />

  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=222222" alt="JavaScript" />
  <img src="https://img.shields.io/badge/GitHub%20Pages-42684C?style=flat-square&logo=github&logoColor=white" alt="GitHub Pages" />
  <img src="https://img.shields.io/badge/Version-1.0-648151?style=flat-square" alt="Version 1.0" />

  <br />
  <br />

  **[서비스 바로가기 ↗](https://surviveyeomi.github.io/harujeom/)**
</div>

---

## About

하루점은 생년월일과 출생시간을 바탕으로 오늘의 운세를 점수와 짧은 문장으로 보여주는 웹서비스입니다.

복잡한 운세 풀이 대신 오늘의 흐름을 한눈에 확인하고, 가볍게 하루를 시작할 수 있도록 만들었습니다. 별도의 회원가입 없이 이용할 수 있습니다.

## Preview

### Mobile

<table>
  <tr>
    <th width="50%">기본정보 입력</th>
    <th width="50%">오늘의 운세</th>
  </tr>
  <tr>
    <td align="center" valign="top"><a href="screenshots/deployed/input-390.png"><img src="screenshots/deployed/input-390.png" width="100%" alt="모바일 기본정보 입력 화면" /></a></td>
    <td align="center" valign="top"><a href="screenshots/deployed/result-390.png"><img src="screenshots/deployed/result-390.png" width="100%" alt="모바일 운세 결과 화면" /></a></td>
  </tr>
</table>

### Desktop

<table>
  <tr>
    <th width="50%">기본정보 입력</th>
    <th width="50%">오늘의 운세</th>
  </tr>
  <tr>
    <td align="center" valign="top"><a href="screenshots/deployed/input-1280.png"><img src="screenshots/deployed/input-1280.png" width="100%" alt="PC 기본정보 입력 화면" /></a></td>
    <td align="center" valign="top"><a href="screenshots/deployed/result-1280.png"><img src="screenshots/deployed/result-1280.png" width="100%" alt="PC 운세 결과 화면" /></a></td>
  </tr>
</table>

<sub>실제 공개 서비스 화면 · 가상 입력 정보 사용 · 모바일은 390px 브라우저 에뮬레이션</sub>

## Features

| | 기능 | 설명 |
| :---: | --- | --- |
| ☀️ | **오늘의 총운** | 오늘의 운세를 100점 만점으로 확인 |
| 📈 | **최근 운세 흐름** | 최근 3일의 점수 변화를 그래프로 확인 |
| ✳️ | **분야별 운세** | 금전 · 연애 · 일과 공부 · 대인관계 |
| 🌿 | **오늘의 주의 포인트** | 하루를 위한 작은 조언 |

양력·음력·윤달을 지원하며, 태어난 시간을 몰라도 이용할 수 있습니다. 입력 없이 예시를 먼저 살펴볼 수도 있습니다.

## Tech Stack

| 구분 | 기술 |
| --- | --- |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Calendar | [manseryeok](https://github.com/yhj1024/manseryeok) 2.0.0 |
| Build | esbuild |
| Storage | localStorage |
| Test | Node.js Test Runner, Playwright |
| Deploy | GitHub Actions, GitHub Pages |

만세력으로 구한 간지와 오행 관계를 바탕으로 자체 점수를 계산합니다. 동일한 출생 정보와 날짜에서는 같은 결과를 표시하며, 날짜는 한국 시간 자정에 갱신됩니다. 서버나 생성형 AI API 없이 브라우저에서 동작합니다.

## Privacy

입력한 정보는 외부 서버로 전송하지 않습니다. 정보 기억하기를 선택한 경우에만 현재 브라우저에 저장하며, 언제든 수정하거나 삭제할 수 있습니다.

## Development

[변경 기록](CHANGELOG.md) · [테스트 및 검증](QA-REPORT.md) · [계산 방식 및 기술 상세](https://github.com/Surviveyeomi/harujeom/blob/f93da2905aab047b715155c856b36259e16e36fb/README.md) · [AI 활용 개발 기록](AI-DEVELOPMENT-LOG.md)

사용 라이브러리의 MIT 라이선스 고지: [manseryeok](dist/manseryeok-LICENSE.txt), [esbuild](licenses/esbuild-MIT.txt).

---

<div align="center">
  <sub>하루점 — 오늘 하루, 몇 점?</sub><br />
  <sub>운세는 재미와 참고를 위한 콘텐츠이며, 과학적 예측이나 전통 명리학의 공식 점수가 아닙니다.</sub>
</div>
