import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { nav, workflow } from '../../content/home'
import { RevealTitle } from '../ui/RevealText'
import { ReviewFlag } from '../ui/ReviewFlag'
import styles from './Workflow.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** 이 조건에서만 화면을 고정하고 가로로 넘긴다. CSS(Workflow.module.css)의 미디어 쿼리와 같아야 한다 */
const HORIZONTAL = '(min-width: 901px) and (prefers-reduced-motion: no-preference)'
const STACKED_MOTION = '(max-width: 900px) and (prefers-reduced-motion: no-preference)'

/**
 * 일하는 방식. 섹션이 화면에 고정(pin)되고 세로 스크롤이 카드 4장의 가로 이동으로 바뀐다.
 * 모바일과 "움직임 줄이기"에서는 고정을 풀고 세로로 쌓는다.
 */
export function Workflow() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(HORIZONTAL, () => {
        const sectionEl = section.current
        const trackEl = track.current
        if (!sectionEl || !trackEl) return

        const cards = gsap.utils.toArray<HTMLElement>('[data-step]', trackEl)
        const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth)

        gsap.to(trackEl, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            pin: true,
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`
              // 화면 가운데에 가장 가까운 카드를 강조한다
              const center = window.innerWidth / 2
              let nearest = 0
              let nearestGap = Infinity
              cards.forEach((card, i) => {
                const rect = card.getBoundingClientRect()
                const gap = Math.abs(rect.left + rect.width / 2 - center)
                if (gap < nearestGap) {
                  nearestGap = gap
                  nearest = i
                }
              })
              setActive((prev) => (prev === nearest ? prev : nearest))
            },
          },
        })
      })

      mm.add(STACKED_MOTION, () => {
        gsap.utils.toArray<HTMLElement>('[data-step], [data-principles]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          })
        })
      })
    },
    { scope: section },
  )

  const total = workflow.steps.length

  return (
    <section
      ref={section}
      id="workflow"
      className={styles.section}
      aria-labelledby="workflow-title"
      data-header-tone="dark"
    >
      <div ref={track} className={styles.track}>
        <div className={styles.intro}>
          <p className={`mono ${styles.eyebrow}`}>02 — {nav[1].label}</p>
          <RevealTitle id="workflow-title" className={styles.title} text={workflow.title.join('\n')} />
          <p className={styles.lead}>{workflow.lead}</p>
          {workflow.unverified && (
            <p className={styles.flag}>
              <ReviewFlag tone="onDark" />
            </p>
          )}
          <p className={`mono ${styles.hint}`} aria-hidden="true">
            {workflow.hint}
            <svg viewBox="0 0 48 12" width="48" height="12">
              <path d="M0 6h46M41 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </p>
        </div>

        <ol className={styles.cards}>
          {workflow.steps.map((step, i) => (
            <li key={step.no} className={styles.card} data-step="" data-active={active === i}>
              <span className={styles.no} aria-hidden="true">
                {step.no}
              </span>
              <div className={styles.cardBody}>
                <h3 className={styles.name}>
                  <span className="sr-only">{step.no}. </span>
                  {step.name}
                </h3>
                <p className={styles.body}>{step.body}</p>
                <p className={styles.example}>
                  <span className={`mono ${styles.exampleLabel}`}>{workflow.caseLabel}</span>
                  {step.example}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.principles} data-principles="">
          <h3 className={`mono ${styles.principlesTitle}`}>{workflow.principlesTitle}</h3>
          <ul className={styles.principleList}>
            {workflow.principles.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.progress} aria-hidden="true">
        <span className={styles.progressTrack}>
          <span ref={bar} className={styles.progressBar} />
        </span>
        <span className={`mono ${styles.counter}`}>
          {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </section>
  )
}
