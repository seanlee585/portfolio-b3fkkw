import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { cases } from '../../content/cases'
import { nav, projects } from '../../content/home'
import { rememberHomeScroll } from '../../hooks/useHomeReturn'
import { AppLink } from '../ui/AppLink'
import { CursorLabel } from '../ui/CursorLabel'
import { RevealTitle } from '../ui/RevealText'
import { CaseThumb } from './CaseThumb'
import thumbStyles from './CaseThumb.module.css'
import styles from './Projects.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const TWO_COLUMNS = '(min-width: 861px) and (prefers-reduced-motion: no-preference)'
const ANY_MOTION = '(prefers-reduced-motion: no-preference)'

/**
 * 프로젝트 카드 5장. 2열 엇갈림 배치(오른쪽 열이 아래로 내려가 있음)이고,
 * 스크롤하면 두 열이 다른 속도로 움직인다. 카드 전체가 케이스 스터디 링크다.
 */
export function Projects() {
  const section = useRef<HTMLElement>(null)
  const grid = useRef<HTMLOListElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // 약한 시차: 오른쪽 열이 왼쪽 열보다 빨리 올라간다
      mm.add(TWO_COLUMNS, () => {
        const gridEl = grid.current
        if (!gridEl) return
        const stagger = () => parseFloat(getComputedStyle(gridEl).getPropertyValue('--stagger')) || 0
        const trigger = { trigger: gridEl, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true }

        gsap.fromTo(
          '[data-col="left"]',
          { y: 28 },
          { y: -28, ease: 'none', scrollTrigger: trigger },
        )
        gsap.fromTo(
          '[data-col="right"]',
          { y: () => stagger() + 72 },
          { y: () => stagger() - 72, ease: 'none', scrollTrigger: trigger },
        )
      })

      mm.add(ANY_MOTION, () => {
        gsap.utils.toArray<HTMLElement>('[data-card-inner]').forEach((card) => {
          gsap.from(card, {
            y: 56,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, start: 'top 90%', once: true },
          })
        })
      })
    },
    { scope: section },
  )

  return (
    <section ref={section} id="projects" className={styles.section} aria-labelledby="projects-title">
      <div className="container">
        <header className={styles.head}>
          <p className={`mono ${styles.eyebrow}`}>03 — {nav[2].label}</p>
          <RevealTitle id="projects-title" text={projects.title} />
          <p className={styles.lead}>{projects.lead}</p>
        </header>

        <ol ref={grid} className={styles.grid} data-even={cases.length % 2 === 0}>
          {cases.map((study, index) => (
            <li key={study.slug} className={styles.item} data-col={index % 2 === 0 ? 'left' : 'right'}>
              <article data-card-inner="">
                <AppLink
                  to={`/projects/${study.slug}`}
                  className={`${styles.card} ${thumbStyles.host}`}
                  transitionLabel={study.no}
                  data-cursor=""
                  onClick={() => rememberHomeScroll(window.scrollY)}
                >
                  <div className={styles.thumb}>
                    <div className={styles.thumbInner}>
                      <CaseThumb slug={study.slug} />
                    </div>
                    <span className={`mono ${styles.metric}`}>{study.card.keyMetric}</span>
                  </div>

                  <div className={styles.meta}>
                    <p className={`mono ${styles.kicker}`}>
                      <span className={styles.no}>{study.no}</span>
                      <span>{study.card.org}</span>
                    </p>
                    <h3 className={styles.name}>{study.card.name}</h3>
                    <p className={styles.oneLine}>{study.card.oneLine}</p>
                    <p className={styles.tags}>{study.card.tags.join(' / ')}</p>
                  </div>
                </AppLink>
              </article>
            </li>
          ))}
        </ol>
      </div>

      <CursorLabel scope={grid} label={projects.cursorLabel} />
    </section>
  )
}
