import { useEffect } from 'react'
import { site } from '../content/home'

function setMeta(selector: string, content: string) {
  document.head.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content)
}

/** 라우트별 <title> 과 설명. 페이지 컴포넌트에서 한 번 호출한다 */
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${site.title}` : site.title
    const desc = description ?? site.description
    document.title = fullTitle
    setMeta('meta[name="description"]', desc)
    setMeta('meta[property="og:title"]', fullTitle)
    setMeta('meta[property="og:description"]', desc)
  }, [title, description])
}
