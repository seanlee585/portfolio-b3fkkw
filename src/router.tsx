import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from './components/layout/RootLayout'

/**
 * 라우트. 페이지는 필요할 때 따로 내려받는다(lazy).
 * basename 은 vite.config.ts 의 base 를 그대로 따른다.
 */
export const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: RootLayout,
      // 첫 페이지 코드를 내려받는 동안에는 빈 화면(배경색만)을 보여 준다
      hydrateFallbackElement: <></>,
      children: [
        { index: true, lazy: () => import('./pages/Home') },
        { path: 'projects/:slug', lazy: () => import('./pages/CasePage') },
        { path: 'print', lazy: () => import('./pages/PrintAll') },
        { path: '*', lazy: () => import('./pages/NotFound') },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
)
