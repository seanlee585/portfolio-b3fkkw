import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface NumberPart {
  from: number
  to: number
  decimals: number
  grouped: boolean
}

interface TextTarget {
  node: Text
  original: string
  /** 숫자 사이사이의 글자 조각. pieces[i] 다음에 numbers[i] 가 온다 */
  pieces: string[]
  numbers: NumberPart[]
}

const NUMBER = /\d[\d,]*(?:\.\d+)?/g

function format(value: number, part: NumberPart): string {
  const fixed = value.toFixed(part.decimals)
  if (!part.grouped) return fixed
  const [int, frac] = fixed.split('.')
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return frac ? `${withCommas}.${frac}` : withCommas
}

/**
 * 글자 노드에서 숫자를 찾아 "어디서부터 올라갈지" 정한다.
 * - "10 → 2", "57.90% → 66.52%" 처럼 화살표로 이어진 값은 앞 숫자는 그대로 두고
 *   뒤 숫자가 앞 숫자에서 출발해 제 값에 도착한다.
 * - 그 밖의 숫자는 0 에서 출발한다.
 */
function collect(root: HTMLElement): TextTarget[] {
  const targets: TextTarget[] = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.nodeValue ?? ''
    const matches = [...text.matchAll(NUMBER)]
    if (!matches.length) continue

    const pieces: string[] = []
    const numbers: NumberPart[] = []
    let cursor = 0

    matches.forEach((match, i) => {
      const raw = match[0]
      const start = match.index
      const between = text.slice(cursor, start)
      pieces.push(between)

      const to = parseFloat(raw.replace(/,/g, ''))
      const decimals = raw.includes('.') ? raw.split('.')[1].length : 0
      const next = matches[i + 1]
      const afterGap = text.slice(start + raw.length, next ? next.index : text.length)
      const leadsArrow = Boolean(next) && afterGap.includes('→')
      const followsArrow = i > 0 && between.includes('→')

      let from = 0
      if (leadsArrow) from = to
      else if (followsArrow) from = numbers[i - 1].to

      numbers.push({ from, to, decimals, grouped: raw.includes(',') })
      cursor = start + raw.length
    })
    pieces.push(text.slice(cursor))

    targets.push({ node: node as Text, original: text, pieces, numbers })
  }
  return targets
}

interface CountUpProps {
  children: ReactNode
  className?: string
}

/**
 * 화면에 들어올 때 안쪽 숫자가 올라간다. 글자 안에 <Draft> 같은 태그가 섞여 있어도 된다.
 * 애니메이션이 끝나거나 컴포넌트가 사라질 때 글자는 원래 문자열로 정확히 되돌아간다.
 */
export function CountUp({ children, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const root = ref.current
      if (!root || reduced) return

      const targets = collect(root).filter((t) => t.numbers.some((n) => n.from !== n.to))
      if (!targets.length) return

      const state = { t: 0 }
      const restore = () => {
        targets.forEach((t) => {
          t.node.nodeValue = t.original
        })
      }
      const render = () => {
        targets.forEach((t) => {
          let out = ''
          t.numbers.forEach((n, i) => {
            out += t.pieces[i] + format(n.from + (n.to - n.from) * state.t, n)
          })
          t.node.nodeValue = out + t.pieces[t.pieces.length - 1]
        })
      }

      render()
      gsap.to(state, {
        t: 1,
        duration: 1.8,
        ease: 'power3.out',
        onUpdate: render,
        onComplete: restore,
        scrollTrigger: { trigger: root, start: 'top 90%', once: true },
      })

      return restore
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  )
}
