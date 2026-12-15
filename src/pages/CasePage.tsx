import { useLayoutEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { PrintOnly } from '../components/case/CaseDocument'
import { CaseHero } from '../components/case/CaseHero'
import { CardGrid, CaseLead, CaseNote, CaseSection, MetricTiles } from '../components/case/CaseSection'
import { CaseSectionNav } from '../components/case/CaseSectionNav'
import { DiagramFrame } from '../components/case/DiagramFrame'
import { PrevNext } from '../components/case/PrevNext'
import { NotFoundView } from '../components/layout/NotFoundView'
import { caseSections } from '../content/caseLabels'
import { findCase } from '../content/cases'
import type { CaseStudy } from '../content/types'
import { scrollToTarget } from '../hooks/useLenis'
import { usePageMeta } from '../hooks/usePageMeta'
import { useReducedMotion } from '../hooks/useReducedMotion'
import styles from './CasePage.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function CaseView({ study }: { study: CaseStudy }) {
  const main = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  usePageMeta(`${study.no} ${study.card.name}`, study.title)

  // 주소에 #섹션 이 붙어 들어오면 그 섹션에서 시작한다
  useLayoutEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1))
    if (caseSections.some((section) => section.id === hash)) {
      scrollToTarget(`#${hash}`, { immediate: true, gap: 20 })
    }
  }, [])

  // 화면에 들어올 때 아래에서 올라오며 나타난다
  useGSAP(
    () => {
      if (reduced) return
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
        gsap.from(group.children, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        })
      })
    },
    { scope: main, dependencies: [reduced] },
  )

  return (
    <>
      <main ref={main} id="main" data-screen-only="">
        <article>
          <CaseHero study={study} />

          <div className={`container ${styles.layout}`}>
            <CaseSectionNav />

            <div className={styles.content}>
              <CaseSection id="situation">
                <CaseLead>{study.situation}</CaseLead>
              </CaseSection>

              <CaseSection id="role">
                <CaseLead>{study.role}</CaseLead>
              </CaseSection>

              <CaseSection id="approach">
                <CaseLead>{study.approach.lead}</CaseLead>
                <CardGrid cards={study.approach.cards} />
              </CaseSection>

              <CaseSection id="diagram" wide>
                <DiagramFrame Diagram={study.Diagram} />
              </CaseSection>

              <CaseSection id="result">
                <CaseLead>{study.result.lead}</CaseLead>
                <MetricTiles metrics={study.result.metrics} />
                {study.result.note ? <CaseNote>{study.result.note}</CaseNote> : null}
              </CaseSection>

              <CaseSection id="operation">
                <CaseLead>{study.operation.lead}</CaseLead>
                <CardGrid cards={study.operation.cards} />
              </CaseSection>
            </div>
          </div>
        </article>

        <PrevNext slug={study.slug} />
      </main>

      {/* 인쇄할 때는 위 화면 대신 이 문서(A4 한 쪽)가 출력된다 */}
      <PrintOnly study={study} />
    </>
  )
}

/** 케이스 스터디 상세 페이지. 없는 주소면 404 화면을 보여 준다 */
export function Component() {
  const { slug } = useParams()
  const study = findCase(slug)
  if (!study) return <NotFoundView />
  return <CaseView key={study.slug} study={study} />
}
