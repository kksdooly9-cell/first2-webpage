# 선택미션 2 테스트 결과

- 수행일: 2026-12-19
- 환경: Linux 검증 환경, Node.js 24, React 18, Vite 7, Chromium Headless, Python Playwright
- 브라우저 테스트는 Supabase API 요청을 가로채는 모의 원격 응답을 사용했습니다. 실제 원격 프로젝트·Auth·RLS·배포 성공을 검증한 결과가 아닙니다.
- 아래 자동·모의 테스트는 초기 개발 기록입니다. 2026-12-19~20 실제 사용자 환경 검증은 별도 섹션에 기록합니다.

## 자동 테스트

| 항목 | 결과 |
|---|---|
| 유효한 입력 | PASS |
| 제목/내용 공백 검증 | PASS |
| 글자 수 제한 | PASS |
| 분류/상태 허용값 검증 | PASS |
| 공백 제거 및 추가 값 제외 | PASS |
| Vite production build | PASS |

## 브라우저 기능 테스트 (모의 API)

| 항목 | 관찰한 결과 |
|---|---|
| 홈, 인증 보호, 게스트 로그인 | PASS |
| 목록 조회 오류 및 다시 시도 | PASS |
| 빈 데이터 표시 | PASS |
| 폼 필수값 오류, 실시간 미리보기 | PASS |
| 등록 요청 오류 후 재시도 | PASS |
| 등록 성공 → 상세, 성공 알림 | PASS |
| 수정 → 상세, 목록 갱신 | PASS |
| 검색 및 상태 필터, 빈 검색 결과 | PASS |
| 삭제 취소·확인, 빈 목록 갱신 | PASS |
| 404, 안내, 계정, 로그아웃, 보호 라우트 | PASS |
| 390px 모바일 홈 가로 넘침 없음, JS 예외 없음 | PASS |

### 화면 증빙 (모의 API 환경)

- [홈 PC](home-desktop.png)
- [새 학습 기록과 미리보기](form-desktop.png)
- [기록 상세](detail-desktop.png)
- [기록 목록](list-desktop.png)
- [홈 모바일](home-mobile.png)

## 재현 방법

일반 테스트: `npm ci`, `npm test`, `npm run build`.

브라우저 테스트는 Python 3 및 Playwright가 필요합니다. PowerShell 창 두 개를 사용합니다.

첫 번째 PowerShell (테스트 전용 값으로 Vite 시작):

```powershell
$env:VITE_SUPABASE_URL="https://mission-test.supabase.co"
$env:VITE_SUPABASE_PUBLISHABLE_KEY="sb_publishable_test_only"
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

두 번째 PowerShell (first2 프로젝트 폴더에서):

```powershell
py -m pip install playwright
py -m playwright install chromium
py tests/browser_test.py
```

테스트 전용 주소는 테스트 코드가 모든 요청을 모의 처리하며 실제 DB에 연결하지 않습니다. 종료 후 테스트용 PowerShell을 닫고 실제 .env 설정으로 개발 서버를 다시 시작합니다.

## 실제 원격 서비스 수동 검증 (2026-12-19~20, 한국 시간)

환경: Windows PC, PowerShell, VS Code, Vite v7.3.1, Chrome, Supabase 프로젝트 first2-study-log, GitHub Pages.

아래 결과는 사용자가 직접 실행한 결과와 대화에서 제공한 화면 및 보고를 근거로 기록했습니다. 원본 화면에는 개인 정보나 설정 값이 포함될 수 있으므로 새 증빙 이미지는 공개 저장소에 업로드하지 않았습니다.

| 항목 | 결과 및 근거 |
|---|---|
| 로컬 실행 | PASS — Vite ready, http://localhost:5173/ 홈 화면 표시 |
| 원격 DB 생성 | PASS — SQL Editor "Success. No rows returned", Table Editor study_items 확인 |
| 인증 설정 | PASS — 익명 로그인 활성화, 게스트 로그인 및 목록 화면 표시 확인 |
| Create | PASS — 로컬에서 학습 기록 등록 후 전체 기록 1건 표시 |
| Read | PASS — 로컬 등록 기록 목록 및 상세 이동에 따른 수정 과정 확인 |
| Update | PASS — 상태를 계획에서 완료로 변경, 완료 1건 표시 |
| Delete | PASS — 기록 삭제 성공(사용자 보고) |
| GitHub Pages 설정 및 자동 배포 | PASS — 두 repository secret 등록 이름 확인, Source GitHub Actions 저장 및 실행 #2 녹색 성공(1분 1초) |
| 공개 URL 접속 | PASS — https://kksdooly9-cell.github.io/first2-webpage/ 홈 화면 표시 |
| 공개 URL CRUD | PASS — 사용자 등록·수정·삭제 성공 보고. 완료 기록 1개가 목록에 표시된 캡처 확인 |

### 문제 해결 기록

- Windows 폴더 쓰기 권한 거부: first2 폴더 권한 문제를 해결한 후 git clone 성공.
- Node/npm 명령 미인식: Node.js 설치·터미널 재실행 후 버전 확인.
- 초기 Actions 배포 실패: Supabase 공개용 설정 값 및 GitHub Pages Source 설정 후 재실행 성공.
- .env의 URL 예시 값 수정 및 Vite 재실행 후 게스트 로그인·실제 저장 확인.

### 추가 검증 및 운영 보완 사항

- 별도 브라우저 프로필/계정의 다른 사용자 기록 접근 차단 실증(RLS 정책은 적용 완료).
- 이메일 가입 및 확인 링크, 공개 URL의 네트워크 실패 상황 별도 검증. 상세 새로고침은 2026-12-21 추가 검증을 완료했다.
- 공개 운영 전 익명 계정 생성 남용 방지(CAPTCHA 등) 및 사용량 모니터링.

위 미확인 사항은 PASS로 집계하지 않습니다. 기존 자동·모의 API 테스트 결과와 실제 사용자 환경 테스트를 구분합니다.

## 실제 배포 환경 재검증 (2026-12-21, 한국 시간) — 평가 항목 #5

평가 결과 FAIL 사유는 실제 배포 사이트 CRUD 실행 증빙 부족이었다. 공개 배포 사이트에 직접 접속하여 게스트로 테스트 기록 한 건을 생성하고 검증 후 삭제했다. 모의 API와 구분되는 [실제 실행 로그 및 캡처 5장](deployed-crud-2026-12-21.md)을 추가했다.

| 항목 | 결과 및 근거 |
|---|---|
| 배포 홈·게스트 로그인 | PASS — /#/items 진입, '로그인되었습니다.' 및 빈 목록 확인 |
| Create | PASS — [등록 후 생성 상세 화면](first2-crud-01-create.jpg) |
| Read | PASS — [목록 조회 1건](first2-crud-02-read.jpg), 카드 제목 클릭 후 동일 ID 상세 확인 |
| Update | PASS — [수정 후 제목·내용·완료 상태](first2-crud-03-update.jpg) |
| 실제 상세 URL 새로고침 | PASS — 변경된 제목·내용·완료 상태 유지 확인 |
| Delete | PASS — [확인 패널](first2-crud-04-delete-confirm.jpg), [삭제 후 목록 0건](first2-crud-05-deleted.jpg) |
| 미리보기, 로딩, 입력 잠금 | PASS — 입력값 실시간 반영, 저장 중 비활성화, 조회 중 로딩 확인 |
| 자동 테스트 (Node.js 24, 검증 환경) | PASS — npm test: 테스트 5개, 성공 5개, 실패 0개 |
| production build | PASS — npm run build: Vite 7.3.1, 88 modules transformed, build 완료 |

실제 배포 브라우저 검증과 소스의 자동 테스트·설정 없는 로컬 production build는 별개다. 배포 사이트 데이터 유지·삭제 결과는 화면에서 확인했고 DB 관리 콘솔의 직접 조회는 실시하지 않았다. 기존 앱 코드와 .env, 인증/RLS 설정은 변경하지 않는다. 다른 계정의 접근 차단, 이메일 가입 및 실제 네트워크 실패는 미검증으로 남긴다.

## 공개 배포 환경 추가 재검증 (2026-12-23, 15:08~15:11 KST) — 평가 항목 #5 및 #4

- 공개 URL: https://kksdooly9-cell.github.io/first2-webpage/
- 실제 UI, 기존 인증 세션, 테스트 기록 한 건만 생성/삭제. 모의 API 아님.
- 배포 버전 2389ccb, [Actions 성공 기록](https://github.com/kksdooly9-cell/first2-webpage/actions/runs/50732730103).
- [실제 실행 로그·캡처 12장](deployed-crud-2026-12-23.md), [실제 URL·시각·SHA-256](first2-crud-2026-12-23-capture-metadata.json).

| 항목 | 관찰 결과 |
|---|---|
| #4 필수값 오류 및 초점 | PASS — 빈 폼에서 title, 제목 입력 후 재제출 시 content 포커스, 각 오류 문구 확인 |
| Create | PASS — 저장 중 비활성화 후 새 UUID 상세, 진행 중 상태 표시 |
| Read | PASS — 목록 1건, 카드에서 동일 UUID 상세 조회 |
| Update | PASS — 수정 폼 기존값, 제목·내용·완료 상태 변경 및 상세 새로고침 유지 |
| Delete | PASS — 확인 패널 → 성공 알림 → 목록 0건, 새로고침 후에도 0건 |

이번 검증은 기존 기능 변경 없이 공개 사이트의 실제 동작과 증빙을 보완한 것이다. 12월 21일의 자동 테스트/빌드 결과와 구분하며, 이번 날짜에 자동 테스트를 재실행했다고 표시하지 않는다. 별도 DB 콘솔 조회와 신규 인증, 적대적 RLS/네트워크 테스트는 수행하지 않았다.
