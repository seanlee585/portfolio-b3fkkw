import { useEffect, useRef, useState, type ComponentType } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { caseLabels } from '../../content/caseLabels'
import { lockScroll, unlockScroll } from '../../hooks/useLenis'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './DiagramFrame.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface DiagramFrameProps {
  Diagram: ComponentType
}

/**
 * 구조도 틀.
 * - 화면에 들어오면 상자가 순서대로 나타나고 화살표가 그려진다.
 * - 누르면 전체 화면으로 확대된다. Esc 와 닫기 버튼으로 닫히고, 열려 있는 동안 초점은 안에 머문다(<dialog>).
 * - 좁은 화면에서는 가로로 밀어 본다.
 */
export function DiagramFrame({ Diagram }: DiagramFrameProps) {
  const figure = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const root = figure.current?.querySelector<HTMLElement>('[data-canvas]')
      if (!root || reduced) return

      const titles = root.querySelectorAll('[data-col-title]')
      const boxes = root.querySelectorAll('[data-box]')
      const lines = Array.from(root.querySelectorAll<SVGPathElement>('[data-line]'))
      const labels = root.querySelectorAll('[data-label]')

      // 화살표는 길이만큼 감춰 두었다가 풀어 그린다
      lines.forEach((line) => {
        const length = line.getTotalLength()
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length, opacity: 0 })
      })

      gsap
        .timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: root, start: 'top 78%', once: true },
        })
        .from(titles, { opacity: 0, y: 10, duration: 0.5, stagger: 0.08 })
        .from(boxes, { opacity: 0, y: 18, duration: 0.6, stagger: 0.07 }, '-=0.3')
        .to(lines, { opacity: 1, duration: 0.15, stagger: 0.09 }, '-=0.25')
        .to(
          lines,
          {
            strokeDashoffset: 0,
            duration: 0.7,
            ease: 'power2.inOut',
            stagger: 0.09,
            // 다 그린 뒤에는 점선 설정을 지워 원래 선으로 돌려놓는다
            onComplete: () => gsap.set(lines, { clearProps: 'strokeDasharray,strokeDashoffset' }),
          },
          '<',
        )
        .from(labels, { opacity: 0, duration: 0.4, stagger: 0.06 }, '-=0.35')
    },
    { scope: figure, dependencies: [reduced] },
  )

  // 확대 화면 열기: 모달로 띄우고 뒤 화면 스크롤을 잠근다
  useEffect(() => {
    if (!open) return
    const el = dialog.current
    if (el && !el.open) el.showModal()
    lockScroll()
    return unlockScroll
  }, [open])

  const close = () => dialog.current?.close()

  return (
    <figure ref={figure} className={styles.figure} data-reveal="">
      <div
        className={styles.scroller}
        tabIndex={0}
        role="group"
        aria-label={caseLabels.diagramScroll}
        data-lenis-prevent-touch=""
      >
        <div className={styles.canvas} data-canvas="" onClick={() => setOpen(true)}>
          <Diagram />
        </div>
      </div>

      <figcaption className={styles.caption}>
        <span className={styles.captionText}>
          {caseLabels.diagramFigure}
          <span className={styles.swipe}> · {caseLabels.swipeHint}</span>
        </span>
        <button type="button" className={styles.open} onClick={() => setOpen(true)} aria-haspopup="dialog">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path
              d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {caseLabels.zoomOpen}
        </button>
      </figcaption>

      <dialog
        ref={dialog}
        className={styles.zoom}
        aria-label={caseLabels.zoomDialog}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // 그림 바깥(바탕)을 누르면 닫는다
          if (event.target === event.currentTarget) close()
        }}
      >
        {open && (
          <div className={styles.zoomInner}>
            <div className={styles.zoomBar}>
              <span className={styles.captionText}>{caseLabels.diagramFigure}</span>
              <button type="button" className={styles.close} onClick={close} autoFocus>
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                  <path d="M3 3l10 10M13 3 3 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
                <span>{caseLabels.zoomClose}</span>
                <kbd className={styles.kbd} aria-hidden="true">
                  Esc
                </kbd>
              </button>
            </div>
            <div className={styles.zoomBody} data-lenis-prevent="" tabIndex={0} role="group" aria-label={caseLabels.diagramFigure}>
              <div className={styles.zoomCanvas}>
                <Diagram />
              </div>
            </div>
          </div>
        )}
      </dialog>
    </figure>
  )
}
