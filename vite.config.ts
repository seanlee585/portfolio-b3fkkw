import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * 배포 경로(base). 손으로 고칠 필요 없이 자동으로 정해진다.
 *
 * - GitHub Actions 안에서는 GitHub 가 넣어 주는 GITHUB_REPOSITORY("계정/저장소")로 정한다.
 *     · 저장소가 `계정.github.io` 이면 '/'
 *     · 그 밖의 저장소면 '/저장소명/'
 * - 직접 정하고 싶으면 BASE_PATH 환경 변수를 준다. (예: 커스텀 도메인을 쓰면 BASE_PATH=/)
 * - 내 컴퓨터(npm run dev / build)에서는 '/'
 */
const [owner = '', repo = ''] = (process.env.GITHUB_REPOSITORY ?? '').split('/')
const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`

/** 'repo', '/repo', '/repo/' 어느 것을 줘도 '/repo/' 로, 빈 값이나 '/' 는 '/' 로 맞춘다 */
function toBase(path: string): string {
  const trimmed = path.replace(/^\/+|\/+$/g, '')
  return trimmed ? `/${trimmed}/` : '/'
}

const base =
  process.env.BASE_PATH !== undefined
    ? toBase(process.env.BASE_PATH)
    : repo && !isUserSite
      ? toBase(repo)
      : '/'

/**
 * 사이트 주소의 앞부분(https://계정.github.io). 공유 이미지(og:image)를 전체 주소로 쓰는 데만 쓴다.
 * 커스텀 도메인을 쓰면 SITE_ORIGIN 환경 변수로 준다. (예: SITE_ORIGIN=https://example.com)
 */
const siteOrigin = (
  process.env.SITE_ORIGIN ?? (owner ? `https://${owner.toLowerCase()}.github.io` : '')
).replace(/\/+$/, '')

/** 메신저와 SNS는 전체 주소만 읽는 경우가 많아, 배포 빌드에서는 og:image 를 전체 주소로 바꾼다 */
function absoluteOgImage(origin: string): Plugin {
  return {
    name: 'absolute-og-image',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        if (!origin) return html
        return html.replace(
          /(<meta\s+property="og:image"\s+content=")(\/[^"]*)(")/,
          (_, head: string, path: string, tail: string) => `${head}${origin}${path}${tail}`,
        )
      },
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), absoluteOgImage(siteOrigin)],
  build: {
    target: 'es2022',
    cssMinify: true,
  },
})
