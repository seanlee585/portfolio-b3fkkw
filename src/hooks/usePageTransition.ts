import { createContext, useCallback, useContext } from 'react'
import { useLocation } from 'react-router-dom'
import type { SectionId } from '../content/home'
import { scrollToTarget } from './useLenis'
import { useReviewMode, withReview } from './useReviewMode'

export interface TransitionOptions {
  /** 전환 막에 잠깐 보여 줄 글자 (예: "01") */
  label?: string
  replace?: boolean
}

export type TransitionNavigate = (to: string, options?: TransitionOptions) => void

/** 전환 효과와 함께 페이지를 옮기는 함수. PageTransition 이 제공한다 */
export const PageTransitionContext = createContext<TransitionNavigate>(() => {})

export function usePageTransition(): TransitionNavigate {
  return useContext(PageTransitionContext)
}

/**
 * 메인 페이지 섹션으로 이동.
 * 메인에 있으면 Lenis 로 스크롤하고, 다른 페이지에 있으면 메인으로 넘어간 뒤 그 섹션에 맞춘다.
 */
export function useSectionNav(): (id: SectionId | 'top') => void {
  const { pathname } = useLocation()
  const review = useReviewMode()
  const go = usePageTransition()

  return useCallback(
    (id) => {
      if (pathname === '/') {
        scrollToTarget(id === 'top' ? 0 : `#${id}`, { offsetHeader: id !== 'workflow' })
        return
      }
      go(withReview(id === 'top' ? '/' : `/#${id}`, review))
    },
    [pathname, review, go],
  )
}
