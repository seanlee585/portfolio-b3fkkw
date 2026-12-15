import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { marquee } from '../../content/home'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ReviewFlag } from '../ui/ReviewFlag'
import styles from './Marquee.module.css'

gsap.registerPlugin(useGSAP)

/** 한 줄을 끊김 없이 돌리려고 같은 목록을 이만큼 이어 붙인다(절반만큼 이동하면 처음과 겹친다) */
const COPIES = 4
const SLOW = 0.22

/**
 * 기술 띠. 두 줄이 서로 반대 방향으로 끊김 없이 흐른다.
 * 마우스를 올리면 느려지고, 멈춤/재생 버튼이 있다. "움직임 줄이기"에서는 흐르지 않는 목록으로 보인다.
 */
export function Marquee() {
  const ref = useRef<HTMLElement>(null)
  const tweens = useRef<gsap.core.Tween[]>([])
  const pausedRef = useRef(false)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      const tracks = gsap.utils.toArray<HTMLElement>('[data-track]')
      tweens.current = tracks.map((track, i) =>
        gsap.fromTo(
          track,
          { xPercent: i % 2 === 0 ? 0 : -50 },
          { xPercent: i % 2 === 0 ? -50 : 0, duration: 46 + i * 8, ease: 'none', repeat: -1 },
        ),
      )
      return () => {
        tweens.current = []
      }
    },
    { scope: ref, dependencies: [reduced] },
  )

  const setSpeed = (speed: number) => {
    gsap.to(tweens.current, { timeScale: speed, duration: 0.6, ease: 'power2.out', overwrite: true })
  }

  const toggle = () => {
    const next = !pausedRef.current
    pausedRef.current = next
    setPaused(next)
    setSpeed(next ? 0 : 1)
  }

  return (
    <section
      ref={ref}
      className={styles.wrap}
      aria-label="주요 기술과 분야"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse' && !pausedRef.current) setSpeed(SLOW)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse' && !pausedRef.current) setSpeed(1)
      }}
    >
      {/* 보조기기에는 흐르는 띠 대신 한 번만 읽히는 목록을 준다 */}
      <ul className="sr-only">
        {marquee.rows.flat().map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {marquee.rows.map((row, rowIndex) => (
        <div key={rowIndex} className={styles.row} aria-hidden="true">
          <div className={`${styles.track} ${rowIndex % 2 === 1 ? styles.outline : ''}`} data-track="">
            {Array.from({ length: COPIES }, (_, copy) => (
              <div key={copy} className={styles.group} data-copy={copy}>
                {row.map((item) => (
                  <span key={item} className={styles.item}>
                    {item}
                    <svg className={styles.star} viewBox="0 0 24 24" width="24" height="24">
                      <path d="M12 1.5 14.2 9.8 22.5 12l-8.3 2.2L12 22.5l-2.2-8.3L1.5 12l8.3-2.2Z" fill="currentColor" />
                    </svg>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className={`container ${styles.controls}`}>
        {marquee.unverified && <ReviewFlag />}
        {!reduced && (
          <button type="button" className={styles.toggle} onClick={toggle} aria-pressed={paused}>
            <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
              {paused ? (
                <path d="M3 1.5v9l7.5-4.5Z" fill="currentColor" />
              ) : (
                <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" fill="currentColor" />
              )}
            </svg>
            {paused ? '기술 목록 흐름 재생' : '기술 목록 흐름 멈춤'}
          </button>
        )}
      </div>
    </section>
  )
}
