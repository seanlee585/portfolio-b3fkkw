import { useLayoutEffect, useRef, type MouseEvent } from 'react'
import { caseLabels, caseSections } from '../../content/caseLabels'
import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToTarget } from '../../hooks/useLenis'
import styles from './CaseSectionNav.module.css'

const IDS: readonly string[] = caseSections.map((section) => section.id)

/** CSS(CaseSectionNav.module.css)의 미디어 쿼리와 같아야 한다 */
const TABS = '(max-width: 1023px)'

/**
 * 케이스 스터디 섹션 목차.
 * 넓은 화면에서는 왼쪽에 고정(sticky)되고, 좁은 화면에서는 헤더 아래 가로 스크롤 탭이 된다.
 * 지금 보고 있는 섹션에 표시가 붙는다.
 */
export function CaseSectionNav() {
  const nav = useRef<HTMLElement>(null)
  const list = useRef<HTMLOListElement>(null)
  const active = useActiveSection(IDS, 0.45) ?? IDS[0]

  // 표시 막대를 현재 항목 위치로 옮기고, 탭 모드에서는 현재 탭이 보이게 가로로 민다
  useLayoutEffect(() => {
    const listEl = list.current
    const link = listEl?.querySelector<HTMLElement>(`[data-id="${active}"]`)
    if (!listEl || !link) return

    const place = () => {
      listEl.style.setProperty('--marker-y', `${link.offsetTop}px`)
      listEl.style.setProperty('--marker-h', `${link.offsetHeight}px`)
      listEl.style.setProperty('--marker-x', `${link.offsetLeft}px`)
      listEl.style.setProperty('--marker-w', `${link.offsetWidth}px`)
    }
    place()

    if (window.matchMedia(TABS).matches) {
      const left = link.offsetLeft - (listEl.clientWidth - link.offsetWidth) / 2
      listEl.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
    }

    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [active])

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    // 탭 모드에서는 헤더 아래에 탭 띠가 한 줄 더 붙어 있다
    const tabs = window.matchMedia(TABS).matches
    const gap = tabs ? (nav.current?.offsetHeight ?? 0) + 12 : 20
    scrollToTarget(`#${id}`, { gap })
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}#${id}`)
  }

  return (
    <nav ref={nav} className={styles.nav} aria-label={caseLabels.sectionNav} data-lenis-prevent-touch="">
      <ol ref={list} className={styles.list}>
        {caseSections.map((section, i) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={styles.link}
              data-id={section.id}
              aria-current={active === section.id ? 'location' : undefined}
              onClick={(event) => handleClick(event, section.id)}
            >
              <span className={styles.index} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              {section.label}
            </a>
          </li>
        ))}
        <li className={styles.marker} aria-hidden="true" />
      </ol>
    </nav>
  )
}
