import { useTheme } from '../../hooks/useTheme'
import styles from './ThemeToggle.module.css'

/** 화면 밝기 전환. 버튼 이름은 "누르면 어떻게 되는지"를 말한다 */
export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const next = theme === 'dark' ? '밝은' : '어두운'

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label={`${next} 화면으로 전환`}
      title={`${next} 화면으로 전환`}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" className={styles.icon}>
        {theme === 'dark' ? (
          <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
          </g>
        ) : (
          <path
            d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        )}
      </svg>
    </button>
  )
}
