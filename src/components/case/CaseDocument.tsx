import { Fragment, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { caseSections } from '../../content/caseLabels'
import type { CaseCard, CaseStudy } from '../../content/types'
import styles from './CaseDocument.module.css'

const LABEL = Object.fromEntries(caseSections.map((s) => [s.id, s.label])) as Record<
  (typeof caseSections)[number]['id'],
  string
>

function Cards({ cards }: { cards: CaseCard[] }) {
  // 카드가 2장이면 2열, 3장이면 3열
  const cols = { '--cols': Math.min(Math.max(cards.length, 1), 3) } as CSSProperties
  return (
    <div className={styles.grid} style={cols}>
      {cards.map((card, i) => (
        <article key={i}>
          <h4>{card.title}</h4>
          <p>{card.body}</p>
        </article>
      ))}
    </div>
  )
}

/**
 * 인쇄용 문서. 원본 HTML(NARU-portfolio.html)과 같은 밝은 문서 레이아웃이다.
 * 화면용 페이지와 같은 데이터(src/content/cases)를 그대로 쓴다.
 * 페이지에 h1 이 하나만 있도록 여기서는 제목을 h2 로 쓴다.
 */
export function CaseDocument({ study }: { study: CaseStudy }) {
  const { Diagram } = study

  return (
    <article className={styles.doc}>
      <header className={styles.head}>
        <span>
          {study.no}
          {'　 '}
          {study.label}
        </span>
        <span>{study.context}</span>
      </header>

      <h2 className={styles.title}>{study.title}</h2>
      <p className={styles.summary}>
        {study.summary.map((item, i) => (
          <Fragment key={i}>
            {i > 0 ? '　｜　' : null}
            {item}
          </Fragment>
        ))}
      </p>

      <section className={styles.row}>
        <h3>{LABEL.situation}</h3>
        <p>{study.situation}</p>
      </section>
      <section className={styles.row}>
        <h3>{LABEL.role}</h3>
        <p>{study.role}</p>
      </section>

      <section className={`${styles.row} ${styles.sep}`}>
        <h3>{LABEL.approach}</h3>
        <p>{study.approach.lead}</p>
      </section>
      <Cards cards={study.approach.cards} />

      <figure className={styles.figure}>
        <Diagram />
      </figure>

      <section className={styles.row}>
        <h3>{LABEL.result}</h3>
        <p>{study.result.lead}</p>
      </section>
      <div className={styles.metrics}>
        {study.result.metrics.map((metric, i) => (
          <div key={i} className={styles.metric}>
            {metric.label}
            <span className={styles.value}>
              {metric.value}
              {metric.delta ? (
                <>
                  {'　'}
                  <em>{metric.delta}</em>
                </>
              ) : null}
            </span>
          </div>
        ))}
      </div>
      {study.result.note ? <p className={styles.note}>{study.result.note}</p> : null}

      <section className={`${styles.row} ${styles.sep}`}>
        <h3>{LABEL.operation}</h3>
        <p>{study.operation.lead}</p>
      </section>
      <Cards cards={study.operation.cards} />
    </article>
  )
}

/** 문서 폭(px). 원본과 같다 */
const DOC_WIDTH = 1080
/** 원본의 인쇄 배율 */
const BASE_ZOOM = 0.72
/** A4 세로(96dpi 기준 1122.5px)에서 반올림 여유를 뺀 값 */
const SAFE_HEIGHT = 1112

interface PrintSheetProps {
  children: ReactNode
  /** true: 화면에도 보여 준다(/print). 화면 폭에 맞춰 줄여서 그린다 */
  preview?: boolean
}

/**
 * A4 한 쪽. 안쪽 내용의 높이를 재서, 원본 배율(0.72)로도 한 쪽을 넘으면
 * 넘지 않을 만큼만 더 줄인다. 배율은 인쇄할 때만 적용된다.
 */
export function PrintSheet({ children, preview = false }: PrintSheetProps) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const outerEl = outer.current
    const innerEl = inner.current
    if (!outerEl || !innerEl) return

    const update = () => {
      // 인쇄 중에는 다시 재지 않는다 (배율이 걸린 상태의 높이를 재면 값이 틀어진다)
      if (window.matchMedia('print').matches) return
      const height = innerEl.offsetHeight
      if (!height) return
      const fit = Math.min(BASE_ZOOM, SAFE_HEIGHT / height)
      outerEl.style.setProperty('--fit', fit.toFixed(4))
      if (preview) {
        const scale = Math.min(1, outerEl.clientWidth / DOC_WIDTH)
        outerEl.style.setProperty('--preview', scale.toFixed(4))
        outerEl.style.setProperty('--preview-h', `${Math.ceil(height * scale)}px`)
      }
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(innerEl)
    observer.observe(outerEl)
    return () => observer.disconnect()
  }, [preview])

  return (
    <div ref={outer} className={`${styles.sheet} ${preview ? styles.preview : ''}`} data-sheet="">
      <div ref={inner} className={styles.sheetInner}>
        {children}
      </div>
    </div>
  )
}

/**
 * 케이스 스터디 페이지에 숨겨 두는 인쇄용 문서.
 * 화면과 보조기기에는 보이지 않고, 인쇄할 때만 화면용 페이지 대신 출력된다.
 */
export function PrintOnly({ study }: { study: CaseStudy }) {
  return (
    <div className={`print-root ${styles.hidden}`} data-theme="light" aria-hidden="true" inert>
      <PrintSheet>
        <CaseDocument study={study} />
      </PrintSheet>
    </div>
  )
}
