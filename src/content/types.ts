import type { ComponentType, ReactNode } from 'react'

/** 문장 안에 <Draft>를 섞어 쓸 수 있는 글 */
export type RichText = ReactNode

export interface CaseCard {
  title: RichText
  body: RichText
}

export interface CaseMetric {
  label: RichText
  value: RichText
  delta?: RichText
}

export interface CaseStudy {
  slug: string
  /** "01" */
  no: string
  /** 헤더 왼쪽: "NARU / 나루" */
  label: RichText
  /** 원본 헤더 오른쪽: "AI+OpenData 챌린지 · …" */
  context: string
  /** h1 */
  title: string
  /** "챌린지 최종 우승" | "4인 팀 팀장 · …" | "2026. 08 – 09" */
  summary: RichText[]
  situation: RichText
  role: RichText
  approach: { lead: RichText; cards: CaseCard[] }
  /** 구조도. 제목과 설명(대체 텍스트)은 컴포넌트 안에 있다 */
  Diagram: ComponentType
  result: { lead: RichText; metrics: CaseMetric[]; note?: RichText }
  operation: { lead: RichText; cards: CaseCard[] }
  /** 메인 페이지 프로젝트 카드용 */
  card: {
    name: string
    oneLine: string
    keyMetric: string
    tags: string[]
    org: string
  }
}

export interface CareerItem {
  period: string
  company: string
  /** 법인명 등 정식 표기 */
  legalName: string
  team: string
  role: string
  /** 주요 업무 한 줄. 비어 있으면 화면에 그리지 않는다 */
  summary: string
}

export interface Profile {
  /** 비어 있으면 이름이 들어가는 문장과 요소를 숨긴다 */
  name: string
  /** 로고 표기. 비어 있으면 "Portfolio" */
  nameEn: string
  org: string
  orgLegal: string
  role: string
  headline: string
  email: string
  github: string
  linkedin: string
  career: CareerItem[]
  education: { year: string; text: string }[]
  certificates: { name: string; year: string }[]
  awards: { name: string; year: string }[]
}
