import { useLayoutEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { About } from '../components/home/About'
import { Contact } from '../components/home/Contact'
import { Hero } from '../components/home/Hero'
import { Marquee } from '../components/home/Marquee'
import { Projects } from '../components/home/Projects'
import { Workflow } from '../components/home/Workflow'
import { nav } from '../content/home'
import { cameFromCase, getHomeScroll } from '../hooks/useHomeReturn'
import { scrollToTarget } from '../hooks/useLenis'
import { usePageMeta } from '../hooks/usePageMeta'

const SECTION_IDS: readonly string[] = nav.map((item) => item.id)

/** 메인 페이지 */
export function Component() {
  usePageMeta()

  // 처음 그려질 때 스크롤 위치를 정한다. 자식 섹션의 고정(pin) 설정이 끝난 뒤에 실행된다.
  // 1) 주소에 #섹션 이 있으면 그 섹션
  // 2) 케이스 스터디에서 돌아왔으면 떠날 때의 위치(없으면 프로젝트 섹션)
  // 3) 그 밖에는 맨 위
  useLayoutEffect(() => {
    ScrollTrigger.refresh()

    const hash = decodeURIComponent(window.location.hash.slice(1))
    if (hash && SECTION_IDS.includes(hash)) {
      scrollToTarget(`#${hash}`, { immediate: true, offsetHeader: hash !== 'workflow' })
    } else if (cameFromCase()) {
      // 카드를 누를 때 기억해 둔 위치가 프로젝트 섹션 안이면 그 자리로, 아니면 섹션 머리로
      const saved = getHomeScroll()
      const section = document.getElementById('projects')
      const top = section ? section.getBoundingClientRect().top + window.scrollY : 0
      const bottom = section ? top + section.offsetHeight : 0
      if (saved !== null && saved >= top - window.innerHeight && saved <= bottom) {
        scrollToTarget(saved, { immediate: true })
      } else {
        scrollToTarget('#projects', { immediate: true })
      }
    } else {
      scrollToTarget(0, { immediate: true })
    }
    ScrollTrigger.update()
  }, [])

  return (
    <main id="main">
      <Hero />
      <Marquee />
      <About />
      <Workflow />
      <Projects />
      <Contact />
    </main>
  )
}
