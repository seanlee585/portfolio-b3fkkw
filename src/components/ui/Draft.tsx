import type { ReactNode } from 'react'
import { useReviewMode } from '../../hooks/useReviewMode'
import styles from './Draft.module.css'

/**
 * 사실 확인이 끝나지 않은 내용.
 * 평소에는 일반 글자로 보이고, 주소에 ?review=1 이 붙었을 때만 주황색으로 표시된다.
 * 확인이 끝난 문장은 이 태그만 벗기면 된다.
 */
export function Draft({ children }: { children: ReactNode }) {
  const review = useReviewMode()
  return (
    <span data-draft="" className={review ? styles.on : undefined}>
      {children}
    </span>
  )
}
