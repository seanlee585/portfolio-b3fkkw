import styles from './Blobs.module.css'

/** 배경의 흐릿한 색 번짐. 장식이므로 보조기기에는 노출하지 않는다 */
export function Blobs({ variant = 'hero' }: { variant?: 'hero' | 'contact' }) {
  return (
    <div className={`${styles.blobs} ${styles[variant]}`} aria-hidden="true">
      <span className={`${styles.blob} ${styles.b1}`} />
      <span className={`${styles.blob} ${styles.b2}`} />
      <span className={`${styles.blob} ${styles.b3}`} />
      <span className={`${styles.blob} ${styles.b4}`} />
    </div>
  )
}
