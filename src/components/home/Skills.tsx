import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { about } from '../../content/home'
import { profile } from '../../content/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Chip } from '../ui/Chip'
import { ReviewFlag } from '../ui/ReviewFlag'
import styles from './Skills.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** 묶음별 기술 칩과 자격, 수상, 학력 */
export function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return
      gsap.utils.toArray<HTMLElement>('[data-block]').forEach((block) => {
        gsap.from(block, {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: block, start: 'top 88%', once: true },
        })
      })
    },
    { scope: ref, dependencies: [reduced] },
  )

  return (
    <div ref={ref} className={styles.skills}>
      <h3 className={styles.heading}>
        {about.skillsTitle} {about.skills.unverified && <ReviewFlag />}
      </h3>

      <dl className={styles.groups}>
        {about.skills.groups.map((group) => (
          <div key={group.name} className={styles.group} data-block="">
            <dt className={`mono ${styles.groupName}`}>{group.name}</dt>
            <dd className={styles.chips}>
              {group.items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <div className={styles.extra} data-block="">
        <h4 className={styles.subheading}>{about.certificatesTitle}</h4>
        <ul className={styles.rows}>
          {profile.certificates.map((cert) => (
            <li key={cert.name} className={styles.rowItem}>
              <span>{cert.name}</span>
              <span className={`mono ${styles.year}`}>{cert.year}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.extra} data-block="">
        <h4 className={styles.subheading}>{about.awardsTitle}</h4>
        <ul className={styles.rows}>
          {profile.awards.map((award) => (
            <li key={award.name} className={styles.rowItem}>
              <span>{award.name}</span>
              <span className={`mono ${styles.year}`}>{award.year}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.extra} data-block="">
        <h4 className={styles.subheading}>{about.educationTitle}</h4>
        <ul className={styles.rows}>
          {profile.education.map((edu) => (
            <li key={edu.text} className={styles.rowItem}>
              <span>{edu.text}</span>
              <span className={`mono ${styles.year}`}>{edu.year}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
