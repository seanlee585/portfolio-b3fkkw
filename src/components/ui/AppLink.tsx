import type { AnchorHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { Link } from 'react-router-dom'
import { usePageTransition } from '../../hooks/usePageTransition'
import { useReviewMode, withReview } from '../../hooks/useReviewMode'

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  /** 사이트 안의 경로. 예: "/", "/projects/01-naru", "/#projects" */
  to: string
  children: ReactNode
  /** 전환 막에 보여 줄 글자 */
  transitionLabel?: string
  ref?: Ref<HTMLAnchorElement>
}

/**
 * 사이트 안에서 쓰는 링크.
 * - 검토 모드(?review=1)를 다음 페이지로 이어 준다.
 * - 누르면 페이지 전환 효과를 거쳐 이동한다. (새 탭 열기 등은 브라우저 기본 동작 그대로)
 */
export function AppLink({ to, children, transitionLabel, onClick, ...rest }: AppLinkProps) {
  const review = useReviewMode()
  const go = usePageTransition()
  const href = withReview(to, review)

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (rest.target && rest.target !== '_self') return
    event.preventDefault()
    go(href, { label: transitionLabel })
  }

  return (
    <Link to={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  )
}
