import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { caseLabels } from '../../content/caseLabels'
import type { CaseStudy } from '../../content/types'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { AppLink } from '../ui/AppLink'
import { Chip } from '../ui/Chip'
import styles from './CaseHero.module.css'

gsap.registerPlugin(useGSAP)

/** 케이스 스터디 상단: 큰 번호, 라벨과 맥락, 제목(h1), 요약 칩 3개 */
export function CaseHero({ study }: { study: CaseStudy }) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      gsap
        .timeline({ defaults: { ease: 'power4.out' }, delay: 0.1 })
        .from('[data-no]', { yPercent: 24, opacity: 0, duration: 1.1 })
        .from('[data-word]', { yPercent: 115, duration: 1, stagger: 0.04 }, '-=0.9')
        .from('[data-fade]', { y: 22, opacity: 0, duration: 0.8, stagger: 0.07 }, '-=0.75')
    },
    { scope: ref, dependencies: [reduced] },
  )

  const words = study.title.split(' ')

  return (
    <header ref={ref} className={styles.hero}>
      <div className="container">
        <p data-fade="">
          <AppLink to="/" className={styles.back}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path
                d="M13 8H4M7.5 4l-4 4 4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {caseLabels.back}
          </AppLink>
        </p>

        <div className={styles.top}>
          <span className={styles.no} data-no="" aria-hidden="true">
            {study.no}
          </span>
          <div className={styles.meta} data-fade="">
            <p className={styles.label}>
              <span className="sr-only">{study.no} </span>
              {study.label}
            </p>
            <p className={styles.context}>{study.context}</p>
          </div>
        </div>

        {/* 단어마다 가림막을 두고 아래에서 올린다. 글자는 원문 그대로다 */}
        <h1 className={styles.title} aria-label={study.title}>
          <span aria-hidden="true">
            {words.map((word, i) => (
              <span key={`${word}-${i}`}>
                <span className={styles.mask}>
                  <span className={styles.word} data-word="">
                    {word}
                  </span>
                </span>
                {i < words.length - 1 ? ' ' : null}
              </span>
            ))}
          </span>
        </h1>

        <ul className={styles.chips} aria-label="요약">
          {study.summary.map((item, i) => (
            <li key={i} data-fade="">
              <Chip variant={i === 0 ? 'accent' : 'outline'}>{item}</Chip>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
