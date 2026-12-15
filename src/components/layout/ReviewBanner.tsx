import { Link, useLocation } from 'react-router-dom'
import { renderToStaticMarkup } from 'react-dom/server'
import { cases } from '../../content/cases'
import { reviewCopy } from '../../content/home'
import { CaseDocument } from '../case/CaseDocument'
import { AppLink } from '../ui/AppLink'
import styles from './ReviewBanner.module.css'

/**
 * 케이스별 남은 "확인 필요" 표시 개수.
 * 문서를 한 번 문자열로 그려 본문 <Draft> 와 구조도 안의 표시(data-draft)를 함께 센다.
 * 콘텐츠 파일에서 <Draft> 를 벗기면 숫자가 저절로 줄어든다.
 */
const COUNTS = cases.map((study) => ({
  slug: study.slug,
  no: study.no,
  name: study.card.name,
  count: (renderToStaticMarkup(<CaseDocument study={study} />).match(/data-draft=""/g) ?? []).length,
}))

/** 검토 모드(?review=1)에서만 보이는 맨 위 안내 띠 */
export function ReviewBanner() {
  const { pathname, hash } = useLocation()

  return (
    <aside className={styles.banner} aria-label={reviewCopy.bannerLabel}>
      <p className={styles.legend}>
        <span className={styles.chip}>{reviewCopy.chip}</span> {reviewCopy.legend}
      </p>

      <div className={styles.counts}>
        <span className={styles.countsLabel}>{reviewCopy.remaining}</span>
        <ul className={styles.list}>
          {COUNTS.map((item) => (
            <li key={item.slug}>
              <AppLink
                to={`/projects/${item.slug}`}
                className={styles.count}
                transitionLabel={item.no}
                aria-label={`${item.no} ${item.name}: ${reviewCopy.remaining} ${item.count}${reviewCopy.unit}`}
              >
                <span>{item.no}</span>
                <b>{item.count}</b>
              </AppLink>
            </li>
          ))}
        </ul>
      </div>

      {/* 같은 페이지를 ?review=1 없이 연다 */}
      <Link className={styles.off} to={`${pathname}${hash}`} replace>
        {reviewCopy.off}
      </Link>
    </aside>
  )
}
