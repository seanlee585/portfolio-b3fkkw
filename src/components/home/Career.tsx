import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { about } from '../../content/home'
import { profile } from '../../content/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './Career.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** 경력 타임라인. 스크롤에 따라 세로선이 그려지고 항목이 차례로 나타난다 */
export function Career() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      const list = ref.current?.querySelector('[data-list]')
      gsap.fromTo(
        '[data-progress]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 60%', scrub: 0.5 },
        },
      )
      gsap.utils.toArray<HTMLElement>('[data-entry]').forEach((entry) => {
        gsap.from(entry, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: entry, start: 'top 84%', once: true },
        })
      })
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <div ref={ref}>
      <h3 className={styles.heading}>{about.careerTitle}</h3>
      <div className={styles.timeline} data-list="">
        <span className={styles.track} aria-hidden="true">
          <span className={styles.progress} data-progress="" />
        </span>
        <ol className={styles.list}>
        {profile.career.map((item, index) => (
          <li key={item.period} className={styles.entry} data-entry="" data-current={index === 0}>
            <span className={styles.dot} aria-hidden="true" />
            <p className={`mono ${styles.period}`}>{item.period}</p>
            <p className={styles.company}>{item.company}</p>
            <p className={styles.role}>
              {item.team} · {item.role}
            </p>
            {item.summary && <p className={styles.summary}>{item.summary}</p>}
          </li>
        ))}
        </ol>
      </div>
    </div>
  )
}
