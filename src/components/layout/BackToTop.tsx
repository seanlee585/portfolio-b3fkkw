import { useEffect, useState } from 'react'
import { scrollToTarget } from '../../hooks/useLenis'
import styles from './BackToTop.module.css'

const SHOW_AFTER = 600

/** 맨 위로 버튼. 일정 이상 스크롤하면 오른쪽 아래에 나타난다 */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setVisible(window.scrollY > SHOW_AFTER)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
    }
  }, [])

  return (
    <button
      type="button"
      className={styles.button}
      data-visible={visible}
      onClick={() => scrollToTarget(0)}
      aria-label="맨 위로"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
        <path
          d="M10 16V4M4.5 9.5 10 4l5.5 5.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
