import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { useLocation } from 'react-router-dom'
import { nav, site, type SectionId } from '../../content/home'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useSectionNav } from '../../hooks/usePageTransition'
import { useReviewMode, withReview } from '../../hooks/useReviewMode'
import { MobileMenu } from './MobileMenu'
import { ScrollProgress } from './ScrollProgress'
import { ThemeToggle } from './ThemeToggle'
import styles from './Header.module.css'

const SECTION_IDS = nav.map((item) => item.id)
const BASE = import.meta.env.BASE_URL

interface HeaderState {
  scrolled: boolean
  /** 짙은 섹션(일하는 방식) 위에 있을 때 밝은 글자로 바꾼다 */
  onDark: boolean
}

/** 상단 고정 헤더: 로고, 섹션 메뉴(현재 위치 표시), 화면 밝기 전환, 진행 막대, 모바일 메뉴 */
export function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const review = useReviewMode()
  const goSection = useSectionNav()
  const activeSection = useActiveSection(SECTION_IDS)
  const active = isHome ? activeSection : null

  const headerRef = useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [state, setState] = useState<HeaderState>({ scrolled: false, onDark: false })
  const pendingSection = useRef<SectionId | 'top' | null>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const header = headerRef.current
      if (!header) return
      const rect = header.getBoundingClientRect()
      const probe = rect.top + rect.height / 2
      const onDark = Array.from(document.querySelectorAll('[data-header-tone="dark"]')).some((el) => {
        const r = el.getBoundingClientRect()
        return r.top <= probe && r.bottom >= probe
      })
      const scrolled = window.scrollY > 8
      setState((prev) => (prev.scrolled === scrolled && prev.onDark === onDark ? prev : { scrolled, onDark }))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])

  const hrefFor = (id: SectionId | 'top') => withReview(id === 'top' ? BASE : `${BASE}#${id}`, review)

  const handleNav = (id: SectionId | 'top') => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    goSection(id)
  }

  // 모바일 메뉴에서 고른 섹션은 메뉴가 닫힌 뒤에 이동한다
  const handleMenuSelect = useCallback((id: SectionId) => {
    pendingSection.current = id
    setMenuOpen(false)
  }, [])

  const handleMenuClosed = useCallback(() => {
    const id = pendingSection.current
    pendingSection.current = null
    if (id) goSection(id)
  }, [goSection])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <>
      <header
        ref={headerRef}
        className={styles.header}
        data-scrolled={state.scrolled}
        data-tone={state.onDark ? 'dark' : 'default'}
      >
        <div className={`container ${styles.inner}`}>
          <a className={styles.logo} href={hrefFor('top')} onClick={handleNav('top')} aria-label={`${site.logo} 처음으로`}>
            {site.logo}
            <span className={styles.logoDot} aria-hidden="true">
              .
            </span>
          </a>

          <nav className={styles.nav} aria-label="주요 메뉴">
            <ul className={styles.list}>
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    className={styles.link}
                    href={hrefFor(item.id)}
                    onClick={handleNav(item.id)}
                    aria-current={active === item.id ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.tools}>
            <ThemeToggle />
            <button
              type="button"
              className={styles.burger}
              aria-label="메뉴 열기"
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
        <ScrollProgress />
      </header>

      <MobileMenu
        open={menuOpen}
        active={active}
        onClose={closeMenu}
        onClosed={handleMenuClosed}
        onSelect={handleMenuSelect}
        hrefFor={hrefFor}
      />
    </>
  )
}
