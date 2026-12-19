# 하루공부 (Study Log) — 선택미션 2

**작성자:** 강관식 · **GitHub:** kksdooly9-cell  
**과제:** 버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기  
**서비스:** 학습 기록을 등록, 조회, 수정, 삭제하는 React SPA

- 소스 저장소: https://github.com/kksdooly9-cell/first2-webpage
- 실제 배포 URL: https://kksdooly9-cell.github.io/first2-webpage/
- 로컬 실행 주소: http://localhost:5173/
- **완료 상태 (2026-12-20):** 소스 구현, Supabase 실제 프로젝트 연결, 로컬 CRUD 및 GitHub Pages 공개 배포·CRUD 수동 검증 완료(사용자 실행 결과 및 화면 확인). 모의 테스트와 실제 원격 DB 테스트를 구분하며 추가 검증 항목은 아래 체크리스트에 표시합니다.

## 1. 미션 소개

React의 컴포넌트, 상태(state), 이벤트, 라우팅, 비동기 처리 학습을 위해 학습 기록 서비스를 구현했습니다. 사용자가 버튼을 클릭하면 전체 페이지를 다시 내려받는 대신 React Router가 화면을 바꾸며, CSS 전환 효과를 적용했습니다. 데이터는 브라우저의 임시 배열이나 localStorage에 보관하지 않고 Supabase의 study_items 테이블로 요청합니다. (Supabase Auth는 브라우저에 세션을 저장할 수 있습니다.)

## 2. 최종 결과물과 실행 방법

### A. Windows 폴더에 저장 (처음 1회)

PowerShell에서 아래를 실행합니다. 기존 first2 폴더에 다른 파일이 있는 경우 덮어쓰지 말고 먼저 백업하세요. Git과 Node.js가 설치되어 있어야 합니다.

```powershell
cd C:\Users\kang
git clone https://github.com/kksdooly9-cell/first2-webpage.git first2
cd first2
node -v
npm.cmd -v
npm.cmd ci
```

Node.js 22 LTS 권장 (최소 20.19 이상). 설치: https://nodejs.org/  
이미 first2가 이 저장소의 깃 복제본이면 새로 clone하지 않고 `cd C:\Users\kang\first2` 후 `git pull --ff-only origin main`을 실행합니다.

### B. Supabase 설정 전 화면 확인

```powershell
npm.cmd run dev
```

브라우저에서 http://localhost:5173/ 을 엽니다. 홈과 사용 안내는 볼 수 있으며, 연결이 안 된 경우 기록 화면은 연결 안내를 표시합니다. 실제 입력·조회 기능은 다음 설정 후 사용합니다. 서버 종료: Ctrl+C.

### C. Supabase 실제 데이터베이스 연결

1. https://supabase.com/dashboard 에 로그인합니다. GitHub 계정 또는 이메일 계정 사용 가능. New project로 새 프로젝트(예: first2-study-log)를 생성하고 데이터베이스 비밀번호를 안전하게 보관합니다. 학습용으로 Free 요금제를 선택할 수 있는지 화면에서 확인하세요.
2. 프로젝트의 SQL Editor에서 New query를 열고 이 저장소의 `supabase/schema.sql` 전체를 붙여넣은 후 Run을 누릅니다. Table Editor에서 study_items 테이블이 생겼는지 확인합니다.
3. Authentication의 Sign In / Providers 설정에서 Email을 사용 가능하게 하고, Anonymous sign-ins(익명 로그인)를 활성화합니다. 익명 로그인은 평가용 게스트 체험에 사용됩니다. 계정을 오래 사용하려면 이메일 계정을 권장합니다. 공개 운영에서는 익명 가입 남용 방지를 위한 CAPTCHA 등 추가 보호가 필요합니다.
4. 대시보드의 Connect 또는 Project Settings > API Keys에서 Project URL 및 publishable key(공개용 키, sb_publishable_… 또는 기존 anon 키)를 확인합니다. **secret key, service_role 키, 데이터베이스 비밀번호는 절대 프론트엔드에 쓰지 않습니다.**
5. PowerShell에서 아래를 입력하고 메모장에서 두 값을 실제 프로젝트 정보로 바꾼 뒤 저장합니다.

```powershell
cd C:\Users\kang\first2
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

```dotenv
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR-PUBLISHABLE-KEY
```

6. 기존 개발 서버를 Ctrl+C로 종료한 뒤 `npm.cmd run dev`로 다시 실행합니다. 로그인 화면에서 게스트로 시작하기를 누르고 새 기록 등록 → 상세 → 수정 → 목록 → 삭제를 확인합니다.
7. Table Editor에 해당 기록이 생기고 수정·삭제되는지 확인합니다. 별도 브라우저 프로필에서 새 게스트로 로그인하여 다른 사용자의 데이터가 조회되지 않는지도 점검합니다.
8. 이메일 가입 확인을 사용한다면 Authentication > URL Configuration에 배포 후 사이트 URL을 등록하고, 개발 주소 `http://localhost:5173/`도 필요한 경우 Redirect URLs에 추가하세요.

공식 도움말: [Supabase 익명 로그인](https://supabase.com/docs/guides/auth/auth-anonymous), [API Keys](https://supabase.com/docs/guides/api/api-keys)

### D. GitHub Pages 배포 (설정 후)

1. GitHub 저장소의 **Settings → Secrets and variables → Actions → New repository secret**에서 아래 2개 이름을 각각 만들고 실제 프로젝트의 공개용 URL과 키를 등록합니다.
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_PUBLISHABLE_KEY
2. **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택합니다.
3. Actions 탭 → **Build and deploy GitHub Pages** → **Run workflow**에서 main을 선택하고 실행합니다. 초기 자동 실행은 설정 전에는 실패할 수 있습니다. 설정 뒤 실행 결과가 초록색인지 확인합니다.
4. 배포 URL: https://kksdooly9-cell.github.io/first2-webpage/ (2026-12-20 배포 및 사용자 접속 확인).
5. 배포 환경에서 신규 등록·조회·수정·삭제 및 페이지 새로고침을 모두 검사합니다.

HashRouter를 사용하므로 목록은 `/#/items`, 상세는 `/#/items/실제UUID` 형태입니다. 서버의 별도 SPA 리라이트 설정 없이 GitHub Pages에서 직접 접근하고 새로고침할 수 있습니다. Vite의 base는 './'로 지정했습니다.

공식 도움말: [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### E. 빌드/테스트 명령

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run preview
git status
```

## 3. 과제 목표와 핵심 개념 (평가 예상 질문)

| 평가 문항 | 답변 |
|---|---|
| 컴포넌트가 필요한 이유와 분리 기준은? | 반복되는 UI를 Button, Field, Card, Loading 등으로 분리해 재사용합니다. pages는 라우트와 데이터 연결, components는 UI 표현, hooks는 비동기 상태, lib는 검증/DB 접근으로 책임을 분리했습니다. |
| props와 state의 차이? | props는 부모가 자식에게 전달하는 읽기 전용 입력입니다. state는 컴포넌트가 소유하고 변경 가능한 상태입니다. ItemForm은 입력·오류·제출 상태를 갖고, onSave prop으로 부모 페이지에 값을 전달합니다. 전체 로그인 상태와 알림은 Context에 둡니다. |
| useEffect는 언제 동작하는가? | 렌더링이 커밋된 뒤 의존성 변경 시 실행됩니다. useRemote는 loader와 retry 시도를 의존성으로 사용합니다. 상세 ID 변경 시 useCallback으로 loader가 바뀌고 다시 조회합니다. cleanup의 active 플래그로 오래된 응답을 무시합니다. 개발 StrictMode에서는 effect 검증을 위해 재실행될 수 있습니다. |
| 비동기 상태 처리 방법은? | 조회는 Loading → 데이터/EmptyState/ErrorState, 제출은 submitting=true → 버튼 비활성화 → 성공 알림과 이동 또는 오류 표시입니다. 재시도 버튼이 다시 조회합니다. |
| 기능의 전체 흐름? | 기록 목록 카드 클릭 → 상세 라우트 및 ID 확보 → useItemDetail 실행 → Supabase 조회 → 상태 갱신 → 상세 UI 렌더링. 수정은 controlled input → submit → 검증 → DB 업데이트 → 성공 알림 → 상세 재조회입니다. |

## 4. 기능 요구 사항 및 설계

### 기술 선택 이유

| 기술 | 선택 이유 |
|---|---|
| React 18 | 상태/이벤트에 따라 선언적으로 화면 구성; 미션 필수 |
| Vite 7 | 빠른 개발 서버와 정적 빌드 |
| React Router 6 HashRouter | 최소 5개 이상 라우트와 파라미터 처리; Pages에서 새로고침 가능 |
| Supabase JS | 직접 서버를 개발하지 않고 원격 PostgreSQL CRUD, Auth 처리 |
| JavaScript + CSS | 초보자가 React 코드와 스타일을 분리해 학습하기 쉬움 |
| GitHub Actions/Pages | GitHub 저장소에서 정적 SPA 빌드와 배포 자동화 |

### 라우트 구성 (정상 8개 + 404)

| 라우트 | 화면·기능 |
|---|---|
| / | 홈 및 서비스 소개 |
| /login | 이메일 로그인/가입 및 게스트 로그인 |
| /items | 기록 목록, 검색 및 상태/분야 필터 |
| /items/new | 기록 등록, 유효성 검증, 실시간 미리보기 |
| /items/:id | 특정 기록 조회, 삭제 |
| /items/:id/edit | 특정 기록 수정 |
| /profile | 내 계정 및 로그아웃 |
| /guide | 사용 방법 및 연결 안내 |
| * | 404 Not Found |

items, profile 라우트는 RequireAuth로 보호합니다.

### 재사용 컴포넌트 (props 기반)

| 컴포넌트 | 주요 props |
|---|---|
| Button | children, variant, disabled, onClick |
| ActionLink | to, variant, children |
| Field | label, name, error, hint, children |
| PageHeading | title, description, eyebrow, action |
| Loading | message |
| ErrorState | error, onRetry, title |
| EmptyState | title, description, action |
| StatusBadge | status |
| Card | children, className |
| ItemCard | item |
| ItemForm | item, onSave, cancelTo, submitLabel |
| NavItem | to, children |

### 소스 구조 및 데이터 흐름

```text
first2/
  .github/workflows/pages.yml   # 배포
  .env.example                 # 공개용 환경 변수 예시
  index.html
  package.json, package-lock.json
  vite.config.js
  src/
    main.jsx, App.jsx, styles.css
    pages/                     # 8개 라우트 + 404
    components/                # 공통 UI, 레이아웃, 폼
    hooks/useItems.js          # 조회/재조회 및 비동기 상태
    lib/items.js               # Supabase CRUD
    lib/supabase.js            # 연결 설정/오류 메시지
    lib/validation.js          # 입력 검증/정규화
    context/                   # Auth 및 알림 전역 상태
  supabase/schema.sql          # 테이블/RLS 정책
  tests/                      # 유효성/브라우저 모의 API 테스트
  logs/                       # 실제 테스트 결과
```

데이터 흐름: 클릭/입력 → React state → 렌더링 → 필요 시 Supabase 요청 → 응답 → React state 갱신 → 재렌더링.

- 목록/상세: select + route param, 없으면 빈 상태.
- 등록: insert → 생성된 ID 상세로 이동.
- 수정: update → 상세 재조회.
- 삭제: 확인 → delete → 목록 재조회.
- 입력값 유효성: 제목 1~80자, 내용 1~1000자, 분류/상태 허용값. 공백만 입력 불가.
- 네트워크 실패, 권한 오류, 테이블 누락 등은 화면에 표현합니다.
- 폼 입력 변경 → 미리보기 즉시 변경, 필터 변경 → 목록 변경, 저장·삭제 완료 → 알림/화면 변경, 삭제 클릭 → 확인 패널 변경 등 3곳 이상 상태→렌더링 사례를 구현했습니다.

## 5. 보너스 과제

1. Context API: 로그인 상태(AuthContext), 성공 알림(NoticeContext).
2. 메모이제이션: useMemo로 목록 필터 결과 계산, useCallback으로 상세 조회 함수를 ID에 따라 안정화.
3. 인증: Supabase Auth의 이메일 방식/게스트 로그인 및 RequireAuth 보호 라우트 구현. RLS를 통해 로그인한 사용자 본인 기록만 사용 가능. 실제 게스트 인증 및 본인 기록 CRUD 검증 완료. 이메일 가입·로그인 및 다른 사용자 기록 접근 차단 실증은 추가 검증 필요.

## 6. 개발 환경

React 18.3.1, Vite 7, React Router 6, Supabase JS 2, Node.js 20.19+/22 권장, JavaScript, CSS. 실제 사용자 환경: Windows PowerShell, VS Code, Node.js v22.24.0, npm 10.9.9, Vite v7.3.1.

## 7. 제약 사항 및 보안

- 백엔드는 Supabase 원격 데이터베이스로만 동작합니다. 설정이 없으면 성공으로 가장하지 않습니다.
- .env 및 .env.*는 .gitignore로 제외합니다. .env.example만 버전 관리합니다.
- Vite의 VITE_ 환경변수는 빌드 결과에 포함되는 공개용 설정입니다. **publishable/anon 키만** 사용하고 secret/service_role 키나 DB 비밀번호는 사용하지 않습니다.
- RLS 정책이 소유권을 제한합니다. SQL 설정 후 실제 사용자 분리 검증이 필요합니다.
- 게스트 세션은 로그아웃, 브라우저 데이터 삭제, 기기 변경 후 재사용하기 어렵습니다.
- CSS 반응형, reduced-motion 지원, 키보드 포커스와 필드 오류 접근성을 적용했습니다.

## 8. 결과 예시 및 제출 전 체크리스트

- [x] 홈과 페이지 이동 전환, 404 화면 구현
- [x] 목록 카드와 상세·등록·수정 페이지 구현
- [x] 필수값 검사, 미리보기, 저장 중 상태 및 알림 구현
- [x] 로딩·오류·빈 상태 컴포넌트 구현
- [x] Supabase 연결 코드 및 SQL 작성
- [x] 유효성 자동 테스트 및 프로덕션 빌드 (logs/test-results.md)
- [x] 모의 API 브라우저 CRUD/라우팅/폼/오류/인증 테스트 (실제 Supabase 검증 아님)
- [x] 실제 Supabase 프로젝트 연결 (first2-study-log, study_items 생성 및 RLS 정책 적용)
- [x] 실제 DB 등록/조회/수정/삭제 (사용자 PC에서 게스트 계정으로 수동 검증)
- [x] GitHub Pages 배포 및 공개 URL 접속·CRUD (사용자 수동 검증, 2026-12-20)
- [ ] 별도 계정 간 RLS 접근 차단 실증, 이메일 가입/로그인, 공개 운영용 CAPTCHA, 배포 환경의 새로고침 및 실패 상황 추가 검증

### 최종 실행 결과 (2026-12-19~20, 한국 시간)

| 항목 | 결과 |
|---|---|
| Windows 로컬 실행 | Vite 7.3.1 정상 기동, 홈 표시 |
| 원격 DB 준비 | SQL Editor 성공, Table Editor에서 study_items 확인 |
| 실제 인증 및 CRUD | 게스트 로그인, 등록/목록 조회/수정/삭제 정상 (사용자 실행 확인) |
| GitHub Pages | Actions 실행 #2 성공(1분 1초), 공개 홈 화면 확인 |
| 공개 사이트 CRUD | 게스트 로그인 및 등록/수정/삭제 성공(사용자 보고); 완료 기록 1건 표시 화면 확인 |

테스트 기록과 검증 범위: [logs/test-results.md](logs/test-results.md). 기존 자동·모의 API 테스트와 실제 서비스 수동 확인을 구분하고, 확인되지 않은 항목은 완료로 표시하지 않습니다.
