import { createContext, useContext, useId, useMemo, type ReactNode } from 'react'
import { useReviewMode } from '../hooks/useReviewMode'
import styles from './diagram.module.css'

/**
 * 구조도 공통 문법 (01 나루 원본 SVG 기준).
 * 가로 3단 · 단 제목 · 둥근 상자 · 화살표 · 강조 상자. 색은 모두 tokens.css 의 --dg-* 토큰을 따른다.
 *
 * 화면에 들어올 때의 등장 효과는 DiagramFrame 이 [data-col-title] [data-box] [data-line] [data-label] 을 찾아 붙인다.
 */

interface MarkerIds {
  arrow: string
  arrowDraft: string
  loop: string
  loopDraft: string
}

const MarkerContext = createContext<MarkerIds>({ arrow: '', arrowDraft: '', loop: '', loopDraft: '' })

interface DiagramSvgProps {
  /** viewBox 높이. 너비는 1440 으로 고정 */
  height: number
  title: string
  desc: string
  children: ReactNode
}

export function DiagramSvg({ height, title, desc, children }: DiagramSvgProps) {
  // 같은 구조도가 한 페이지에 여러 번(본문, 확대 화면, 인쇄용) 그려지므로 id 가 겹치지 않게 한다
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ids = useMemo<MarkerIds>(
    () => ({
      arrow: `${uid}-arrow`,
      arrowDraft: `${uid}-arrow-draft`,
      loop: `${uid}-loop`,
      loopDraft: `${uid}-loop-draft`,
    }),
    [uid],
  )

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 1440 ${height}`}
      role="img"
      aria-labelledby={`${uid}-title ${uid}-desc`}
      className={styles.flow}
    >
      <title id={`${uid}-title`}>{title}</title>
      <desc id={`${uid}-desc`}>{desc}</desc>
      <defs>
        {/* 원본과 같은 화살촉 (선 굵기 기준 크기) */}
        <marker id={ids.arrow} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto-start-reverse">
          <path className={styles.head} d="M0 0L7 4L0 8Z" />
        </marker>
        <marker id={ids.arrowDraft} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto-start-reverse">
          <path className={styles.headDraft} d="M0 0L7 4L0 8Z" />
        </marker>
        {/* 굵은 순환 선용 화살촉 (선이 굵어도 커지지 않게 좌표 기준 크기) */}
        <marker
          id={ids.loop}
          markerUnits="userSpaceOnUse"
          markerWidth="24"
          markerHeight="24"
          refX="18"
          refY="12"
          orient="auto-start-reverse"
        >
          <path className={styles.headLoop} d="M0 0L22 12L0 24Z" />
        </marker>
        <marker
          id={ids.loopDraft}
          markerUnits="userSpaceOnUse"
          markerWidth="24"
          markerHeight="24"
          refX="18"
          refY="12"
          orient="auto-start-reverse"
        >
          <path className={styles.headDraft} d="M0 0L22 12L0 24Z" />
        </marker>
      </defs>
      <rect className={styles.canvas} width="1440" height={height} rx="24" />
      <MarkerContext value={ids}>{children}</MarkerContext>
    </svg>
  )
}

interface TextProps {
  x: number
  y: number
  children: ReactNode
}

/** 단 제목: "01 기업 입력과 공공데이터" (번호와 이름 사이는 전각 공백 \u3000) */
export function ColTitle({ x, y = 50, children }: Omit<TextProps, 'y'> & { y?: number }) {
  return (
    <text x={x} y={y} className={styles.tag} data-col-title="">
      {children}
    </text>
  )
}

type BoxVariant = 'plain' | 'em' | 'strong'

interface BoxProps {
  x: number
  y: number
  w: number
  h: number
  /** plain: 흰 상자 / em: 강조 색 / strong: 짙은 색 */
  variant?: BoxVariant
  children?: ReactNode
}

/** 둥근 상자와 그 안의 글 */
export function Box({ x, y, w, h, variant = 'plain', children }: BoxProps) {
  return (
    <g data-box="">
      <rect x={x} y={y} width={w} height={h} rx="16" className={styles[variant]} />
      {children}
    </g>
  )
}

type Tone = 'default' | 'onStrong' | 'onStrongAccent'

const toneClass = (tone: Tone) => (tone === 'default' ? '' : styles[tone])

/** 상자 제목 (26px, 굵게) */
export function H({ x, y, children, tone = 'default' }: TextProps & { tone?: Tone }) {
  return (
    <text x={x} y={y} className={`${styles.h} ${toneClass(tone)}`}>
      {children}
    </text>
  )
}

/** 상자 설명 (21px, 옅은 색) */
export function Sub({ x, y, children }: TextProps) {
  return (
    <text x={x} y={y} className={styles.sub}>
      {children}
    </text>
  )
}

/** 본문 글 (22px) */
export function T({ x, y, children, tone = 'default' }: TextProps & { tone?: Tone }) {
  return (
    <text x={x} y={y} className={toneClass(tone)}>
      {children}
    </text>
  )
}

/** 상자 안 가로 구분선 */
export function Rule({ d }: { d: string }) {
  return <path d={d} className={styles.rule} />
}

interface LineProps {
  d: string
  /** 사실 확인이 끝나지 않은 선. 검토 모드에서 주황색으로 보인다 */
  draft?: boolean
  /** loop: 굵은 순환 선 */
  kind?: 'plain' | 'loop'
  /** 양쪽 화살표 */
  both?: boolean
  /** 화살촉 없이 선만 (합쳐지는 선) */
  plainEnd?: boolean
}

/** 화살표 */
export function Line({ d, draft = false, kind = 'plain', both = false, plainEnd = false }: LineProps) {
  const ids = useContext(MarkerContext)
  const review = useReviewMode()
  const flagged = draft && review
  const marker =
    kind === 'loop' ? (flagged ? ids.loopDraft : ids.loop) : flagged ? ids.arrowDraft : ids.arrow

  return (
    <path
      d={d}
      data-line=""
      data-draft={draft ? '' : undefined}
      className={`${styles.line} ${kind === 'loop' ? styles.loop : ''} ${flagged ? styles.lineDraft : ''}`}
      markerEnd={plainEnd ? undefined : `url(#${marker})`}
      markerStart={both ? `url(#${marker})` : undefined}
    />
  )
}

interface LabelProps extends TextProps {
  anchor?: 'start' | 'middle' | 'end'
}

/** 화살표에 붙는 짧은 말: "수출 서비스 후보만" */
export function Label({ x, y, anchor = 'start', children }: LabelProps) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={styles.tag} data-label="">
      {children}
    </text>
  )
}

/** 구조도 안의 확인 필요 문구. <Draft> 와 같은 규칙으로 ?review=1 에서만 주황색이 된다 */
export function D({ children }: { children: ReactNode }) {
  const review = useReviewMode()
  return (
    <tspan data-draft="" className={review ? styles.draft : undefined}>
      {children}
    </tspan>
  )
}
