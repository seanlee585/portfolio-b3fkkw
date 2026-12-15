import { notFound } from '../../content/caseLabels'
import { usePageMeta } from '../../hooks/usePageMeta'
import { AppLink } from '../ui/AppLink'
import styles from './NotFoundView.module.css'

/** 없는 주소에서 보여 주는 화면. 메인으로 돌아가는 링크가 있다 */
export function NotFoundView() {
  usePageMeta(notFound.title)

  return (
    <main id="main" className={styles.main}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.code} aria-hidden="true">
          {notFound.code}
        </p>
        <h1 className={styles.title}>{notFound.title}</h1>
        <p className={styles.body}>{notFound.body}</p>
        <AppLink to="/" className={styles.action}>
          {notFound.action}
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path
              d="M3 8h9M8.5 4l4 4-4 4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </AppLink>
      </div>
    </main>
  )
}
