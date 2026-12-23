# 하루공부 (Study Log) — 선택미션 2

**작성자:** 강관식 · **GitHub:** kksdooly9-cell  
**과제:** 버튼 누르면 화면이 스르륵 바뀌는 요즘 웹사이트 만들기  
**서비스:** 학습 기록을 등록, 조회, 수정, 삭제하는 React SPA

- 소스 저장소: https://github.com/kksdooly9-cell/first2-webpage
- 실제 배포 URL: https://kksdooly9-cell.github.io/first2-webpage/
- 로컬 실행 주소: http://localhost:5173/
- **완료 상태 (2026-12-23):** 기존 React/Supabase 기능 및 GitHub Pages 배포 유지. 실제 공개 URL에서 CRUD 재검증 완료(등록 전 0건 → 등록·조회 1건 → 수정 완료 → 삭제 및 새로고침 후 0건).
- **평가 항목 #5 재제출 증빙:** [2026-12-23 실제 실행 로그 및 캡처 12장](logs/deployed-crud-2026-12-23.md) · [캡처 URL/시간/해시 메타데이터](logs/first2-crud-2026-12-23-capture-metadata.json) · [전체 테스트 결과](logs/test-results.md)
- [2026-12-21 기존 실행 증빙 5장](logs/deployed-crud-2026-12-21.md)도 보존한다.

## 평가 항목 #5 — 실제 공개 사이트 CRUD 실행 증거 (재평가용)

**검증 결과: CRUD 4/4 성공 (2026-12-23 15:08~15:11 KST).** 공개 URL에서 실제 브라우저 UI로 수행했으며 모의 API 캡처가 아니다. 검증 당시 [배포 성공 기록](https://github.com/kksdooly9-cell/first2-webpage/actions/runs/50732730103). 기존 기록은 손대지 않고 테스트 기록 1건만 생성·수정·삭제했다.

| 구분 | 실행 결과 | 실제 화면 (GitHub 파일) |
|---|---|---|
| Create 등록 | 저장 완료, 신규 기록 상세 표시 | [등록 폼](logs/first2-crud-2026-12-23-03-create-form.jpg) · [등록 성공](logs/first2-crud-2026-12-23-04-create-success.jpg) |
| Read 조회 | 목록 전체 1건, 카드 및 동일 ID 상세 조회 | [목록 조회](logs/first2-crud-2026-12-23-05-read-list-confirmed.jpg) |
| Update 수정 | 동일 ID에서 제목·내용 변경, 상태 완료; 새로고침 후 유지 | [수정 폼](logs/first2-crud-2026-12-23-06-update-form.jpg) · [수정 완료](logs/first2-crud-2026-12-23-07-update-success.jpg) · [새로고침](logs/first2-crud-2026-12-23-08-reload-persisted.jpg) |
| Delete 삭제 | 삭제 확인, 성공 알림, 목록 0건; 새로고침 후에도 0건 | [삭제 확인](logs/first2-crud-2026-12-23-09-delete-confirm.jpg) · [삭제 결과](logs/first2-crud-2026-12-23-10-delete-list.jpg) · [새로고침](logs/first2-crud-2026-12-23-11-delete-reload.jpg) |

| Create 등록 완료 | Read 목록 조회 |
|---|---|
| ![Create 등록 성공](logs/first2-crud-2026-12-23-04-create-success.jpg) | ![Read 목록 1건](logs/first2-crud-2026-12-23-05-read-list-confirmed.jpg) |

| Update 수정 완료 | Delete 삭제 완료 |
|---|---|
| ![Update 완료](logs/first2-crud-2026-12-23-07-update-success.jpg) | ![Delete 목록 0건](logs/first2-crud-2026-12-23-10-delete-list.jpg) |

**[실제 실행 로그 + 전체 캡처 보기](logs/deployed-crud-2026-12-23.md)**. 공개 URL, 촬영 시각, 테스트 기록 ID, 단계별 화면 문구, 수정/삭제 후 새로고침 결과를 기록했다. 재평가 기관의 공식 결과는 별도 확인이 필요하다.


## 평가 결과 보완 (2026-12-21 및 2026-12-23)

기존 평가 16개 항목 중 15개는 PASS, #5는 배포 사이트의 CRUD 실행 증빙 부족으로 FAIL이었다. 기능이 작동하지 않았다는 판정은 아니므로 기존 앱의 기능을 유지하고, 공개 배포 사이트에서 CRUD를 직접 재검증한 결과와 코드 위치를 아래에 보완한다. 재평가 기관의 최종 판정은 별도로 확인해야 한다.

| 평가 항목 | 보완 위치 |
|---|---|
| #1 라우트 접근 조건 / #2 CRUD 화면별 책임 | [라우트 구성](#라우트-구성-정상-8개--404), CRUD 화면 매핑 |
| #3, #9 공통 상태 UI / #8 재사용 컴포넌트 | 공통 상태 UI 비교 및 사용 위치, 재사용 컴포넌트 분리 기준 |
| #4 폼 검증·제출 상태 | 폼 검증과 비동기 제출 순서 및 [실제 포커스 이동 화면](logs/deployed-crud-2026-12-23.md#2-실제-실행-로그) |
| #5 실제 배포 실행 근거 | [12월 23일 실행 로그 및 실제 캡처 12장](logs/deployed-crud-2026-12-23.md), README 상단 직접 첨부, 8. 결과 예시 |
| #6, #10 커스텀 훅과 재조회 / #12 useEffect | 커스텀 훅과 의존성·재조회 |
| #7 폴더별 역할 / #11 props·state | 소스 구조, 상태 소유 및 전달 경로 |
| #13 비동기 흐름 / #14 이벤트와 렌더링 / #15 라우팅 | 조회·제출 상태 전이, 상태→렌더링 사례, 상세 화면 흐름 |
| #16 기술 선택 이유·연동 난점 | 기술 선택 이유, 설정 및 연동 과정의 난점 |

## 1. 미션 소개

React의 컴포넌트, 상태(state), 이벤트, 라우팅, 비동기 처리 학습을 위해 학습 기록 서비스를 구현했다. 사용자가 버튼을 클릭하면 전체 페이지를 다시 내려받는 대신 React Router가 화면을 바꾸며, CSS 전환 효과를 적용했다. 데이터는 브라우저의 임시 배열이나 localStorage에 보관하지 않고 Supabase의 study_items 테이블로 요청한다. (Supabase Auth는 브라우저에 세션을 저장할 수 있다.)

## 2. 최종 결과물과 실행 방법

### A. Windows 폴더에 저장 (처음 1회)

PowerShell에서 아래를 실행한다. 기존 first2 폴더에 다른 파일이 있는 경우 덮어쓰지 말고 먼저 백업한다. Git과 Node.js가 설치되어 있어야 한다.

```powershell
cd C:\Users\kang
git clone https://github.com/kksdooly9-cell/first2-webpage.git first2
cd first2
node -v
npm.cmd -v
npm.cmd ci
```

Node.js 22 LTS 권장 (최소 20.19 이상). 설치: https://nodejs.org/  
이미 first2가 이 저장소의 깃 복제본이면 새로 clone하지 않고 `cd C:\Users\kang\first2` 후 `git pull --ff-only origin main`을 실행한다.

### B. Supabase 설정 전 화면 확인

```powershell
npm.cmd run dev
```

브라우저에서 http://localhost:5173/ 을 연다. 홈과 사용 안내는 볼 수 있으며, 연결이 안 된 경우 기록 화면은 연결 안내를 표시한다. 실제 입력·조회 기능은 다음 설정 후 사용한다. 서버 종료: Ctrl+C.

### C. Supabase 실제 데이터베이스 연결

1. https://supabase.com/dashboard 에 로그인한다. GitHub 계정 또는 이메일 계정 사용 가능. New project로 새 프로젝트(예: first2-study-log)를 생성하고 데이터베이스 비밀번호를 안전하게 보관한다. 학습용으로 Free 요금제를 선택할 수 있는지 화면에서 확인한다.
2. 프로젝트의 SQL Editor에서 New query를 열고 이 저장소의 `supabase/schema.sql` 전체를 붙여넣은 후 Run을 누른다. Table Editor에서 study_items 테이블이 생겼는지 확인한다.
3. Authentication의 Sign In / Providers 설정에서 Email을 사용 가능하게 하고, Anonymous sign-ins(익명 로그인)를 활성화한다. 익명 로그인은 평가용 게스트 체험에 사용된다. 계정을 오래 사용하려면 이메일 계정을 권장한다. 공개 운영에서는 익명 가입 남용 방지를 위한 CAPTCHA 등 추가 보호가 필요하다.
4. 대시보드의 Connect 또는 Project Settings > API Keys에서 Project URL 및 publishable key(공개용 키, sb_publishable_… 또는 기존 anon 키)를 확인한다. **secret key, service_role 키, 데이터베이스 비밀번호는 절대 프론트엔드에 쓰지 않는다.**
5. PowerShell에서 아래를 입력하고 메모장에서 두 값을 실제 프로젝트 정보로 바꾼 뒤 저장한다.

```powershell
cd C:\Users\kang\first2
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

```dotenv
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR-PUBLISHABLE-KEY
```

6. 기존 개발 서버를 Ctrl+C로 종료한 뒤 `npm.cmd run dev`로 다시 실행한다. 로그인 화면에서 게스트로 시작하기를 누르고 새 기록 등록 → 상세 → 수정 → 목록 → 삭제를 확인한다.
7. Table Editor에 해당 기록이 생기고 수정·삭제되는지 확인한다. 별도 브라우저 프로필에서 새 게스트로 로그인하여 다른 사용자의 데이터가 조회되지 않는지도 점검한다.
8. 이메일 가입 확인을 사용한다면 Authentication > URL Configuration에 배포 후 사이트 URL을 등록하고, 개발 주소 `http://localhost:5173/`도 필요한 경우 Redirect URLs에 추가한다.

공식 도움말: [Supabase 익명 로그인](https://supabase.com/docs/guides/auth/auth-anonymous), [API Keys](https://supabase.com/docs/guides/api/api-keys)

### D. GitHub Pages 배포 (설정 후)

1. GitHub 저장소의 **Settings → Secrets and variables → Actions → New repository secret**에서 아래 2개 이름을 각각 만들고 실제 프로젝트의 공개용 URL과 키를 등록한다.
   - VITE_SUPABASE_URL
   - VITE_SUPABASE_PUBLISHABLE_KEY
2. **Settings → Pages → Build and deployment → Source**에서 **GitHub Actions**를 선택한다.
3. Actions 탭 → **Build and deploy GitHub Pages** → **Run workflow**에서 main을 선택하고 실행한다. 초기 자동 실행은 설정 전에는 실패할 수 있다. 설정 뒤 실행 결과가 초록색인지 확인한다.
4. 배포 URL: https://kksdooly9-cell.github.io/first2-webpage/ (2026-12-20 배포 및 사용자 접속 확인, 2026-12-21 공개 사이트 직접 CRUD 재검증).
5. 배포 환경에서 신규 등록·조회·수정·삭제 및 페이지 새로고침을 모두 검사한다.

HashRouter를 사용하므로 목록은 `/#/items`, 상세는 `/#/items/실제UUID` 형태다. 서버의 별도 SPA 리라이트 설정 없이 GitHub Pages에서 직접 접근하고 새로고침할 수 있다. Vite의 base는 './'로 지정했다.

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
| 컴포넌트가 필요한 이유와 분리 기준은? | 반복되는 UI를 Button, Field, Card, Loading 등으로 분리해 재사용한다. pages는 라우트와 데이터 연결, components는 UI 표현, hooks는 비동기 상태, lib는 검증/DB 접근으로 책임을 분리했다. |
| props와 state의 차이? | props는 부모가 자식에게 전달하는 읽기 전용 입력이다. state는 컴포넌트가 소유하고 변경 가능한 상태다. ItemForm은 입력·오류·제출 상태를 갖고, onSave prop으로 부모 페이지에 값을 전달한다. 전체 로그인 상태와 알림은 Context에 둔다. |
| useEffect는 언제 동작하는가? | 렌더링이 커밋된 뒤 의존성 변경 시 실행된다. useRemote는 loader와 retry 시도를 의존성으로 사용한다. 상세 ID 변경 시 useCallback으로 loader가 바뀌고 다시 조회한다. cleanup의 active 플래그로 오래된 응답을 무시한다. 개발 StrictMode에서는 effect 검증을 위해 재실행될 수 있다. |
| 비동기 상태 처리 방법은? | 조회는 Loading → 데이터/EmptyState/ErrorState, 제출은 submitting=true → 버튼 비활성화 → 성공 알림과 이동 또는 오류 표시다. 재시도 버튼이 다시 조회한다. |
| 기능의 전체 흐름? | 기록 목록 카드 클릭 → 상세 라우트 및 ID 확보 → useItemDetail 실행 → Supabase 조회 → 상태 갱신 → 상세 UI 렌더링. 수정은 controlled input → submit → 검증 → DB 업데이트 → 성공 알림 → 상세 재조회다. |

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

### 설정 및 연동 과정의 난점 (#16)

| 연동 난점 | 해결 방법과 이유 |
|---|---|
| Supabase 프로젝트 연결 | Project URL과 공개용 publishable/anon 키를 .env에 설정한다. 연결 후 개발 서버를 재시작해야 새 설정을 읽는다. service_role/secret 키는 사용하지 않는다. |
| 인증과 테이블 연결 | 익명 로그인 활성화, schema.sql 실행 및 RLS 정책 적용으로 게스트도 로그인한 본인 기록만 접근하도록 설계했다. 별도 계정 간 접근 차단 실증은 아직 추가 검증 대상이다. |
| 로컬에서는 동작하지만 배포 환경은 별도 설정 필요 | GitHub Actions의 repository secret 이름을 Vite 변수명과 일치시키고 Pages Source를 GitHub Actions로 설정했다. 초기 배포 실패 후 설정을 수정해 재실행했다. |
| 정적 사이트의 상세 주소 새로고침 | HashRouter와 Vite base './'를 적용하여 별도 서버 리라이트 없이 동작하도록 했다. 공개 사이트에서 상세 화면 새로고침을 검증했다. |

### 라우트 구성 (정상 8개 + 404)

라우트 정의는 [src/App.jsx](src/App.jsx#L15-L31), 접근 제어는 [RequireAuth.jsx](src/components/RequireAuth.jsx#L8-L14)에 있다. 일반 라우트는 로그인 여부와 관계없이 진입할 수 있고, 보호 라우트는 Supabase 설정 및 로그인 사용자 확인을 통과해야 렌더링된다.

| 라우트 | 담당 컴포넌트 | 역할 | 접근 조건 |
|---|---|---|---|
| / | Home | 홈 및 서비스 소개 | 일반: 누구나 |
| /login | Login | 이메일 로그인/가입 및 게스트 로그인 | 일반: 미로그인 사용자, 로그인 상태이면 기록 화면으로 이동 |
| /items | Items | 기록 목록, 검색 및 상태/분야 필터 | 보호: 로그인 필요 |
| /items/new | NewItem → ItemForm | 기록 등록, 유효성 검증, 실시간 미리보기 | 보호: 로그인 필요 |
| /items/:id | ItemDetail | 특정 ID 상세 조회 및 삭제 | 보호: 로그인 및 조회 가능한 본인 기록 |
| /items/:id/edit | EditItem → ItemForm | 특정 ID 기록 조회 후 수정 | 보호: 로그인 및 수정 가능한 본인 기록 |
| /profile | Profile | 내 계정 및 로그아웃 | 보호: 로그인 필요 |
| /guide | Guide | 사용 방법 및 연결 안내 | 일반: 누구나 |
| * | NotFound | 잘못된 주소에 404 화면 표시 | 일반: 누구나 |

보호 라우트: 설정 미완료 → SetupNotice, 인증 확인 중 → Loading, 로그인하지 않음 → /login (원래 pathname을 state.from으로 전달), 로그인 확인 → Outlet으로 보호 화면을 렌더링한다. Login은 로그인 후 items 계열 원래 목적지 또는 기본 /items로 이동한다. RLS는 브라우저의 접근 제어와 별도로 서버에서 기록 소유권을 검사한다.

### CRUD 화면별 책임 (#2)

| 동작 | 화면/컴포넌트 | DB 함수 (src/lib/items.js) | 사용자 흐름 |
|---|---|---|---|
| C 등록 | /items/new · NewItem, ItemForm | createItem: insert | 새 기록 → 입력·미리보기 → 검증 → 저장 → 실제 생성 ID의 상세 화면 |
| R 목록 | /items · Items, ItemCard | getItems: select, 최신 생성순 | 목록 조회 → 검색/필터 → 카드 제목 또는 상세 보기 클릭 |
| R 상세 | /items/:id · ItemDetail | getItem: select, ID 일치 | useParams로 ID 확보 → 조회 → 제목·내용·상태 렌더링 |
| U 수정 | /items/:id/edit · EditItem, ItemForm | updateItem: update, ID 일치 | 수정하기 → 기존 값 로딩 → 수정 저장 → 동일 ID 상세 재조회 |
| D 삭제 | /items/:id · ItemDetail | deleteItem: delete, ID 일치 | 삭제 클릭 → 확인 패널 → 취소 시 유지 / 삭제 확인 시 DB 삭제 → 알림 → 목록 재조회 |

실제 DB 접근 함수는 [items.js](src/lib/items.js#L3-L14), 등록/수정 페이지는 [ItemEditor.jsx](src/pages/ItemEditor.jsx#L9-L34), 삭제 확인 및 요청은 [ItemDetail.jsx](src/pages/ItemDetail.jsx#L12-L31)에 있다. 삭제 확인 전에는 DELETE 요청을 하지 않는다.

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

분리 기준 (#8): 공통 조작(Button, ActionLink, NavItem), 공통 입력/검증 표현(Field, ItemForm), 화면 구조(PageHeading, Card, ItemCard), 비동기 상태(Loading, ErrorState, EmptyState), 진행 상태 표현(StatusBadge)으로 나눴다. 같은 UI 틀은 재사용하며 props로 메시지·내용·이동 경로·동작을 바꾼다. 위 12개 가운데 9개 공통 UI는 [ui.jsx](src/components/ui.jsx), 나머지는 [ItemCard.jsx](src/components/ItemCard.jsx), [ItemForm.jsx](src/components/ItemForm.jsx), [Layout.jsx](src/components/Layout.jsx)에 위치한다.

### 공통 상태 UI 비교 및 사용 위치 (#3, #9)

공통점: [ui.jsx](src/components/ui.jsx#L24-L32)의 공통 state-panel 틀을 사용하며, 각 상태에서 필요한 메시지와 행동을 props로 바꿔 일관된 UI를 제공한다. 페이지마다 같은 UI를 중복 구현하지 않는다.

| 컴포넌트 | 표시 조건 | 차이점·사용자 행동 | 실제 사용 위치 |
|---|---|---|---|
| Loading | 조회 또는 로그인 확인 중 | 스피너 + 진행 메시지, 완료까지 기다림 (role=status) | Items, ItemDetail, EditItem, Login, RequireAuth |
| ErrorState | 조회 실패 또는 삭제 요청 실패 | 오류 메시지 (role=alert), 조회 실패 시 retry로 다시 시도 | Items, ItemDetail(조회/삭제 오류), EditItem |
| EmptyState | 조회 성공했으나 결과 0건, 상세 없음, 또는 설정 미완료 | 오류와 구별; 첫 기록 작성, 필터 초기화, 목록으로 이동, 연결 안내 제공 | Items(0건/필터 0건), ItemDetail, EditItem, RequireAuth의 SetupNotice(Login에서도 사용) |

저장 요청 오류는 ItemForm의 requestError로 폼 안에 표시하고, 입력 검증 오류는 각 Field 가까이에 표시한다. Login/Profile의 인증 요청 오류는 해당 화면의 인라인 메시지로 표시한다.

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
  logs/                       # 모의 및 실제 테스트 결과, 배포 CRUD 캡처·로그
```

폴더별 책임과 실제 파일 예시 (#7):

| 폴더 | 역할 | 파일 예시 |
|---|---|---|
| pages | 라우트 단위 화면, 데이터와 UI 연결, CRUD 성공 후 이동 | [Items.jsx](src/pages/Items.jsx), [ItemEditor.jsx](src/pages/ItemEditor.jsx), [ItemDetail.jsx](src/pages/ItemDetail.jsx) |
| components | 여러 화면에서 재사용하는 UI, 입력·오류 표현·공통 레이아웃 | [ui.jsx](src/components/ui.jsx), [ItemForm.jsx](src/components/ItemForm.jsx), [Layout.jsx](src/components/Layout.jsx) |
| hooks | 비동기 조회 상태, 재시도, 이전 응답 정리 | [useItems.js](src/hooks/useItems.js) |
| lib | Supabase 연결·CRUD 요청 함수, 폼 검증·정규화 | [supabase.js](src/lib/supabase.js), [items.js](src/lib/items.js), [validation.js](src/lib/validation.js) |
| context | 화면 전체가 공유하는 인증과 알림 state | [AuthContext.jsx](src/context/AuthContext.jsx), [NoticeContext.jsx](src/context/NoticeContext.jsx) |
| supabase | DB 구조, 제약 조건과 소유자별 RLS 정책 | [schema.sql](supabase/schema.sql) |
| tests / logs | 테스트 코드, 모의 API 증빙, 실제 배포 검증 기록 | [validation.test.js](tests/validation.test.js), [browser_test.py](tests/browser_test.py), [test-results.md](logs/test-results.md) |

데이터 흐름: 클릭/입력 → React state → 렌더링 → 필요 시 Supabase 요청 → 응답 → React state 갱신 → 재렌더링.

- 목록/상세: select + route param, 없으면 빈 상태.
- 등록: insert → 생성된 ID 상세로 이동.
- 수정: update → 상세 재조회.
- 삭제: 확인 → delete → 목록 재조회.
- 입력값 유효성: 제목 1~80자, 내용 1~1000자, 분류/상태 허용값. 공백만 입력 불가.
- 네트워크 실패, 권한 오류, 테이블 누락 등은 화면에 표현한다.
- 폼 입력 변경 → 미리보기 즉시 변경, 필터 변경 → 목록 변경, 저장·삭제 완료 → 알림/화면 변경, 삭제 클릭 → 확인 패널 변경 등 3곳 이상 상태→렌더링 사례를 구현했다.

### 커스텀 훅과 useEffect 의존성·재조회 (#6, #10, #12)

[src/hooks/useItems.js](src/hooks/useItems.js#L5-L26)의 useRemote는 원격 조회 과정에서 data, loading, error, retry를 공통 관리한다. 서로 다른 조회 함수를 받아 중복되는 로딩/실패 처리와 cleanup을 재사용하기 위해 분리했다.

| 훅 | 호출하는 화면 | 역할·의존성 |
|---|---|---|
| useRemote(loader) | useItems와 useItemDetail 내부 | data/loading/error 상태 및 retry 함수 반환. useEffect 의존성 [loader, attempt] |
| useItems() | Items | getItems를 loader로 전달하여 전체 기록 조회(최신순) |
| useItemDetail(id) | ItemDetail, EditItem | useCallback(() => getItem(id), [id])을 loader로 전달하여 특정 기록 1개 조회 |

동작 순서: 화면 마운트·렌더링 커밋 → useEffect → loader 실행 → 응답에 따라 setResult → 재렌더링한다. useEffect는 렌더링 커밋 뒤 실행된다. 의존성이 이전과 같으면 재실행하지 않는다(개발 StrictMode의 추가 검증 실행 제외).

- 최초 마운트 시 조회한다.
- 상세 ID가 바뀌면 useCallback의 [id]에 의해 loader가 바뀌고 [loader, attempt] 의존성으로 다시 조회한다.
- 예: 일시적인 네트워크 실패 → ErrorState의 다시 시도 → retry()가 attempt를 1 증가 → useEffect 재실행 → 최신 DB 응답으로 화면 복구.
- 등록/수정 후 상세로 이동하거나 삭제 후 목록에 진입하면 Layout의 pathname key가 바뀌어 해당 화면이 다시 마운트되고 새 데이터를 조회한다.
- cleanup에서 active=false로 이전 화면에서 늦게 도착한 응답을 무시한다(요청 자체를 취소하는 것은 아니다).

### props와 state 소유 및 전달 경로 (#11)

props는 부모→자식으로 전달되는 읽기 전용 입력이다. state는 소유 컴포넌트가 관리하고 setter를 호출하면 화면이 다시 렌더링되는 값이다.

| 소유 컴포넌트 | state | props 전달 및 변경 경로 |
|---|---|---|
| ItemForm | values, errors, submitting, requestError | NewItem/EditItem → ItemForm(item, onSave, cancelTo, submitLabel). EditItem은 item={data}로 초기값 전달. ItemForm은 Field에 error·hint·children을, StatusBadge에 status를 전달한다. |
| Items | search, category, status | useItems의 data와 필터 상태로 filtered 계산 → ItemCard의 item prop으로 전달 |
| useRemote | result(data, loading, error), attempt | 페이지에서 반환값을 이용하여 Loading/ErrorState/EmptyState 또는 데이터 UI 선택 |
| ItemDetail | confirm, deleting, deleteError | 삭제 확인 패널 상태 및 버튼 비활성화, ErrorState에 오류 전달 |
| AuthProvider / NoticeProvider | session·loading·error / notice | Context를 사용하여 로그인 상태와 알림을 여러 화면에 공유 |

입력 이벤트의 흐름: ItemForm 입력 onChange → setValues → Field·미리보기 재렌더링. 제출 이벤트는 ItemForm → 부모가 넘긴 onSave(values) 콜백 → NewItem/EditItem의 save → DB 저장·라우트 이동으로 상향 전달한다. 부모가 DB 로직을 갖고 자식이 입력·검증 state를 갖는다. 코드: [ItemForm.jsx](src/components/ItemForm.jsx#L7-L51), [ItemEditor.jsx](src/pages/ItemEditor.jsx#L9-L34).

### 조회·제출 상태 전이 순서 (#4, #13)

**조회 (useRemote → 각 페이지)**

```text
라우트 진입 / retry → loading=true, data=null, error=null → Loading
  ├─ 요청 성공, 데이터 있음 → data 설정, loading=false → 목록 카드/상세/수정 폼 렌더링
  ├─ 요청 성공, 데이터 없음 → 빈 배열 또는 null, loading=false → EmptyState
  └─ 요청 실패 → error 설정, loading=false → ErrorState → retry → 다시 Loading
```

목록은 조회 결과 0건과 필터 결과 0건을 구분한다. 상세에서 조회 결과가 null이면 삭제되었거나 접근할 수 없다는 안내를 표시한다.

**등록·수정 (ItemForm → NewItem/EditItem)**

```text
저장 클릭 → preventDefault → validateItem(values) → setErrors
  ├─ 검증 실패 → Field 주변에 오류 표시 + 첫 오류 입력에 포커스 → 요청 없음, 제출 잠금 없음
  └─ 검증 통과 → requestError 초기화 → submitting=true → 입력·저장 버튼 비활성화
       ├─ 성공 → notice 알림 → navigate(생성/수정 ID 상세) → 상세 재조회 → 렌더링
       └─ 실패 → requestError 설정, '저장 실패' 화면 표시 → finally submitting=false → 재입력·재시도
```

검증: [validation.js](src/lib/validation.js#L5-L19)에서 제목/내용 trim 후 공백, 제목 80자 초과, 내용 1000자 초과, 허용되지 않은 분류/상태를 검사한다. [ItemForm.jsx](src/components/ItemForm.jsx#L18-L46)는 error·aria-invalid·aria-describedby 전달 및 첫 오류 초점 이동을 처리하고 [ui.jsx Field](src/components/ui.jsx#L11-L16)가 필드 근처 오류를 렌더링한다. 검증 통과 시에만 정규화한 값을 onSave에 전달한다. 저장 중 입력과 저장 버튼은 비활성화되며 저장 중… 문구가 표시된다.

**평가 항목 #4 추가 설명: 오류 문구 및 포커스 이동**

| 검증 항목 | 개별 오류 문구 |
|---|---|
| 빈 제목 | 제목을 입력해 주세요. |
| 제목 80자 초과 | 제목은 80자 이내로 입력해 주세요. |
| 빈 학습 내용 | 학습 내용을 입력해 주세요. |
| 내용 1,000자 초과 | 학습 내용은 1,000자 이내로 입력해 주세요. |
| 허용되지 않은 분야·상태 | 분류를 선택해 주세요. / 상태를 선택해 주세요. |

`validateItem(values)`의 반환 객체에서 첫 오류 키(`title → content → category → status`의 검증 순서)를 얻어 `document.getElementById(Object.keys(validation)[0])?.focus()`를 수행한다. 이때 DB 저장을 호출하지 않는다. 각 오류는 해당 필드 주변에 표시되며 `aria-invalid` 및 `aria-describedby`로 입력과 오류를 연결한다. onChange에서는 해당 필드 오류와 요청 오류를 지운다. 

**공개 사이트 직접 검증(2026-12-23):** 빈 제목과 내용에서 저장 클릭 → 제목·내용 두 오류 및 포커스 `title` 확인([화면](logs/first2-crud-2026-12-23-01-validation-title.jpg)). 제목을 입력하고 다시 저장 → 제목 오류 해제 및 포커스 `content` 확인([화면](logs/first2-crud-2026-12-23-02-validation-content.jpg)). 내용을 작성 후 정상 등록했다. 길이 제한과 분류/상태 오류는 소스의 검증 규칙을 설명하며 이번 공개 사이트에서 별도로 발생시킨 것은 아니다.

**삭제 (ItemDetail)**

```text
삭제 클릭 → confirm=true → 확인 패널 렌더링
  ├─ 취소 → confirm=false, deleteError 초기화 → 상세 유지
  └─ 삭제 확인 → deleting=true → DB delete
       ├─ 성공 → notice → /items 이동 → 새 목록 조회
       └─ 실패 → deleteError 설정, deleting=false → 오류 표시·재시도 가능
```

### 사용자 이벤트 → 상태 → 렌더링 변화 (#14)

| 사용자 이벤트 | 변경 상태/실행 함수 | 실제 화면 변화 | 코드 위치 |
|---|---|---|---|
| 제목·내용·분류·상태 입력 | ItemForm의 change → setValues | 글자 수, 제목, 내용, StatusBadge 미리보기 즉시 변경 | [ItemForm.jsx](src/components/ItemForm.jsx#L7-L51) |
| 검색·분류·상태 필터 변경 | Items의 setSearch/setCategory/setStatus → useMemo filtered | 기록 개수·카드 목록 또는 빈 결과 UI 변경 | [Items.jsx](src/pages/Items.jsx#L8-L22) |
| 등록/수정 저장 버튼 | ItemForm setSubmitting(true), 부모 save, NoticeProvider notice | 저장 중 버튼 → 성공 알림 → 해당 ID의 상세 화면 재조회 | [ItemForm.jsx](src/components/ItemForm.jsx#L18-L46), [ItemEditor.jsx](src/pages/ItemEditor.jsx#L13-L33), [NoticeContext.jsx](src/context/NoticeContext.jsx#L4-L14) |
| 삭제 버튼·확인 | ItemDetail setConfirm/setDeleting | 확인 패널 표시 → 삭제 중 버튼 → 성공 알림 및 목록 갱신 | [ItemDetail.jsx](src/pages/ItemDetail.jsx#L12-L31) |
| 다시 시도 버튼 | useRemote retry → setAttempt | 오류 UI → 로딩 → 데이터/빈 상태 또는 오류 UI | [useItems.js](src/hooks/useItems.js#L5-L17) |

### 상세 라우트 진입부터 렌더링까지 (#15)

1. Items에서 ItemCard의 제목 또는 상세 보기 링크를 클릭한다. ItemCard는 `/items/${item.id}`를 Link로 전달한다.
2. HashRouter가 `/items/:id`를 매칭하고 RequireAuth가 접근 조건을 확인한다. Layout이 pathname 변경에 따라 해당 Outlet을 새로 렌더링한다.
3. ItemDetail은 useParams로 id를 받고 useItemDetail(id)를 실행한다. useRemote의 useEffect가 getItem(id)를 호출한다.
4. Supabase에서 study_items의 id가 일치하는 기록을 조회한다. 응답 전에는 Loading, 성공 시 result의 data와 loading 값 갱신, 실패 시 error를 갱신한다.
5. ItemDetail이 새 state를 기준으로 제목·내용·분류·상태를 렌더링한다. 기록이 없으면 EmptyState, 실패하면 ErrorState를 표시한다.
6. 수정 후 같은 상세 주소로 이동하면 새 조회 결과가 화면에 반영된다. 삭제 후에는 목록으로 이동해 재조회한다.

코드: [ItemCard.jsx](src/components/ItemCard.jsx#L6-L12) → [App.jsx](src/App.jsx#L17-L28) → [Layout.jsx](src/components/Layout.jsx#L21-L22) → [ItemDetail.jsx](src/pages/ItemDetail.jsx#L9-L31) → [useItems.js](src/hooks/useItems.js#L5-L26) → [items.js](src/lib/items.js#L10-L14).

## 5. 보너스 과제

1. Context API: 로그인 상태(AuthContext), 성공 알림(NoticeContext).
2. 메모이제이션: useMemo로 목록 필터 결과 계산, useCallback으로 상세 조회 함수를 ID에 따라 안정화.
3. 인증: Supabase Auth의 이메일 방식/게스트 로그인 및 RequireAuth 보호 라우트 구현. RLS를 통해 로그인한 사용자 본인 기록만 사용 가능. 실제 게스트 인증 및 본인 기록 CRUD 검증 완료. 이메일 가입·로그인 및 다른 사용자 기록 접근 차단 실증은 추가 검증 필요.

## 6. 개발 환경

React 18.3.1, Vite 7, React Router 6, Supabase JS 2, Node.js 20.19+/22 권장, JavaScript, CSS. 실제 사용자 환경: Windows PowerShell, VS Code, Node.js v22.24.0, npm 10.9.9, Vite v7.3.1.

## 7. 제약 사항 및 보안

- 백엔드는 Supabase 원격 데이터베이스로만 동작한다. 설정이 없으면 성공으로 가장하지 않는다.
- .env 및 .env.*는 .gitignore로 제외한다. .env.example만 버전 관리한다.
- Vite의 VITE_ 환경변수는 빌드 결과에 포함되는 공개용 설정이다. **publishable/anon 키만** 사용하고 secret/service_role 키나 DB 비밀번호는 사용하지 않는다.
- RLS 정책이 소유권을 제한한다. SQL 설정 후 실제 사용자 분리 검증이 필요하다.
- 게스트 세션은 로그아웃, 브라우저 데이터 삭제, 기기 변경 후 재사용하기 어렵다.
- CSS 반응형, reduced-motion 지원, 키보드 포커스와 필드 오류 접근성을 적용했다.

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
- [x] 2026-12-21 유효성 자동 테스트 5/5 및 Vite production build 재검증
- [x] 실제 공개 사이트 재검증 및 등록·조회·수정·삭제 증빙 5장 보관 (2026-12-21)
- [x] 실제 공개 상세 URL 새로고침 후 수정 내용 유지 확인 (2026-12-21)
- [x] 2026-12-23 공개 URL CRUD 4/4 재검증 및 실제 캡처 12장·실행 로그·URL/시각 메타데이터 첨부
- [x] 2026-12-23 필수값 오류 문구 및 제목 → 학습 내용 포커스 이동 직접 검증
- [ ] 별도 계정 간 RLS 접근 차단 실증, 이메일 가입/로그인, 공개 운영용 CAPTCHA, 실제 배포 환경의 네트워크 실패 상황 추가 검증

### 최종 실행 결과 (2026-12-19~20, 한국 시간)

| 항목 | 결과 |
|---|---|
| Windows 로컬 실행 | Vite 7.3.1 정상 기동, 홈 표시 |
| 원격 DB 준비 | SQL Editor 성공, Table Editor에서 study_items 확인 |
| 실제 인증 및 CRUD | 게스트 로그인, 등록/목록 조회/수정/삭제 정상 (사용자 실행 확인) |
| GitHub Pages | Actions 실행 #2 성공(1분 1초), 공개 홈 화면 확인 |
| 공개 사이트 CRUD | 게스트 로그인 및 등록/수정/삭제 성공(사용자 보고); 완료 기록 1건 표시 화면 확인 |

### 평가 항목 #5: 재제출 자료 (2026-12-23)

[최신 실제 CRUD 검증 로그 및 화면 12장](logs/deployed-crud-2026-12-23.md) · [원본 촬영 시각/URL/SHA-256](logs/first2-crud-2026-12-23-capture-metadata.json). README 상단에 CRUD 4단계 화면을 직접 첨부했다. 수정과 삭제 후 새로고침까지 확인했다.

### 평가 항목 #5: 기존 실제 배포 사이트 실행 증빙 (2026-12-21)

배포 URL: https://kksdooly9-cell.github.io/first2-webpage/

공개 배포 URL에서 실제 게스트 계정으로 테스트 기록 한 건을 생성했다. 목록과 상세에서 같은 ID를 조회하고 제목·내용·상태를 수정했으며, 새로고침에서 변경 사항이 유지되는지 확인했다. 삭제 확인 후 목록이 1건에서 0건으로 바뀌었다. 기존 사용자 기록은 변경하지 않았다. 아래는 모의 API 캡처가 아닌 공개 사이트 실제 실행 화면이다.

| 검증 단계 | 관찰 결과 | 실제 캡처 |
|---|---|---|
| Create | 저장 후 생성된 ID 상세로 이동, 상태 진행 중 | [01 등록 완료](logs/first2-crud-01-create.jpg) |
| Read | 전체 기록 1건, 카드 제목/상세 보기 표시 | [02 목록 조회](logs/first2-crud-02-read.jpg) |
| Update | 동일 ID 제목·내용 변경, 상태 완료 표시 | [03 수정 완료](logs/first2-crud-03-update.jpg) |
| Delete 확인 | 삭제 전 확인 패널 표시 | [04 삭제 확인](logs/first2-crud-04-delete-confirm.jpg) |
| Delete 완료 | 목록으로 복귀, 전체 기록 0건 및 EmptyState | [05 삭제 완료](logs/first2-crud-05-deleted.jpg) |

![실제 공개 배포 사이트에서 기록 수정이 완료된 화면](logs/first2-crud-03-update.jpg)

상세 검증 과정과 각 화면: [logs/deployed-crud-2026-12-21.md](logs/deployed-crud-2026-12-21.md). 전체 테스트 기록과 검증 범위: [logs/test-results.md](logs/test-results.md). 기존 자동·모의 API 테스트와 실제 서비스 수동 확인을 구분하고, 확인되지 않은 항목은 완료로 표시하지 않는다.
