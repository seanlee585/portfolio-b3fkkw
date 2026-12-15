import { useEffect, useRef, type MouseEvent } from 'react'
import gsap from 'gsap'
import { nav, site, type SectionId } from '../../content/home'
import { lockScroll, unlockScroll } from '../../hooks/useLenis'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './MobileMenu.module.css'

interface MobileMenuProps {
  open: boolean
  active: string | null
  onClose: () => void
  /** 닫히는 움직임까지 끝난 뒤 */
  onClosed: () => void
  onSelect: (id: SectionId) => void
  hrefFor: (id: SectionId) => string
}

/**
 * 모바일 전체 화면 메뉴.
 * <dialog>.showModal() 을 써서 초점이 메뉴 안에 갇히고, Esc 로 닫히며, 닫으면 연 버튼으로 초점이 돌아간다.
 */
export function MobileMenu({ open, active, onClose, onClosed, onSelect, hrefFor }: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const reduced = useReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 861px)')

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      lockScroll()
      if (!reduced) {
        gsap.fromTo(
          dialog,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.inOut', clearProps: 'clipPath' },
        )
        gsap.fromTo(
          dialog.querySelectorAll('[data-item]'),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06, delay: 0.18 },
        )
      }
      return
    }

    if (!open && dialog.open) {
      const finish = () => {
        dialog.close()
        unlockScroll()
        onClosed()
      }
      if (reduced) {
        finish()
      } else {
        gsap.to(dialog, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.45,
          ease: 'power3.inOut',
          clearProps: 'clipPath',
          onComplete: finish,
        })
      }
    }
  }, [open, reduced, onClosed])

  // 화면이 넓어지면 메뉴를 닫는다
  useEffect(() => {
    if (isDesktop && open) onClose()
  }, [isDesktop, open, onClose])

  // 열린 채로 사라지는 경우의 뒷정리
  useEffect(() => {
    const dialog = ref.current
    return () => {
      if (dialog?.open) {
        gsap.killTweensOf(dialog)
        dialog.close()
        unlockScroll()
      }
    }
  }, [])

  const handleSelect = (id: SectionId) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    onSelect(id)
  }

  return (
    <dialog
      ref={ref}
      className={styles.menu}
      aria-label="전체 메뉴"
      data-lenis-prevent=""
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <span className={styles.logo}>
            {site.logo}
            <span className={styles.logoDot} aria-hidden="true">
              .
            </span>
          </span>
          <button type="button" className={styles.close} onClick={onClose} aria-label="메뉴 닫기">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="전체 메뉴" className={styles.nav}>
          <ul>
            {nav.map((item, index) => (
              <li key={item.id} className={styles.row}>
                <a
                  data-item=""
                  className={styles.link}
                  href={hrefFor(item.id)}
                  onClick={handleSelect(item.id)}
                  aria-current={active === item.id ? 'location' : undefined}
                >
                  <span className={`mono ${styles.index}`} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className={`mono ${styles.foot}`}>{site.title}</p>
      </div>
    </dialog>
  )
}
