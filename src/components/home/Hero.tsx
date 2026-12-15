import { useRef, type MouseEvent } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { hero } from '../../content/home'
import { scrollToTarget } from '../../hooks/useLenis'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Button } from '../ui/Button'
import { Blobs } from './Blobs'
import styles from './Hero.module.css'

gsap.registerPlugin(useGSAP)

/** 첫 화면: 직함 배지, 두 줄 헤드라인(줄 단위 등장), 소개 문단, 버튼 2개, SCROLL 표시 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      gsap
        .timeline({ defaults: { ease: 'power4.out' }, delay: 0.1 })
        .from('[data-badge]', { y: 20, opacity: 0, duration: 0.8 })
        .from('[data-line]', { yPercent: 110, duration: 1.15, stagger: 0.13 }, '-=0.5')
        .from('[data-fade]', { y: 28, opacity: 0, duration: 0.9, stagger: 0.1 }, '-=0.7')
        .from('[data-scroll]', { opacity: 0, duration: 0.8 }, '-=0.5')
    },
    { scope: ref, dependencies: [reduced] },
  )

  const jump = (target: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    scrollToTarget(`#${target}`)
  }

  return (
    <section ref={ref} className={styles.hero} aria-labelledby="hero-title">
      <Blobs />

      <div className={`container ${styles.inner}`}>
        <p className={styles.badge} data-badge="">
          <span className={styles.dot} aria-hidden="true" />
          {hero.badge}
        </p>

        <h1 id="hero-title" className={styles.title}>
          {hero.headline.map((line, i) => (
            <span key={line} className={styles.mask}>
              <span className={styles.line} data-line="">
                {line}
              </span>
              {i < hero.headline.length - 1 ? ' ' : null}
            </span>
          ))}
        </h1>

        <div className={styles.bottom}>
          <p className={styles.lead} data-fade="">
            {hero.lead}
          </p>
          <div className={styles.actions} data-fade="">
            {hero.actions.map((action, i) => (
              <Button
                key={action.target}
                href={`#${action.target}`}
                variant={i === 0 ? 'primary' : 'ghost'}
                arrow={i === 0}
                onClick={jump(action.target)}
              >
                {action.label}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <a className={styles.scroll} href="#about" onClick={jump('about')} data-scroll="">
        <span className="mono" aria-hidden="true">
          Scroll
        </span>
        <span className="sr-only">소개로 이동</span>
        <span className={styles.scrollLine} aria-hidden="true" />
      </a>
    </section>
  )
}
