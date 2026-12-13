---
name: step1-skills
description: 자동화 스터디 1회차 1단계. 실습에 쓰는 스킬(frontend-design, avoid-ai-design, web-design-guidelines, deploy-to-vercel, humanize-korean, 문서 스킬)을 한 번에 설치하고 확인한다.
allowed-tools: Bash(claude plugin *), Bash(ls *), Read, Edit
---

# 1단계 · 실습 스킬 전체 설치

수강생에게 먼저 한 줄로 설명하세요: "스킬은 '이 일은 이렇게 해'를 적어둔 설명서예요. 받아두면 같은 일을 매번 같은 품질로 해냅니다."

## 1. 이미 들어 있는 스킬 4종

이 플러그인을 설치하는 순간 아래 네 개는 같이 설치되었습니다. 표로 보여주세요.

| 스킬 | 하는 일 | 쓰는 단계 |
|---|---|---|
| frontend-design | 템플릿 같지 않은 화면 디자인 방향을 잡아줍니다 | 5, 6단계 |
| avoid-ai-design | 보라 그라데이션, 이모지 아이콘 같은 AI 티를 찾아 고칩니다 | 6단계 |
| web-design-guidelines | 완성된 화면을 웹 가이드라인으로 검수합니다 | 6단계 |
| deploy-to-vercel | 원하면 Vercel 웹사이트로도 올려줍니다 (선택) | 5, 6단계 |

출처: frontend-design은 anthropics/skills(Apache 2.0), deploy-to-vercel과 web-design-guidelines는 vercel-labs/agent-skills(MIT), avoid-ai-design은 starof_ai 제작입니다.

## 2. 따로 받는 플러그인 2종

아래 두 개는 원작자 저장소에서 직접 받아야 하는 플러그인이라, 당신이 명령을 대신 실행하세요. 이미 설치되어 있으면 건너뜁니다. 먼저 `claude plugin list` 로 확인하세요.

```bash
claude plugin marketplace add epoko77-ai/im-not-ai
claude plugin install humanize-korean@im-not-ai
claude plugin marketplace add anthropics/skills
claude plugin install document-skills@anthropic-agent-skills
```

- humanize-korean: AI가 쓴 한글 문구를 사람이 쓴 글처럼 다듬습니다 (epoko77-ai/im-not-ai, MIT). 6단계 문구 다듬기에 씁니다.
- document-skills: 엑셀, PDF, 워드, PPT를 안정적으로 읽고 만드는 Anthropic 공식 스킬입니다. 없어도 실습은 됩니다.

명령이 실패하면 에러 메시지를 쉬운 말로 풀어 설명하고, 수강생이 채팅창에 직접 아래 두 줄씩 입력하도록 안내하세요.

```
/plugin marketplace add epoko77-ai/im-not-ai
/plugin install humanize-korean@im-not-ai
```

## 3. 적용하기

설치가 끝나면 "채팅창에 `/reload-plugins` 를 입력해 주세요. 새로 받은 스킬이 바로 켜집니다. 데스크탑 앱이라면 새 세션을 열어도 됩니다." 라고 안내하세요.

## 4. 마무리

`~/자동화스터디-1회차/진행상황.md` 에서 1단계 줄을 `[x]` 로 바꾸고, "다음은 2단계, ChatGPT가 알던 나를 옮겨올 차례예요. 진행할까요?" 라고 물어보세요.
