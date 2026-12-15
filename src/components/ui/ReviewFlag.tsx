import { reviewCopy } from '../../content/home'
import { useReviewMode } from '../../hooks/useReviewMode'
import styles from './ReviewFlag.module.css'

/** 메인 페이지에서 사실 확인이 끝나지 않은 묶음에 붙는 표시. ?review=1 에서만 보인다 */
export function ReviewFlag({ tone = 'default' }: { tone?: 'default' | 'onDark' }) {
  const review = useReviewMode()
  if (!review) return null
  return (
    <span className={`${styles.flag} ${tone === 'onDark' ? styles.onDark : ''}`} data-review-flag="">
      ⚠ {reviewCopy.flag}
    </span>
  )
}
