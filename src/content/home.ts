import { profile } from './profile'

/**
 * 메인 페이지 문구.
 * `unverified: true` 를 붙인 묶음은 ?review=1 에서 "확인 필요" 표시가 붙는다.
 */

export const site = {
  title: 'AX Engineer 포트폴리오',
  description:
    '현업의 문제를 찾아, 동작하는 AI로 정착시킵니다. 사내 AX 과제와 챌린지 우승 프로젝트를 문제, 접근, 결과 순으로 정리한 포트폴리오입니다.',
  /** 로고. 영문 이름이 없으면 "Portfolio" */
  logo: profile.nameEn || 'Portfolio',
}

export const nav = [
  { id: 'about', label: '소개' },
  { id: 'workflow', label: '일하는 방식' },
  { id: 'projects', label: '프로젝트' },
  { id: 'contact', label: '연락처' },
] as const

export type SectionId = (typeof nav)[number]['id']

export const hero = {
  badge: 'AX Engineer · EC21R&C AX팀 팀장',
  headline: ['현업의 문제를 찾아,', '동작하는 AI로 정착시킵니다.'],
  // 이름이 없으면 "맡고 있습니다."로 끝낸다
  lead: [
    profile.name
      ? `해외시장 리서치 회사 EC21R&C에서 사내 AI 전환을 맡고 있는 ${profile.name}입니다.`
      : '해외시장 리서치 회사 EC21R&C에서 사내 AI 전환을 맡고 있습니다.',
    '실무자의 병목을 직접 듣고, 에이전트와 자동화 도구로 만들어, 실제 업무에 쓰이게 합니다.',
  ].join(' '),
  actions: [
    { label: '프로젝트 보기', target: 'projects' },
    { label: '연락하기', target: 'contact' },
  ] as const,
}

export const marquee = {
  unverified: false,
  rows: [
    ['Python', 'LangGraph', 'FastAPI', 'Airflow', 'Playwright', 'MariaDB', 'Docker', 'AWS', 'Claude Code'],
    ['AI 에이전트', '정보 큐레이션', '데이터 수집', '하이브리드 분류', '추천·리랭킹', 'OCR', '평가 체계', 'RAG'],
  ],
}

export const about = {
  title: 'About me',
  statement:
    'AX팀 팀장으로 해외 시장 정보 큐레이션 파이프라인을 설계해 운영하고, 리서치 실무자의 보고서 작성을 돕는 에이전트와 데이터 수집 플랫폼, 사내 ERP의 AI 기능을 만들어 왔습니다. 모든 것을 AI에 맡기지 않고, AI가 잘하는 부분과 규칙이나 사람이 맡을 부분을 나눠 설계합니다.',
  stats: [
    { value: '10 → 2', unit: '시간', label: '리서치 보고서 1건 작성 시간' },
    { value: '1', unit: '위', label: 'AI+OpenData 챌린지 전문가·사용자 평가' },
    { value: '2,200', unit: '명', label: '나루 오픈베타 누적 이용자 (약, GA 방문자 기준)' },
    { value: '3,000', unit: '건', label: '연간 큐레이션 콘텐츠 선정·납품 (약)' },
  ],
  careerTitle: '경력',
  skillsTitle: '다루는 기술',
  // 기술 묶음. 숙련도 숫자는 싣지 않는다
  skills: {
    unverified: false,
    groups: [
      {
        name: 'AI·LLM',
        items: ['LLM API (Anthropic·OpenAI·Gemini)', 'LangGraph', 'LangChain·RAG', 'MCP 서버'],
      },
      { name: 'AI 코딩 도구', items: ['Claude Code·Codex', '스킬·규칙 파일 설계'] },
      { name: '백엔드', items: ['Python', 'FastAPI', 'Airflow', 'pytest'] },
      { name: '데이터 수집', items: ['Selenium', 'Playwright', 'BeautifulSoup·httpx'] },
      { name: '데이터베이스', items: ['MySQL', 'MariaDB', 'SQLite'] },
      { name: '머신러닝', items: ['임베딩·군집 (SentenceTransformers·FAISS)', 'LightGBM'] },
      { name: '프론트엔드', items: ['React', 'HTML/CSS', 'Streamlit'] },
      { name: '인프라', items: ['Docker', 'Linux 서버 운영', 'Nginx', 'AWS', 'Git'] },
    ],
  },
  certificatesTitle: '자격',
  awardsTitle: '수상',
  educationTitle: '학력',
}

export const workflow = {
  unverified: false,
  title: ['How', 'I work'],
  lead: '문제를 정의하는 데서 시작해 업무에 정착할 때까지, 실제로 일하는 순서입니다.',
  hint: '스크롤하면 옆으로 넘어갑니다',
  caseLabel: '사례',
  steps: [
    {
      no: '01',
      name: '문제 정의',
      body: '현업의 이야기를 직접 듣고 운영 로그를 분석해, 모호한 요청을 풀 수 있는 문제로 바꿉니다.',
      example: '뉴 이노잉: 운영 로그 7일치로 핵심 문제 확인',
    },
    {
      no: '02',
      name: '범위 합의',
      body: 'AI에 맡길 부분과 규칙, 사람이 맡을 부분을 나누고 도입 순서를 정합니다.',
      example: '나루: ML 진단, 규칙 판정, 리랭커의 역할 분리',
    },
    {
      no: '03',
      name: '개발',
      body: '동작하는 결과물을 빠르게 만들어 실제 업무에서 효과와 한계를 확인합니다.',
      example: 'LangGraph 에이전트, ERP AI 기능',
    },
    {
      no: '04',
      name: '운영과 확산',
      body: '실행 로그와 이상 감지로 상태를 살피고, 실무진의 피드백을 상시 받아 고칩니다.',
      example: '사내 도구 운영·평가(Eval) 체계',
    },
  ],
  principlesTitle: '지키는 원칙',
  principles: [
    '모든 것을 AI에 맡기지 않습니다. 규칙으로 충분한 일은 규칙으로 풉니다.',
    '효과는 숫자로 확인합니다.',
    '배포한 뒤가 시작입니다. 피드백을 받아 계속 고칩니다.',
  ],
}

export const projects = {
  title: 'Selected Works',
  lead: '사내 AX 과제와 챌린지 우승 프로젝트를 문제, 접근, 결과 순으로 정리했습니다.',
  cursorLabel: 'View',
}

export const contact = {
  eyebrow: 'Contact',
  headline: ['현업의 문제를', '함께 풀 AX Engineer가', '필요하신가요?'],
  sub: '문제를 정의하는 데서 시작해 업무에 정착할 때까지 책임지겠습니다.',
  mailLabel: '메일 보내기',
  copyLabel: '주소 복사',
  copiedLabel: '복사됨',
}

export const footer = {
  year: '2026',
  printLabel: '인쇄용 보기',
}

export const reviewCopy = {
  bannerLabel: '검토 모드 안내',
  chip: '주황색',
  legend: '= 확인 필요',
  remaining: '남은 표시',
  unit: '곳',
  flag: '확인 필요',
  off: '표시 끄기',
}
