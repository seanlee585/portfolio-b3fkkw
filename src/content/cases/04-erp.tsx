import { ErpDiagram } from '../../diagrams/ErpDiagram'
import type { CaseStudy } from '../types'

/**
 * 케이스 스터디 04. 사내 ERP 내재화와 운영·평가 체계
 * 확인된 수치만 싣는다.
 */
export const erp: CaseStudy = {
  slug: '04-erp',
  no: '04',
  label: 'ERP · EVAL / 사내 ERP 내재화와 운영·평가 체계',
  context: 'EC21R&C · AX팀',
  title: '외주에 맡기던 노후 ERP를 직접 고치고, AI 기능을 차례로 넣다',
  summary: ['외주 유지보수 내재화', 'AX팀 팀장 · 요구 수렴, 기술 설계, 개발', '2024. 07 – 현재'],
  situation:
    '사내 ERP는 노후한 데다 기술 스택이 오래돼 최신 기능을 넣기 어려웠습니다. 유지보수를 외주에 맡기다 보니 한계가 있었고 비용도 계속 들었습니다. 회사는 유지보수를 내재화해 자체 개발로 빠르게 고쳐 나가기로 했습니다.',
  role: '팀장으로서 직원들이 ERP를 쓰며 겪는 불편을 직접 듣고, 이를 기술 과제로 풀어냈습니다. AI 기능을 개발해 적용하고, 배포한 뒤의 운영과 평가 체계까지 맡고 있습니다.',
  approach: {
    lead: '리팩토링과 AI 기능 추가를 순차적으로 진행했습니다.',
    cards: [
      {
        title: '지출결의 자동 입력',
        body: '영수증을 올리면 OCR로 내용을 읽어 자동 등록하고, 기존 지출결의 데이터를 바탕으로 내용을 추천합니다.',
      },
      {
        title: '일일 WBS 작성',
        body: '일일 WBS를 AI가 작성합니다.',
      },
      {
        title: '리팩토링과 내재화',
        body: '오래된 코드를 리팩토링해 자체 유지보수가 가능한 구조로 바꿨습니다. 외주가 운영하던 ERP를 AWS·MariaDB 기반으로 자체 전환했습니다.',
      },
    ],
  },
  Diagram: ErpDiagram,
  result: {
    lead: '업무 시간이 크게 줄었고 직원 만족도가 올랐습니다. 지출결의 자동 입력과 일일 WBS 자동 작성을 개발해 실제 업무에 적용했습니다.',
    metrics: [
      {
        label: 'ERP 운영 · AWS·MariaDB 기반',
        value: '외주 → 자체 전환',
      },
      {
        label: '적용한 AI 기능 · 지출결의 자동 입력, 일일 WBS 자동 작성',
        value: '2종',
      },
    ],
  },
  operation: {
    lead: '배포한 뒤의 꾸준한 개선이 핵심이라고 보고, 운영과 평가(Eval) 체계를 함께 만들었습니다. 이용률을 추적하고, 사용자 평가를 받고, 실제로 어렵고 불편한 점을 직접 물어 개선합니다.',
    cards: [
      {
        title: '실행 로그와 이상 감지',
        body: '도구마다 실행 로그를 남기고, 이상을 먼저 감지하는 기능과 피드백 기능을 넣었습니다.',
      },
      {
        title: '직접 묻기',
        body: '사용자에게 어려운 점과 불편한 점을 직접 묻습니다. 실무진과 정기적으로 소통하며 편안한 분위기에서 피드백을 상시 받아 반영합니다.',
      },
      {
        title: '개발 방식 표준화',
        body: 'Claude Code·Codex 기반 AI 코딩 도구로 개발합니다. 프로젝트별 작업 규칙(CLAUDE.md 38개)과 스킬 파일(10개)로 팀 작업 절차를 관리합니다.',
      },
    ],
  },
  card: {
    name: '사내 ERP 내재화와 운영·평가 체계',
    oneLine: '외주에 맡기던 노후 ERP를 직접 고치고, AI 기능을 차례로 넣다',
    keyMetric: '외주 유지보수 내재화',
    tags: ['AWS', 'MariaDB', 'OCR', 'Eval'],
    org: 'EC21R&C',
  },
}
