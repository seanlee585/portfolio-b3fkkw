/** 케이스 스터디 페이지의 고정 문구 (섹션 이름, 버튼 이름 등) */

export const caseSections = [
  { id: 'situation', label: '상황' },
  { id: 'role', label: '역할' },
  { id: 'approach', label: '접근' },
  { id: 'diagram', label: '구조도' },
  { id: 'result', label: '결과' },
  { id: 'operation', label: '운영' },
] as const

export type CaseSectionId = (typeof caseSections)[number]['id']

export const caseLabels = {
  back: '포트폴리오로 돌아가기',
  backShort: '포트폴리오',
  sectionNav: '이 페이지의 목차',
  prev: '이전 프로젝트',
  next: '다음 프로젝트',
  otherProjects: '다른 프로젝트',
  diagramFigure: '시스템 구조도',
  diagramScroll: '구조도. 화면이 좁으면 가로로 밀어 볼 수 있습니다',
  zoomOpen: '크게 보기',
  zoomDialog: '구조도 확대 화면',
  zoomClose: '확대 화면 닫기',
  swipeHint: '가로로 밀어 보기',
}

export const printLabels = {
  pageTitle: '인쇄용 포트폴리오',
  toolbar: 'A4 6쪽(표지 1 + 케이스 스터디 5). "PDF로 저장"에서 여백 없음, 배경 그래픽 켜기로 저장하세요.',
  printButton: '인쇄 / PDF로 저장',
  coverKicker: 'Portfolio',
  tocTitle: 'Selected Works',
}

export const notFound = {
  code: '404',
  title: '페이지를 찾을 수 없습니다',
  body: '주소가 바뀌었거나 없는 페이지입니다.',
  action: '메인으로 돌아가기',
}
