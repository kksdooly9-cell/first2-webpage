# 선택미션 2 테스트 결과

- 수행일: 2026-12-19
- 환경: Linux 검증 환경, Node.js 24, React 18, Vite 7, Chromium Headless, Python Playwright
- 브라우저 테스트는 Supabase API 요청을 가로채는 모의 원격 응답을 사용했습니다. 실제 원격 프로젝트·Auth·RLS·배포 성공을 검증한 결과가 아닙니다.
- 실제 프로젝트 미생성 상태이므로 배포 주소와 실DB 검증은 보류입니다.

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

## 실제 원격 서비스의 제출 전 필수 확인 (미수행)

- Supabase 실제 프로젝트 생성, schema.sql 실행, 익명/이메일 인증 설정
- 로컬에서 실제 CRUD 및 데이터 영속성 확인, 별도 사용자 RLS 접근 검증
- GitHub Pages의 환경변수·배포 설정, Actions 성공 확인
- 외부 URL에서 전체 CRUD, 새로고침, 에러 상태 확인

실제 환경 검증 결과로 이 문서를 갱신한 후 제출합니다.
