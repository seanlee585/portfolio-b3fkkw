import type { CaseStudy } from '../types'
import { naru } from './01-naru'
import { researchAgent } from './02-research-agent'
import { innoing } from './03-innoing'
import { erp } from './04-erp'
import { curation } from './05-curation'

/** 케이스 스터디 5건. 이 순서가 메인 카드, 이전·다음, 인쇄 순서다 */
export const cases: CaseStudy[] = [naru, researchAgent, innoing, erp, curation]

export function findCase(slug: string | undefined): CaseStudy | undefined {
  return cases.find((c) => c.slug === slug)
}

/** 이전·다음 프로젝트 (양 끝에서는 서로 이어진다) */
export function getNeighbors(slug: string): { prev: CaseStudy; next: CaseStudy } {
  const i = cases.findIndex((c) => c.slug === slug)
  const n = cases.length
  return { prev: cases[(i - 1 + n) % n], next: cases[(i + 1) % n] }
}
