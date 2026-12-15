// GitHub Pages는 SPA 라우트를 모른다. 빌드한 index.html을 404.html로 복사해 두면
// /projects/02-research-agent 같은 주소로 직접 접속하거나 새로고침해도 앱이 열린다.
import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve(import.meta.dirname, '..', 'dist')
const index = resolve(dist, 'index.html')

if (!existsSync(index)) {
  console.error('dist/index.html 이 없습니다. 먼저 vite build 를 실행하세요.')
  process.exit(1)
}

copyFileSync(index, resolve(dist, '404.html'))
console.log('dist/404.html 생성 완료')
