import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { about } from '../../content/home'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { CountUp } from '../ui/CountUp'
import styles from './Stats.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** 숫자 타일. 화면에 들어올 때 숫자가 올라간다 */
export function Stats() {
  const ref = useRef<HTMLDListElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      gsap.from('[data-tile]', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true },
      })
      gsap.from('[data-rule]', {
        scaleX: 0,
        duration: 1.1,
        ease: 'power3.inOut',
        stagger: 0.09,
        scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true },
      })
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <dl ref={ref} className={styles.stats}>
      {about.stats.map((stat) => (
        <div key={stat.label} className={styles.tile} data-tile="">
          <span className={styles.rule} data-rule="" aria-hidden="true" />
          <dt className={styles.label}>{stat.label}</dt>
          <dd className={styles.value}>
            <CountUp className={styles.number}>{stat.value}</CountUp>
            <span className={styles.unit}>{stat.unit}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}
