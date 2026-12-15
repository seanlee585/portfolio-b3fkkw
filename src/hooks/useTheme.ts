import { useCallback, useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'
const listeners = new Set<() => void>()

function read(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

function readSaved(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

function apply(theme: Theme, persist: boolean) {
  document.documentElement.dataset.theme = theme
  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // 저장소를 쓸 수 없으면 이번 방문 동안만 유지한다
    }
  }
  listeners.forEach((notify) => notify())
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  // 저장값이 없을 때는 시스템 설정 변화를 따라간다
  const mq = window.matchMedia('(prefers-color-scheme: light)')
  const onSystemChange = () => {
    if (!readSaved()) apply(mq.matches ? 'light' : 'dark', false)
  }
  mq.addEventListener('change', onSystemChange)
  return () => {
    listeners.delete(onChange)
    mq.removeEventListener('change', onSystemChange)
  }
}

/**
 * 화면 밝기. 첫 값은 index.html 의 인라인 스크립트가 첫 페인트 전에 정한다
 * (저장값 → prefers-color-scheme → 어두운 화면).
 */
export function useTheme() {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => 'dark')

  const toggle = useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark'
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced && 'startViewTransition' in document) {
      document.startViewTransition(() => apply(next, true))
    } else {
      apply(next, true)
    }
  }, [])

  return { theme, toggle }
}
