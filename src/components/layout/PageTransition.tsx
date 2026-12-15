import { useCallback, useEffect, useRef, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { lockScroll, unlockScroll } from '../../hooks/useLenis'
import { PageTransitionContext, type TransitionNavigate } from '../../hooks/usePageTransition'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './PageTransition.module.css'

/**
 * 페이지 전환. 막 두 장이 아래에서 올라와 화면을 덮고(이동), 새 페이지가 준비되면 위로 걷힌다.
 * "움직임 줄이기"에서는 막 없이 바로 이동한다.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const covering = useRef(false)

  const go = useCallback<TransitionNavigate>(
    (to, options) => {
      const el = root.current
      if (reduced || !el) {
        navigate(to, { replace: options?.replace })
        return
      }
      if (covering.current) return
      covering.current = true
      lockScroll()

      if (label.current) label.current.textContent = options?.label ?? ''
      const panels = el.querySelectorAll('[data-panel]')
      gsap.killTweensOf(panels)
      gsap.set(el, { visibility: 'visible' })
      gsap.set(label.current, { opacity: 0, y: 24 })
      gsap
        .timeline({ onComplete: () => navigate(to, { replace: options?.replace }) })
        .fromTo(
          panels,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.55, ease: 'power3.inOut', stagger: 0.07 },
        )
        .to(label.current, { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out' }, '-=0.25')
    },
    [navigate, reduced],
  )

  // 주소가 바뀌어 새 페이지가 그려지면 막을 걷는다
  useEffect(() => {
    const el = root.current
    if (!el || !covering.current) return

    const panels = Array.from(el.querySelectorAll('[data-panel]')).reverse()
    const timeline = gsap
      .timeline({
        delay: 0.15,
        onComplete: () => {
          covering.current = false
          gsap.set(el, { visibility: 'hidden' })
          unlockScroll()
        },
      })
      .to(label.current, { opacity: 0, y: -24, duration: 0.25, ease: 'power2.in' })
      .to(panels, { yPercent: -100, duration: 0.65, ease: 'power3.inOut', stagger: 0.07 }, '-=0.1')

    return () => {
      // 걷히는 도중에 다시 이동하면 다음 전환이 이어받는다
      timeline.kill()
    }
  }, [location.key])

  return (
    <PageTransitionContext value={go}>
      {children}
      <div ref={root} className={styles.root} aria-hidden="true" data-screen-only="">
        <div data-panel="" className={`${styles.panel} ${styles.back}`} />
        <div data-panel="" className={`${styles.panel} ${styles.front}`}>
          <span ref={label} className={styles.label} />
        </div>
      </div>
    </PageTransitionContext>
  )
}
