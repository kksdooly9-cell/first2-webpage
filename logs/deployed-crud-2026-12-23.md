# 평가 항목 #5 — 실제 공개 배포 CRUD 실행 증빙 (2026-12-23)

## 1. 검증 환경과 판정

- 검증일시: 2026-12-23 15:08~15:11 KST (한국 표준시, UTC+9)
- 공개 배포 URL: https://kksdooly9-cell.github.io/first2-webpage/
- 저장소: https://github.com/kksdooly9-cell/first2-webpage
- 검증 당시 main: [2389ccb](https://github.com/kksdooly9-cell/first2-webpage/commit/2389ccb39249c3d2e514f0d57d44b0495993e232)
- 배포 근거: [GitHub Actions 성공 기록](https://github.com/kksdooly9-cell/first2-webpage/actions/runs/50732730103) (2026-12-21 배포 성공, 해당 커밋)
- 방법: Chrome 브라우저로 실제 GitHub Pages에 접속했다. 이미 인증된 브라우저 세션에서 실제 UI의 버튼과 폼으로 실행했다. API 모킹 또는 localhost는 사용하지 않았다.
- 검증용 제목: `미션2 평가 #5 CRUD 재검증 2026-12-23`
- 생성된 기록 ID: `d7c75c9b-de81-40ac-aaa4-5adc88f0283a`
- 결과: **등록(Create), 목록 및 상세 조회(Read), 수정(Update), 삭제(Delete), 데이터 유지 및 삭제 후 새로고침: 모두 PASS(직접 검증).**
- 사전 목록 0건 → 신규 등록 후 1건 → 수정 완료 → 삭제 후 0건. 테스트를 위해 생성한 데이터 한 건만 변경·삭제했다.

## 2. 실제 실행 로그

아래는 브라우저 화면과 접근성 상태에서 관찰한 실행 결과이다. 캡처는 브라우저 콘텐츠 영역의 원본 JPEG이며, 주소창이 포함되지 않아 각 이미지 촬영 당시 브라우저에서 얻은 실제 URL, UTC 시각 및 SHA-256을 [캡처 메타데이터](first2-crud-2026-12-23-capture-metadata.json)에 별도로 기록했다.
 
| KST | 단계 | 실제 브라우저 관찰 결과 | 판정 및 화면 |
|---|---|---|---|
| 15:08:38 | 초기 조회 | `/#/items`, 전체 기록 0, 진행 중 0, 완료 0, '표시할 데이터가 없습니다.' | PASS · [초기 목록](first2-crud-2026-12-23-00-before.jpg) |
| 15:09:00 | #4 빈 폼 검증 | 기록 저장 클릭 → 제목·학습 내용 오류 동시 표시 → 활성 요소 `#title` 확인 | PASS · [제목 포커스](first2-crud-2026-12-23-01-validation-title.jpg) |
| 15:09:12 | #4 오류 수정 후 재검증 | 제목 입력 후 재저장 → 제목 오류 해제, 내용 오류 유지, 활성 요소 `#content` 확인 | PASS · [내용 포커스](first2-crud-2026-12-23-02-validation-content.jpg) |
| 15:09:27 | Create 입력 | `/#/items/new` 제목 및 내용 입력, 분야 React, 상태 진행 중. 미리보기 반영, 오류 해제 | PASS · [등록 폼](first2-crud-2026-12-23-03-create-form.jpg) |
| 15:09:37 | Create 저장 | '기록 저장' 클릭 → '저장 중…', 입력·저장 버튼 비활성화 → 실제 새 UUID 상세 화면으로 이동, 제목·내용·진행 중 표시 | PASS · [등록 완료](first2-crud-2026-12-23-04-create-success.jpg) |
| 15:10:00 | Read 조회 | 기록 목록 클릭 → 전체 기록 1, 진행 중 1, 완료 0, 동일 제목 카드와 상세 링크 표시 → 카드 클릭 동일 ID 확인 | PASS · [목록 조회](first2-crud-2026-12-23-05-read-list-confirmed.jpg) |
| 15:10:26 | Update 입력 | 수정하기 → 기존 입력값 로딩 → 제목에 '(수정 완료)' 추가, 내용 변경, 완료 선택 → 미리보기 변경 | PASS · [수정 폼](first2-crud-2026-12-23-06-update-form.jpg) |
| 15:10:38 | Update 저장 | 수정 저장 → '저장 중…'와 입력 비활성화 → 동일 UUID 상세, 변경된 제목·내용·완료 상태 확인 | PASS · [수정 완료](first2-crud-2026-12-23-07-update-success.jpg) |
| 15:10:54 | Update 재조회 | 브라우저 새로고침 → 동일 URL의 변경 결과와 완료 상태 유지 | PASS · [새로고침 후](first2-crud-2026-12-23-08-reload-persisted.jpg) |
| 15:11:05 | Delete 확인 | 삭제 클릭 → '이 기록을 삭제할까요?' 및 되돌릴 수 없다는 안내와 확인 버튼 표시 | PASS · [삭제 확인](first2-crud-2026-12-23-09-delete-confirm.jpg) |
| 15:11:14 | Delete 완료 | 삭제 확인 클릭 → '학습 기록이 삭제되었습니다.' 알림 → 목록 복귀 및 전체 기록 0, 빈 상태 표시 | PASS · [삭제 완료](first2-crud-2026-12-23-10-delete-list.jpg) |
| 15:11:20 | Delete 재조회 | 목록 새로고침 후 전체/진행 중/완료 모두 0, 빈 상태 유지 | PASS · [새로고침 후](first2-crud-2026-12-23-11-delete-reload.jpg) |

## 3. 실제 브라우저 화면 캡처 (12장)

### 01. 검증 전 목록 0건

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items`
- 촬영 시각(UTC): `2026-12-23T06:08:38.170Z`

![검증 전 목록 0건](first2-crud-2026-12-23-00-before.jpg)

### 02. 제목 필수값 오류·포커스

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items/new`
- 촬영 시각(UTC): `2026-12-23T06:09:00.711Z`

![제목 필수값 오류·포커스](first2-crud-2026-12-23-01-validation-title.jpg)

### 03. 학습 내용 필수값 오류·포커스

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items/new`
- 촬영 시각(UTC): `2026-12-23T06:09:12.587Z`

![학습 내용 필수값 오류·포커스](first2-crud-2026-12-23-02-validation-content.jpg)

### 04. 등록 폼 및 미리보기

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items/new`
- 촬영 시각(UTC): `2026-12-23T06:09:27.044Z`

![등록 폼 및 미리보기](first2-crud-2026-12-23-03-create-form.jpg)

### 05. Create 등록 완료

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items/d7c75c9b-de81-40ac-aaa4-5adc88f0283a`
- 촬영 시각(UTC): `2026-12-23T06:09:37.110Z`

![Create 등록 완료](first2-crud-2026-12-23-04-create-success.jpg)

### 06. Read 목록 1건

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items`
- 촬영 시각(UTC): `2026-12-23T06:10:00.591Z`

![Read 목록 1건](first2-crud-2026-12-23-05-read-list-confirmed.jpg)

### 07. 수정 폼 및 미리보기

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items/d7c75c9b-de81-40ac-aaa4-5adc88f0283a/edit`
- 촬영 시각(UTC): `2026-12-23T06:10:26.560Z`

![수정 폼 및 미리보기](first2-crud-2026-12-23-06-update-form.jpg)

### 08. Update 수정 완료

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items/d7c75c9b-de81-40ac-aaa4-5adc88f0283a`
- 촬영 시각(UTC): `2026-12-23T06:10:38.147Z`

![Update 수정 완료](first2-crud-2026-12-23-07-update-success.jpg)

### 09. 수정 후 새로고침

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items/d7c75c9b-de81-40ac-aaa4-5adc88f0283a`
- 촬영 시각(UTC): `2026-12-23T06:10:54.663Z`

![수정 후 새로고침](first2-crud-2026-12-23-08-reload-persisted.jpg)

### 10. Delete 삭제 확인

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items/d7c75c9b-de81-40ac-aaa4-5adc88f0283a`
- 촬영 시각(UTC): `2026-12-23T06:11:05.683Z`

![Delete 삭제 확인](first2-crud-2026-12-23-09-delete-confirm.jpg)

### 11. Delete 삭제 후 빈 목록

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items`
- 촬영 시각(UTC): `2026-12-23T06:11:14.285Z`

![Delete 삭제 후 빈 목록](first2-crud-2026-12-23-10-delete-list.jpg)

### 12. 삭제 후 새로고침

- 촬영 URL: `https://kksdooly9-cell.github.io/first2-webpage/#/items`
- 촬영 시각(UTC): `2026-12-23T06:11:20.633Z`

![삭제 후 새로고침](first2-crud-2026-12-23-11-delete-reload.jpg)

## 4. 평가자 재현 방법

1. [공개 배포 URL](https://kksdooly9-cell.github.io/first2-webpage/)로 접속한다.
2. 기록 목록을 클릭한다. 로그인 전이라면 '게스트로 시작하기'를 클릭한다.
3. 새 기록에서 평가용 제목·내용을 입력하고 저장한다. 상세의 제목과 상태를 확인한다.
4. 기록 목록에서 해당 카드를 클릭해 상세를 조회한다.
5. 수정하기에서 제목·내용·상태를 변경해 저장하고, 상세 페이지 새로고침 후 유지되는지 확인한다.
6. 자신이 작성한 평가용 기록만 삭제하며, 삭제 확인 후 목록에서 사라졌는지 새로고침하여 확인한다.

기존 2026-12-21 [실제 배포 검증](deployed-crud-2026-12-21.md)과 모의 API 테스트는 별도 기록으로 보존한다.
이 검증은 공개 사이트의 UI와 주소, 새로고침 후 데이터 상태에 대한 재검증이다. 이번 실행에서 신규 로그인 및 Supabase 관리 콘솔 직접 확인, 계정 간 RLS 차단, 이메일 로그인, 실제 통신 장애는 별도로 검증하지 않았다. 앱 코드·인증·DB 설정은 변경하지 않았으며, 평가 시스템의 공식 PASS 판정은 재평가를 통해 확인해야 한다.
