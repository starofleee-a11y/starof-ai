# 자동화 스터디 2회차 (automation-study-2)

starof_ai 「클로드 코드 업무 자동화 스터디」 2회차 실습 키트입니다. 실습 두 개와 더미데이터가 들어 있습니다.

- 실습 1 · 주간보고 자동화: 구글 캘린더 · 아웃룩 메일 · 드라이브 업무일지 · 회의 녹음 스크립트 → 회사 주간보고 양식 엑셀 → 매주 금요일 17시 내 메일로
- 실습 2 · 지출 정리 자동화: 구글 드라이브 「영수증 받은함」에 영수증 사진 · 지출 품의서를 올리면 → 양식대로 구글 시트에 반영(평일 1시간마다) → 매주 월요일 10시 클로드 듀엣 브리핑

## 설치 (클로드 코드 채팅창)

```
/plugin marketplace update starof-ai
/plugin install automation-study-2@starof-ai
/reload-plugins
/automation-study-2:start
```

1회차 플러그인을 설치하지 않았다면 첫 줄 대신 `/plugin marketplace add starofleee-a11y/starof-ai` 를 입력하세요.

## 명령

| 명령 | 하는 일 |
|---|---|
| `/automation-study-2:start` | 실습 폴더(`~/자동화스터디-2회차`)와 더미데이터 준비, 진행 지도 |
| `/automation-study-2:report-draft` | 주간보고 양식 채우기 (기본 더미, `실제 모드` 로 내 데이터) |
| `/automation-study-2:report-send` | 미리보기 후 내 메일로 시범 발송 |
| `/automation-study-2:report-schedule` | 매주 금 17:00 예약 작업 등록 |
| `/automation-study-2:expense-setup` | 드라이브 「영수증 받은함」 · 「처리완료」 폴더와 지출 시트 만들기 |
| `/automation-study-2:expense-sync` | 받은함의 새 영수증 · 품의서 → 시트에 반영, 확인필요 · 중복 · 품의 대조 |
| `/automation-study-2:expense-schedule` | 평일 9~19시 1시간마다 받은함 확인 예약 작업 등록 |
| `/automation-study-2:expense-duet` | 듀엣 브리핑 지시문, Power BI 연동 안내 |
| `/automation-study-2:wrap-up` | 결과 정리, 3회차 준비 |

## 더미데이터

가상 인물 김하늘(하늘커머스 그로스마케팅팀)의 2026-12-14 ~ 12-18 한 주. 인물 · 회사 · 금액은 모두 지어낸 것입니다. 영수증 7장 중 2장은 일부러 넣은 함정(흐린 사진, 같은 영수증 재촬영)입니다.

보너스: `뮤즈·듀엣_프롬프트.md` 에 뮤즈 4개 · 듀엣 2개 프롬프트가 들어 있습니다.

## 필요한 것

클로드 데스크탑 앱(Code 탭), Pro 이상 요금제. 커넥터: Google Calendar · Google Drive · Gmail(또는 Microsoft 365), 선택으로 Google Sheets. 예약 작업은 노트북이 켜져 있을 때 실행됩니다.
