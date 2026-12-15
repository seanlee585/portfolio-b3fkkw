import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './RevealText.module.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface RevealTitleProps {
  /** "\n" 으로 줄을 나눌 수 있다 */
  text: string
  id?: string
  className?: string
  /** 글자 테두리만 그리는 변형 */
  outline?: boolean
}

/**
 * 대형 섹션 제목. 스크롤에 맞춰 글자가 하나씩 아래에서 올라온다(scrub).
 * 보조기기에는 aria-label 로 온전한 문장을 주고, 쪼갠 글자는 숨긴다.
 */
export function RevealTitle({ text, id, className, outline }: RevealTitleProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const el = ref.current
      if (!el || reduced) return
      gsap.fromTo(
        el.querySelectorAll('[data-char]'),
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'power3.out',
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 50%', scrub: 0.6 },
        },
      )
    },
    { scope: ref, dependencies: [reduced, text] },
  )

  // "\n" 은 줄바꿈이다. 줄마다 블록으로 나눠 그린다
  const lines = text.split('\n')
  return (
    <h2
      ref={ref}
      id={id}
      aria-label={lines.join(' ')}
      className={`${styles.title} ${outline ? styles.outline : ''} ${className ?? ''}`}
    >
      {lines.map((line, li) => {
        const words = line.split(' ')
        return (
          <span key={`${line}-${li}`} className={styles.row} aria-hidden="true">
            {words.map((word, wi) => (
              <span key={`${word}-${wi}`}>
                <span className={styles.word}>
                  {Array.from(word).map((char, ci) => (
                    <span key={ci} data-char="" className={styles.char}>
                      {char}
                    </span>
                  ))}
                </span>
                {wi < words.length - 1 ? ' ' : null}
              </span>
            ))}
          </span>
        )
      })}
    </h2>
  )
}

interface ScrubWordsProps {
  text: string
  className?: string
}

/**
 * 큰 소개 문단. 스크롤 위치에 따라 단어 단위로 흐린 색에서 본문 색으로 바뀐다(scrub).
 * 글자 자체는 항상 문서에 있으므로 움직임을 끄면 처음부터 본문 색으로 보인다.
 */
export function ScrubWords({ text, className }: ScrubWordsProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      const el = ref.current
      if (!el || reduced) return
      gsap.fromTo(
        el.querySelectorAll('[data-word]'),
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: 0.4 },
        },
      )
    },
    { scope: ref, dependencies: [reduced, text] },
  )

  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span data-word="" className={styles.scrubWord}>
            {word}
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </p>
  )
}
