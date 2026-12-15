/**
 * "메인으로 돌아오면 프로젝트 섹션 위치로 복귀한다"를 위한 기억.
 * 탭 안에서만 유지되고 새로고침하면 비워진다.
 */
let previousPath: string | null = null
let homeScrollY: number | null = null

/** 직전에 보던 경로. 최상위 레이아웃이 페이지를 떠날 때 기록한다 */
export function setPreviousPath(pathname: string) {
  previousPath = pathname
}

/** 메인을 떠나는 순간의 스크롤 위치 */
export function rememberHomeScroll(y: number) {
  homeScrollY = y
}

/** 케이스 스터디에서 메인으로 돌아온 것인지 */
export function cameFromCase(): boolean {
  return previousPath !== null && previousPath.startsWith('/projects/')
}

export function getHomeScroll(): number | null {
  return homeScrollY
}
