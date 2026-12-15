import type { Profile } from './types'

/**
 * 인적 정보.
 *
 * 빈 문자열('')로 둔 값은 화면에서 해당 요소를 숨긴다.
 * 값을 채우면 로고, 첫 화면 문단, 연락처, 인쇄 표지에 자동으로 나타난다.
 *
 * 생년월일, 주소, 전화번호는 싣지 않는다.
 */
export const profile: Profile = {
  name: '이수현',
  nameEn: '', // 비어 있으면 로고는 "Portfolio." 로 표기
  org: 'EC21R&C',
  orgLegal: '이씨이십일알앤씨(주)',
  role: '선임연구원 / AX팀 팀장',
  headline: 'AX Engineer',
  email: 'shseanlee1@gmail.com',
  github: '', // https:// 로 시작하는 전체 주소
  linkedin: '', // https:// 로 시작하는 전체 주소

  // 최신순. 4건 모두 노출
  career: [
    {
      period: '2024.05 – 현재',
      company: 'EC21R&C',
      legalName: '이씨이십일알앤씨(주)',
      team: 'AX팀',
      role: '선임연구원 / 팀장',
      summary:
        '사내 AI 전환 과제의 문제 정의, 개발, 운영. 해외 시장 정보 큐레이션 파이프라인, 데이터 수집 플랫폼 뉴 이노잉, 리서치 보고서 작성 에이전트, 사내 ERP AI 기능과 운영·평가 체계. AI+OpenData 챌린지 최종 우승',
    },
    {
      period: '2023.05 – 2024.05',
      company: '다우데이타',
      legalName: '(주)다우데이타',
      team: '리스크관리팀',
      role: '사원',
      summary:
        'PG 서비스 및 AML 가맹점 리스크 관리. Python 전처리 자동화로 월 6~8시간 걸리던 업무를 1시간 이내로 단축',
    },
    {
      period: '2022.11 – 2023.03',
      company: '루미글루',
      legalName: '(주)루미글루',
      team: '데이터팀',
      role: '팀원',
      summary: '후불결제(BNPL) 승인을 위한 대안 신용평가 모형 기획·개발',
    },
    {
      period: '2022.08 – 2022.10',
      company: '모핀',
      legalName: '(주)모핀',
      team: '금융기술연구소',
      role: '인턴',
      summary: '금융 분야 OpenAPI를 활용한 백엔드 API 개발',
    },
  ],

  // 대학교만 노출. 학점과 고등학교는 노출하지 않는다
  education: [
    { year: '2021', text: '서울시립대학교 경영학부 학사' },
    { year: '2027 예정', text: '학점은행제 컴퓨터공학 학사 (수료, 2027년 2월 학위 수여 예정)' },
  ],

  // 4건 모두. 정보처리기사와 SQLD를 앞에 둔다
  certificates: [
    { name: '정보처리기사', year: '2024' },
    { name: 'SQL개발자 SQLD', year: '2022' },
    { name: '신용분석사', year: '2021' },
    { name: '컴퓨터활용능력 1급', year: '2020' },
  ],

  awards: [
    { name: "AI+OpenData 챌린지 '시장진출 전략 추천' 과제 최종 우승", year: '2026' },
    { name: '2022 관광데이터 활용 공모전 우수상', year: '2022' },
  ],
}
