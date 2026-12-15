import { CaseDocument, PrintSheet } from '../components/case/CaseDocument'
import { Button } from '../components/ui/Button'
import { printLabels } from '../content/caseLabels'
import { cases } from '../content/cases'
import { footer } from '../content/home'
import { profile } from '../content/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import styles from './PrintAll.module.css'

/** 표지: 이름, 직함, 연락처, 프로젝트 목차. 값이 없는 항목은 그리지 않는다 */
function Cover() {
  const contacts = [
    { label: 'Email', value: profile.email },
    { label: 'GitHub', value: profile.github },
    { label: 'LinkedIn', value: profile.linkedin },
  ].filter((item) => item.value)

  return (
    <section className={styles.cover}>
      <header className={styles.coverHead}>
        <span>{printLabels.coverKicker}</span>
        <span>{footer.year}</span>
      </header>

      <div className={styles.coverTitle}>
        {profile.name && (
          <p className={styles.name}>
            {profile.name}
            {profile.nameEn && <span className={styles.nameEn}>{profile.nameEn}</span>}
          </p>
        )}
        <h2 className={styles.headline}>{profile.headline}</h2>
        <p className={styles.role}>
          {profile.org}
          {'　·　'}
          {profile.role}
        </p>
        {contacts.length > 0 && (
          <dl className={styles.contacts}>
            {contacts.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className={styles.toc}>
        <h3 className={styles.tocTitle}>{printLabels.tocTitle}</h3>
        <ol>
          {cases.map((study) => (
            <li key={study.slug}>
              <span className={styles.tocNo}>{study.no}</span>
              <span className={styles.tocBody}>
                <b>{study.card.name}</b>
                <span>{study.card.oneLine}</span>
              </span>
              <span className={styles.tocMetric}>{study.card.keyMetric}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** 인쇄용 통합 페이지: 표지 1쪽 + 케이스 스터디 5쪽 */
export function Component() {
  usePageMeta(printLabels.pageTitle)

  return (
    <main id="main" className={styles.page}>
      <div className={`container ${styles.toolbar}`} data-screen-only="">
        <div>
          <h1 className={styles.heading}>{printLabels.pageTitle}</h1>
          <p className={styles.help}>{printLabels.toolbar}</p>
        </div>
        <Button onClick={() => window.print()}>{printLabels.printButton}</Button>
      </div>

      <div className={`print-root ${styles.sheets}`} data-theme="light">
        <PrintSheet preview>
          <Cover />
        </PrintSheet>
        {cases.map((study) => (
          <PrintSheet key={study.slug} preview>
            <CaseDocument study={study} />
          </PrintSheet>
        ))}
      </div>
    </main>
  )
}
