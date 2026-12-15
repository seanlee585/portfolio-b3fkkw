import { useEffect, useState } from 'react'

/**
 * 지금 보고 있는 섹션의 id.
 * 화면 위에서 `ratio` 지점(기본 40%)을 지난 섹션 가운데 가장 아래 것을 고른다.
 * `ids` 는 렌더마다 바뀌지 않는 배열이어야 한다.
 */
export function useActiveSection(ids: readonly string[], ratio = 0.4): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    let frame = 0

    const measure = () => {
      frame = 0
      const line = window.innerHeight * ratio
      let current: string | null = null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [ids, ratio])

  return active
}
