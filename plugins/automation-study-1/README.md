# 자동화 스터디 1회차 (automation-study-1)

starof_ai 「클로드 코드 업무 자동화 스터디」 1회차 실습 키트입니다. 클로드 코드를 설치한 다음 이 플러그인 하나만 받으면, 노션에서 프롬프트를 복사하거나 커넥터를 따로 설치하지 않고 1회차 실습과 세팅을 단계별로 끝낼 수 있습니다.

## 설치 (클로드 코드 채팅창에 두 줄)

```
/plugin marketplace add starofleee-a11y/starof-ai
/plugin install automation-study-1@starof-ai
```

설치 후 `/reload-plugins` 를 입력하고, 아래 한 줄로 시작합니다.

```
/automation-study-1:start
```

## 단계

| 단계 | 명령 | 하는 일 |
|---|---|---|
| 시작 | `/automation-study-1:start` | 실습 폴더(`~/자동화스터디-1회차`)와 더미 자료 준비, 설치 상태 확인, 진행 지도 |
| 1 | `/automation-study-1:step1-skills` | 실습 스킬 전체 설치 (humanize-korean, 문서 스킬 포함) |
| 2 | `/automation-study-1:step2-memory` | ChatGPT·Gemini 기억을 CLAUDE.md 로 옮기기 |
| 3 | `/automation-study-1:step3-about-me` | 인터뷰로 나를 설명하는 md 만들기 |
| 4 | `/automation-study-1:step4-setup` | 권한 모드, 노션 커넥터 연결 |
| 5 | `/automation-study-1:step5-mini-practice` | 업무 데이터로 자동화 인포그래픽 → 아티팩트 |
| 6 | `/automation-study-1:step6-portfolio` | 이력서로 포트폴리오 페이지 → 아티팩트 |
| 7 | `/automation-study-1:step7-wrap-up` | 결과 정리, 2회차 예고, 수요조사 |

"다음"이라고만 말해도 다음 단계로 넘어갑니다.

## 들어 있는 것

- 스킬: frontend-design (anthropics/skills, Apache 2.0, LICENSE.txt 포함), deploy-to-vercel · web-design-guidelines (vercel-labs/agent-skills, MIT), avoid-ai-design (starof_ai 제작)
- 커넥터: 노션 (`https://mcp.notion.com/mcp`, 처음 쓸 때 `/mcp` 에서 로그인)
- 더미 실습 자료: 가상 인물 김하늘의 업무 데이터(xlsx, csv)와 이력서(pdf). 인물, 회사, 수치는 모두 지어낸 것입니다.
- 1단계에서 따로 설치: humanize-korean (epoko77-ai/im-not-ai, MIT), document-skills (anthropics/skills)

아티팩트는 Pro 이상 요금제에서 claude.ai 계정으로 로그인한 클로드 코드(CLI 또는 데스크탑 앱)에서 쓸 수 있습니다.
