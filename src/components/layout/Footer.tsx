import { footer, site } from '../../content/home'
import { profile } from '../../content/profile'
import { AppLink } from '../ui/AppLink'
import styles from './Footer.module.css'

export function Footer() {
  const owner = profile.nameEn || profile.name || site.logo

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className="mono">
          © {footer.year} {owner}
        </p>
        <ul className={styles.links}>
          {profile.github && (
            <li>
              <a className={styles.link} href={profile.github} target="_blank" rel="noreferrer noopener">
                GitHub<span className="sr-only"> (새 창)</span>
              </a>
            </li>
          )}
          {profile.linkedin && (
            <li>
              <a className={styles.link} href={profile.linkedin} target="_blank" rel="noreferrer noopener">
                LinkedIn<span className="sr-only"> (새 창)</span>
              </a>
            </li>
          )}
          <li>
            <AppLink className={styles.link} to="/print">
              {footer.printLabel}
            </AppLink>
          </li>
        </ul>
      </div>
    </footer>
  )
}
