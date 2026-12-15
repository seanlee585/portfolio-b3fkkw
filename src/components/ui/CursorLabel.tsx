import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './CursorLabel.module.css'

interface CursorLabelProps {
  /** 이 영역 안의 [data-cursor] 요소 위에서만 라벨이 나타난다 */
  scope: RefObject<HTMLElement | null>
  label: string
}

/**
 * 커서를 따라다니는 원형 라벨. 마우스가 있는 기기에서만 그린다(터치 기기에서는 쓰지 않는다).
 * 장식이므로 보조기기에는 노출하지 않는다.
 */
export function CursorLabel({ scope, label }: CursorLabelProps) {
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const area = scope.current
    if (!el || !area || !finePointer) return

    const follow = reduced ? 0 : 0.45
    const xTo = gsap.quickTo(el, 'x', { duration: follow, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: follow, ease: 'power3.out' })
    let visible = false
    let lastX = 0
    let lastY = 0
    let frame = 0

    const setVisible = (next: boolean) => {
      if (next === visible) return
      visible = next
      gsap.to(el, {
        scale: next ? 1 : 0,
        opacity: next ? 1 : 0,
        duration: reduced ? 0 : 0.4,
        ease: 'power3.out',
        overwrite: 'auto',
      })
    }

    const overTarget = (node: Element | null) => Boolean(node?.closest('[data-cursor]')) && area.contains(node)

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      lastX = event.clientX
      lastY = event.clientY
      if (!visible) {
        // 처음 나타날 때는 멀리서 날아오지 않도록 위치를 바로 맞춘다
        gsap.set(el, { x: lastX, y: lastY })
      }
      xTo(lastX)
      yTo(lastY)
      setVisible(overTarget(event.target as Element))
    }

    // 스크롤로 카드가 커서 밑을 지나갈 때도 상태를 맞춘다
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        if (visible || lastX || lastY) setVisible(overTarget(document.elementFromPoint(lastX, lastY)))
      })
    }

    const onLeave = () => setVisible(false)

    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 })
    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      if (frame) cancelAnimationFrame(frame)
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
      gsap.killTweensOf(el)
    }
  }, [scope, finePointer, reduced])

  if (!finePointer) return null

  return (
    <div ref={ref} className={styles.cursor} aria-hidden="true">
      {label}
    </div>
  )
}
