import { ResearchAgentDiagram } from '../../diagrams/ResearchAgentDiagram'
import type { CaseStudy } from '../types'

/**
 * 케이스 스터디 02. 리서치 보고서 작성 에이전트
 * 확인된 수치만 싣는다.
 */
export const researchAgent: CaseStudy = {
  slug: '02-research-agent',
  no: '02',
  label: 'RESEARCH AGENT / 리서치 보고서 작성 에이전트',
  context: 'EC21R&C · AX팀',
  title: '보고서 한 건에 10시간, 에이전트와 함께 2시간으로',
  summary: [
    '건당 작성 시간 80% 절감',
    'AX팀 팀장 · 병목 분석, 에이전트 기획, 개발',
    '2개 사업 · 각 연 약 50건 적용',
  ],
  situation:
    '해외시장 리서치 보고서는 건마다 비슷한 작업을 반복했습니다. 연구원이 자료를 찾고, 데이터를 옮겨 적고, 붙여 넣은 내용을 다시 다듬는 데 시간을 썼습니다. 작업은 구글시트, 구글 검색, Perplexity 검색, Statista 검색, HWP 작성·편집으로 흩어져 있었습니다. 공공기관에 납품하는 보고서는 HWP 양식에 맞춰 작성해야 하는 경우가 많아 서식 작업이 따로 들었습니다. 기획, 작성, 검토를 합치면 한 건에 10시간이 걸렸습니다.',
  role: 'AX팀 팀장으로 병목 구간을 파악하고 에이전트를 기획했습니다. LangGraph 기반 에이전트와 웹 화면을 개발하고, 현업 리더와 합의해 가며 도입을 이끌었습니다.',
  approach: {
    lead: 'AI 도입 초기 실무진의 불신과 거부감을 고려해, 신뢰를 먼저 쌓는 순서로 도입했습니다.',
    cards: [
      {
        title: '하나의 웹으로 통합',
        body: 'LangGraph로 작업 흐름을 구성했습니다. 여러 도구를 오가며 하던 보고서 작성 과정을 에이전트와 하나의 웹 화면으로 통합했습니다.',
      },
      {
        title: '단순 반복 작업부터',
        body: '전면 자동화 대신 단순 반복 작업부터 대체해, 실무진(사업별 평균 3명)이 효과를 직접 확인하게 했습니다.',
      },
      {
        title: '납품 양식 출력',
        body: '공공기관에 납품하는 HWP 양식까지 대응합니다.',
      },
    ],
  },
  Diagram: ResearchAgentDiagram,
  result: {
    lead: '기획, 작성, 검토에 건당 10시간이 걸리던 보고서를 2시간에 마칩니다. 2개 사업(각 연 약 50건)에 적용해 연간 약 800시간을 절감했습니다.',
    metrics: [
      {
        label: '보고서 1건 작성 시간 · 기획·작성·검토 합계',
        value: '10시간 → 2시간',
        delta: '-80%',
      },
      {
        label: '연간 절감 시간 · 2개 사업, 각 연 약 50건',
        value: '약 800시간',
      },
    ],
  },
  operation: {
    lead: '사용 현황을 꾸준히 보고하고, 연구원이 겪는 어려움을 모아 수정하고 있습니다.',
    cards: [
      {
        title: '단계적 확대',
        body: '신뢰와 확신이 쌓인 뒤 현업 리더와 합의해 적용 범위를 단계적으로 넓혔습니다.',
      },
      {
        title: '후속 개선',
        body: '수집 도구 이노잉을 에이전트에 연결하고 있습니다.',
      },
    ],
  },
  card: {
    name: '리서치 보고서 작성 에이전트',
    oneLine: '보고서 한 건에 10시간, 에이전트와 함께 2시간으로',
    keyMetric: '10시간 → 2시간',
    tags: ['LangGraph', 'HWP 출력'],
    org: 'EC21R&C',
  },
}
