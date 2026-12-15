import { lazy, Suspense, useEffect, useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { setPreviousPath } from '../../hooks/useHomeReturn'
import { scrollToTarget, useLenisSetup } from '../../hooks/useLenis'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { isReviewSearch, ReviewContext } from '../../hooks/useReviewMode'
import { BackToTop } from './BackToTop'
import { Footer } from './Footer'
import { Header } from './Header'
import { PageTransition } from './PageTransition'

// 검토 모드에서만 쓰는 안내 띠(표시 개수 집계 포함)는 따로 떼어 둔다
const ReviewBanner = lazy(() => import('./ReviewBanner').then((m) => ({ default: m.ReviewBanner })))

/** 모든 페이지가 공유하는 뼈대: 헤더, 본문, 푸터, 맨 위로 버튼, 전환 막 */
export function RootLayout() {
  const location = useLocation()
  const review = isReviewSearch(location.search)
  const reduced = useReducedMotion()

  useLenisSetup(!reduced)

  // 브라우저가 스크롤 위치를 임의로 되돌리지 않게 한다 (위치는 페이지가 직접 정한다)
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
  }, [])

  // 검토 모드: 안내 띠 높이만큼 헤더와 고정 요소를 내린다
  useEffect(() => {
    document.documentElement.toggleAttribute('data-review', review)
    return () => document.documentElement.removeAttribute('data-review')
  }, [review])

  // 새 페이지는 맨 위에서 시작한다. 메인의 섹션 이동과 위치 복귀는 Home 이 맡는다
  useLayoutEffect(() => {
    if (location.pathname !== '/') scrollToTarget(0, { immediate: true })
    return () => setPreviousPath(location.pathname)
  }, [location.pathname])

  // 글꼴이 늦게 도착하거나 내용 높이가 바뀌면 스크롤 기준점을 다시 잰다
  useEffect(() => {
    let timer = 0
    let lastHeight = document.body.scrollHeight
    const refresh = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const height = document.body.scrollHeight
        if (Math.abs(height - lastHeight) < 2) return
        lastHeight = height
        ScrollTrigger.refresh()
        lastHeight = document.body.scrollHeight
      }, 200)
    }
    const observer = new ResizeObserver(refresh)
    observer.observe(document.body)
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {})
    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return (
    <ReviewContext value={review}>
      <PageTransition>
        <div data-screen-only="">
          <a className="skip-link" href="#main">
            본문으로 건너뛰기
          </a>
          {review && (
            <Suspense fallback={null}>
              <ReviewBanner />
            </Suspense>
          )}
          <Header />
        </div>

        <Outlet />

        <div data-screen-only="">
          <Footer />
          <BackToTop />
        </div>
      </PageTransition>
    </ReviewContext>
  )
}
