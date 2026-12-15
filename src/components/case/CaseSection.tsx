import type { CSSProperties, ReactNode } from 'react'
import { caseSections, type CaseSectionId } from '../../content/caseLabels'
import type { CaseCard, CaseMetric, RichText } from '../../content/types'
import { CountUp } from '../ui/CountUp'
import styles from './CaseSection.module.css'

interface CaseSectionProps {
  id: CaseSectionId
  /** 본문 폭을 넓게 쓴다 (구조도) */
  wide?: boolean
  children: ReactNode
}

/** 케이스 스터디의 한 섹션: 번호, 섹션 이름(h2), 내용 */
export function CaseSection({ id, wide = false, children }: CaseSectionProps) {
  const index = caseSections.findIndex((section) => section.id === id)
  const section = caseSections[index]

  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <header className={styles.head} data-reveal="">
        <span className={styles.index} aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h2 id={`${id}-title`} className={styles.heading}>
          {section.label}
        </h2>
      </header>
      <div className={wide ? styles.wide : styles.body}>{children}</div>
    </section>
  )
}

/** 섹션의 본문 문단 */
export function CaseLead({ children }: { children: RichText }) {
  return (
    <p className={styles.lead} data-reveal="">
      {children}
    </p>
  )
}

/** 접근·운영의 카드 (2~3장). 장수에 맞춰 열 수가 정해진다 */
export function CardGrid({ cards }: { cards: CaseCard[] }) {
  const cols = { '--cols': Math.min(Math.max(cards.length, 1), 3) } as CSSProperties
  return (
    <ul className={styles.cards} style={cols} data-stagger="">
      {cards.map((card, i) => (
        <li key={i} className={styles.card}>
          <span className={styles.cardIndex} aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className={styles.cardTitle}>{card.title}</h3>
          <p className={styles.cardBody}>{card.body}</p>
        </li>
      ))}
    </ul>
  )
}

/** 결과 지표 타일. 화면에 들어올 때 숫자가 올라간다 */
export function MetricTiles({ metrics }: { metrics: CaseMetric[] }) {
  return (
    <ul className={styles.metrics} data-stagger="">
      {metrics.map((metric, i) => (
        <li key={i} className={styles.metric}>
          <p className={styles.metricLabel}>{metric.label}</p>
          <p className={styles.metricValue}>
            <CountUp className={styles.value}>{metric.value}</CountUp>
            {metric.delta && (
              <>
                {' '}
                <CountUp className={styles.delta}>{metric.delta}</CountUp>
              </>
            )}
          </p>
        </li>
      ))}
    </ul>
  )
}

/** 결과 아래의 작은 설명 */
export function CaseNote({ children }: { children: RichText }) {
  return (
    <p className={styles.note} data-reveal="">
      {children}
    </p>
  )
}
