import { createContext, useContext } from 'react'

/**
 * 검토 모드. 주소에 ?review=1 이 붙어 있을 때만 켜진다.
 * 값은 최상위 레이아웃이 주소에서 읽어 내려 주고, 사이트 안의 모든 링크는
 * `withReview` 로 같은 꼬리표를 달아 페이지를 옮겨도 유지된다.
 */
export const ReviewContext = createContext(false)

export function useReviewMode(): boolean {
  return useContext(ReviewContext)
}

export function isReviewSearch(search: string): boolean {
  return new URLSearchParams(search).get('review') === '1'
}

/** 경로에 ?review=1 을 붙인다. 해시(#about)는 맨 뒤에 그대로 둔다 */
export function withReview(path: string, review: boolean): string {
  if (!review) return path
  const hashAt = path.indexOf('#')
  const base = hashAt === -1 ? path : path.slice(0, hashAt)
  const hash = hashAt === -1 ? '' : path.slice(hashAt)
  if (/[?&]review=1(&|$)/.test(base)) return path
  return `${base}${base.includes('?') ? '&' : '?'}review=1${hash}`
}
