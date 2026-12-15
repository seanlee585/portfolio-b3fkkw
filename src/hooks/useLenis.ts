import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

/** 앱 전체에서 하나만 쓰는 Lenis 인스턴스. "움직임 줄이기"에서는 null 이다 */
let lenis: Lenis | null = null
let lockCount = 0

function topOffset(): number {
  const styles = getComputedStyle(document.documentElement)
  const header = parseFloat(styles.getPropertyValue('--header-h')) || 72
  const banner = parseFloat(styles.getPropertyValue('--banner-h')) || 0
  return header + banner
}

/**
 * 부드러운 스크롤. 최상위 레이아웃에서 한 번만 호출한다.
 * GSAP ticker 로 Lenis 를 돌리고, 스크롤마다 ScrollTrigger 를 갱신한다.
 */
export function useLenisSetup(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return

    const instance = new Lenis({ autoRaf: false, lerp: 0.1, wheelMultiplier: 1 })
    lenis = instance
    if (lockCount > 0) instance.stop()

    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      instance.destroy()
      if (lenis === instance) lenis = null
    }
  }, [enabled])
}

interface ScrollOptions {
  /** true 면 애니메이션 없이 바로 이동 */
  immediate?: boolean
  /** 고정 헤더만큼 띄울지 (기본 true) */
  offsetHeader?: boolean
  /** 추가 여백(px). 양수면 대상보다 위에서 멈춘다 */
  gap?: number
}

/**
 * 섹션이나 좌표로 이동. Lenis 가 없으면(움직임 줄이기) 브라우저 기본 스크롤을 쓴다.
 * 고정 헤더 높이는 여기서 뺀다. Lenis 가 CSS 의 scroll-padding-top / scroll-margin-top 도
 * 따로 더하므로, 그 두 속성은 스타일에 두지 않는다(두면 두 번 빠진다).
 */
export function scrollToTarget(target: number | string | HTMLElement, options: ScrollOptions = {}) {
  const { immediate = false, offsetHeader = true, gap = 0 } = options
  const isNumber = typeof target === 'number'
  const offset = isNumber || !offsetHeader ? -gap : -(topOffset() + gap)

  if (lenis) {
    // 페이지가 막 바뀐 직후에는 Lenis 가 이전 페이지 높이를 한계로 기억하고 있다. 먼저 다시 잰다
    if (immediate) lenis.resize()
    lenis.scrollTo(target, {
      offset,
      immediate,
      force: true,
      duration: 1.2,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    })
    return
  }

  let top: number
  if (isNumber) {
    top = target
  } else {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
    if (!el) return
    top = el.getBoundingClientRect().top + window.scrollY
  }
  window.scrollTo({ top: Math.max(0, top + offset), behavior: 'instant' })
}

/** 모달이 열려 있는 동안 뒤 화면 스크롤을 잠근다. 여러 번 잠가도 짝이 맞으면 풀린다 */
export function lockScroll() {
  lockCount += 1
  if (lockCount === 1) {
    lenis?.stop()
    document.documentElement.setAttribute('data-scroll-lock', '')
  }
}

export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) {
    lenis?.start()
    document.documentElement.removeAttribute('data-scroll-lock')
  }
}
