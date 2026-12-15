import { caseLabels } from '../../content/caseLabels'
import { getNeighbors } from '../../content/cases'
import type { CaseStudy } from '../../content/types'
import { AppLink } from '../ui/AppLink'
import styles from './PrevNext.module.css'

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={styles.arrow}
      viewBox="0 0 48 24"
      width="48"
      height="24"
      aria-hidden="true"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d="M0 12h45M36 3l9 9-9 9" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function NeighborLink({ study, kind }: { study: CaseStudy; kind: 'prev' | 'next' }) {
  return (
    <AppLink
      to={`/projects/${study.slug}`}
      className={`${styles.link} ${kind === 'next' ? styles.next : ''}`}
      transitionLabel={study.no}
      rel={kind}
    >
      <span className={styles.kicker}>
        <span className={styles.arrowWrap} data-kind={kind}>
          <Arrow flip={kind === 'prev'} />
        </span>
        {kind === 'prev' ? caseLabels.prev : caseLabels.next}
      </span>
      <span className={styles.name}>
        <span className={styles.no}>{study.no}</span>
        {study.card.name}
      </span>
    </AppLink>
  )
}

/** 케이스 스터디 하단: 이전·다음 프로젝트(큰 제목 링크)와 포트폴리오로 돌아가기 */
export function PrevNext({ slug }: { slug: string }) {
  const { prev, next } = getNeighbors(slug)

  return (
    <nav className={styles.nav} aria-label={caseLabels.otherProjects}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.pair}>
          <NeighborLink study={prev} kind="prev" />
          <NeighborLink study={next} kind="next" />
        </div>
        <p className={styles.backRow}>
          <AppLink to="/" className={styles.back}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            {caseLabels.back}
          </AppLink>
        </p>
      </div>
    </nav>
  )
}
