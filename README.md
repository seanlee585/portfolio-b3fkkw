# AX Engineer 포트폴리오

메인 한 페이지와 케이스 스터디 5편으로 이루어진 개인 포트폴리오 사이트입니다.
Vite + React + TypeScript, CSS Modules, react-router, GSAP ScrollTrigger, Lenis로 만들었고 GitHub Pages에 올립니다.

## 로컬에서 실행

Node 22 이상이 필요합니다.

```bash
npm install
```

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 을 엽니다.

| 명령 | 하는 일 |
| --- | --- |
| `npm run dev` | 개발 서버 (5173) |
| `npm run build` | 타입 검사 → 빌드 → `dist/404.html` 생성 |
| `npm run preview` | 빌드 결과를 4173 포트로 확인 |
| `npm run lint` | ESLint |
| `npm run typecheck` | 타입 검사만 |

## 주소

| 주소 | 화면 |
| --- | --- |
| `/` | 메인 |
| `/projects/01-naru` | 나루 NARU |
| `/projects/02-research-agent` | 리서치 보고서 작성 에이전트 |
| `/projects/03-innoing` | 뉴 이노잉 |
| `/projects/04-erp` | 사내 ERP 내재화와 운영·평가 체계 |
| `/projects/05-curation` | 해외 시장 정보 큐레이션 파이프라인 |
| `/print` | 인쇄용 묶음 (표지 1쪽 + 케이스 5쪽) |

## 문구를 고치는 곳

화면에 보이는 글은 전부 `src/content/` 에 있습니다. 컴포넌트는 건드리지 않아도 됩니다.

| 파일 | 내용 |
| --- | --- |
| `src/content/profile.ts` | 이름, 소속, 연락처, 경력, 자격, 수상, 학력, 기술 묶음 |
| `src/content/home.ts` | 메인 화면 문구 (첫 화면, 기술 띠, 소개, 수치, 일하는 방식, 연락처) |
| `src/content/cases/01-naru.tsx` ~ `05-curation.tsx` | 케이스 스터디 본문 |
| `src/content/caseLabels.ts` | 케이스 화면의 버튼·목차 라벨 |
| `src/diagrams/*.tsx` | 케이스별 구조도 (글자가 SVG 안에 있어 여기서 고칩니다) |

### 내용의 기준

- 수치는 확인된 것만 싣습니다.
- 생년월일, 주소, 전화번호, 학점은 싣지 않습니다.

### 아직 비어 있는 값

`src/content/profile.ts` 에서 `''` 로 둔 값은 화면에 나타나지 않습니다. 값을 넣으면 해당 요소가 자동으로 보입니다.

- `nameEn` — 로고(비어 있으면 `Portfolio.`), 인쇄 표지
- `github`, `linkedin` — 연락처 링크 (`https://` 로 시작하는 전체 주소)

### 확인이 필요한 문구를 표시하는 법

지금은 표시된 문구가 없습니다. 나중에 확인이 끝나지 않은 문장을 넣어야 하면 `<Draft>…</Draft>` 로 감쌉니다.
평소에는 다른 글과 똑같이 보이고, 주소 끝에 `?review=1` 을 붙이면 주황색으로 표시됩니다.

```
http://localhost:5173/?review=1
```

- 화면 위쪽 띠에 케이스별로 남은 표시 개수가 나옵니다.
- 검토 모드는 다른 페이지로 옮겨 가도 유지됩니다. 띠의 "표시 끄기" 로 끕니다.
- 문장을 확정했으면 해당 케이스 파일에서 `<Draft>…</Draft>` 태그만 지우고 안의 글은 그대로 둡니다. 구조도는 `<D>…</D>` 와 `draft` 속성을 지웁니다.
- `home.ts` 에서 `unverified: true` 로 둔 묶음(기술 띠, 기술 묶음, 일하는 방식)은 검토 모드에서 "확인 필요" 로 표시됩니다.

## 인쇄와 PDF

- 케이스 페이지에서 바로 인쇄하면 그 케이스가 A4 한 장으로 나옵니다.
- `/print` 에서 "인쇄 / PDF로 저장" 을 누르면 표지와 케이스 5편이 6쪽으로 나옵니다.
- 인쇄 창에서 여백은 "없음", "배경 그래픽" 은 켜 주세요.
- 인쇄물은 화면 테마와 관계없이 밝은 문서 형태입니다.

## 배포 (GitHub Pages)

`main` 브랜치에 올리면 `.github/workflows/deploy.yml` 이 `npm ci && npm run build` 를 돌려 `dist/` 를 배포합니다.

### 처음 한 번

1. GitHub에 저장소를 만듭니다. (비공개 저장소에서 Pages를 쓰려면 개인 계정은 GitHub Pro 이상이어야 합니다.)
2. 이 폴더를 `main` 브랜치로 올립니다.
3. 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿉니다.
4. **Actions** 탭에서 "Deploy to GitHub Pages" 가 끝나면 주소가 나옵니다. 3번보다 먼저 올려서 첫 실행이 실패했다면 **Run workflow** 로 다시 돌립니다.

### 누가 볼 수 있나

- 저장소가 비공개여도 **배포된 사이트는 주소를 아는 사람이면 누구나** 볼 수 있습니다. GitHub Pages에서 사이트 자체를 로그인한 사람에게만 보여 주는 기능은 GitHub Enterprise Cloud를 쓰는 조직 계정에만 있습니다.
- 그래서 이 사이트는 "주소를 받은 사람만 아는" 방식으로 둡니다. 검색 엔진이 색인하지 않도록 `noindex, nofollow, noarchive` 를 넣었고, 저장소 이름을 짐작하기 어렵게 지으면 주소를 추측해 들어오기도 어렵습니다.
- 받은 사람이 주소를 다른 사람에게 전달하는 것은 막을 수 없습니다. 지원이 끝나면 **Settings → Pages → Unpublish site** 로 내릴 수 있습니다.

### 배포 경로

손으로 고칠 곳은 없습니다. `vite.config.ts` 가 GitHub Actions 안에서 저장소 이름을 읽어 경로를 정합니다.

| 저장소 | 경로(`base`) | 주소 |
| --- | --- | --- |
| `계정.github.io` | `/` | `https://계정.github.io/` |
| 그 밖의 저장소 | `/저장소명/` | `https://계정.github.io/저장소명/` |

- 라우터의 `basename`, 파비콘, 공유 이미지 경로는 모두 이 값을 따라갑니다.
- 내 컴퓨터에서는 항상 `/` 입니다.
- 커스텀 도메인을 쓰면 워크플로의 Build 단계에 `BASE_PATH: /` 와 `SITE_ORIGIN: https://도메인` 을 환경 변수로 줍니다.

### 주소로 직접 들어오기

GitHub Pages는 `/projects/02-research-agent` 같은 경로를 모릅니다. 빌드할 때 `dist/index.html` 을 `dist/404.html` 로 복사해 두어, 직접 접속하거나 새로고침해도 앱이 열립니다 (`scripts/copy-404.mjs`).

### 공유 이미지

`public/og.png` (1200×630) 를 씁니다. 메신저와 SNS는 전체 주소만 읽는 경우가 많아, 배포 빌드에서는 `og:image` 가 `https://계정.github.io/…/og.png` 전체 주소로 자동으로 바뀝니다.

## 그 밖에

- 검색 엔진에 잡히지 않도록 `noindex, nofollow, noarchive` 를 넣었습니다. 추적 스크립트와 쿠키는 쓰지 않습니다.
- 브라우저에 저장하는 값은 화면 밝기(`localStorage` 의 `theme`) 하나뿐입니다.
- "움직임 줄이기" 를 켠 환경에서는 부드러운 스크롤, 고정 구간, 흐르는 띠, 등장 효과가 꺼지고 내용이 바로 보입니다.
- `source/` 폴더(작업용 원본 자료)는 `.gitignore` 에 넣어 저장소에 올라가지 않습니다.

## 폴더 구조

```
src/
  content/      문구와 데이터
  diagrams/     케이스별 구조도 SVG
  components/
    layout/     헤더, 메뉴, 푸터, 페이지 전환, 검토 띠
    home/       메인 화면 섹션
    case/       케이스 스터디 화면과 인쇄용 문서
    ui/         버튼, 칩, Draft, 글자 등장, 숫자 올리기 등
  hooks/        Lenis, 테마, 검토 모드, 페이지 전환 등
  pages/        라우트별 페이지
  styles/       디자인 토큰, 전역 스타일, 인쇄 스타일
```
