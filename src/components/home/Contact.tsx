import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { contact } from '../../content/home'
import { profile } from '../../content/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Button } from '../ui/Button'
import { Blobs } from './Blobs'
import styles from './Contact.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // 클립보드 API 를 쓸 수 없는 환경(권한 없음, 비보안 주소)을 위한 대체 방법
    const field = document.createElement('textarea')
    field.value = text
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.opacity = '0'
    document.body.appendChild(field)
    field.select()
    const ok = document.execCommand('copy')
    field.remove()
    return ok
  }
}

/**
 * 연락처: 세 줄짜리 대형 문장, 메일 보내기, 주소 복사(복사 후 "복사됨").
 * 이메일·GitHub·LinkedIn 은 profile.ts 에 값이 있을 때만 그린다.
 */
export function Contact() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)

  useGSAP(
    () => {
      if (reduced) return
      gsap
        .timeline({
          defaults: { ease: 'power4.out' },
          scrollTrigger: { trigger: ref.current, start: 'top 68%', once: true },
        })
        .from('[data-line]', { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from('[data-fade]', { y: 28, opacity: 0, duration: 0.9, stagger: 0.1 }, '-=0.7')
    },
    { scope: ref, dependencies: [reduced] },
  )

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const handleCopy = async () => {
    if (!(await copyText(profile.email))) return
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  const links = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
  ].filter((link) => link.href)

  return (
    <section ref={ref} id="contact" className={styles.section} aria-labelledby="contact-title">
      <Blobs variant="contact" />

      <div className={`container ${styles.inner}`}>
        <p className={`mono ${styles.eyebrow}`}>04 — {contact.eyebrow}</p>

        <h2 id="contact-title" className={styles.title}>
          {contact.headline.map((line, i) => (
            <span key={line} className={styles.mask}>
              <span className={styles.line} data-line="">
                {line}
              </span>
              {i < contact.headline.length - 1 ? ' ' : null}
            </span>
          ))}
        </h2>

        <p className={styles.sub} data-fade="">
          {contact.sub}
        </p>

        {profile.email && (
          <p className={styles.emailRow} data-fade="">
            <a className={styles.email} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>
        )}

        {(profile.email || links.length > 0) && (
          <div className={styles.actions} data-fade="">
            {profile.email && (
              <>
                <Button href={`mailto:${profile.email}`} arrow>
                  {contact.mailLabel}
                </Button>
                <Button variant="ghost" onClick={handleCopy} data-copied={copied}>
                  {copied ? contact.copiedLabel : contact.copyLabel}
                </Button>
                {/* 복사 결과를 보조기기에 알린다 */}
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? '이메일 주소를 복사했습니다.' : ''}
                </span>
              </>
            )}
            {links.map((link) => (
              <a key={link.label} className={styles.link} href={link.href} target="_blank" rel="noreferrer noopener">
                {link.label}
                <span className="sr-only"> (새 창)</span>
                <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M3 9l6-6M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
