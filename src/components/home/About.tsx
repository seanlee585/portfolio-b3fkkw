import { about, nav } from '../../content/home'
import { RevealTitle, ScrubWords } from '../ui/RevealText'
import { Career } from './Career'
import { Skills } from './Skills'
import { Stats } from './Stats'
import styles from './About.module.css'

/** 소개: 대형 제목, 스크롤 연동 문단, 숫자 타일, 경력과 기술 2단 */
export function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className="container">
        <header className={styles.head}>
          <p className={`mono ${styles.eyebrow}`}>01 — {nav[0].label}</p>
          <RevealTitle id="about-title" text={about.title} />
        </header>

        <ScrubWords className={styles.statement} text={about.statement} />

        <div className={styles.stats}>
          <Stats />
        </div>

        <div className={styles.columns}>
          <Career />
          <Skills />
        </div>
      </div>
    </section>
  )
}
