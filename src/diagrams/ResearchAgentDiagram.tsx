import { Box, ColTitle, DiagramSvg, H, Line, Rule, Sub, T } from './parts'

/**
 * 02 리서치 보고서 작성 에이전트 구조도.
 * 여러 도구를 오가며 하던 작성 과정을 LangGraph 기반 에이전트와 하나의 웹 화면으로 통합.
 */
export function ResearchAgentDiagram() {
  return (
    <DiagramSvg
      height={618}
      title="리서치 보고서 작성 에이전트의 통합 구조"
      desc="구글시트, 구글 검색, Perplexity 검색, Statista 검색, HWP 작성·편집을 오가며 하던 보고서 작성 과정을 하나의 웹 화면으로 통합했다. 웹 화면은 LangGraph 기반 에이전트와 주고받고, 실무진이 웹 화면에서 효과를 직접 확인한다. 결과는 공공기관 HWP 납품 양식으로 출력한다."
    >
      <ColTitle x={36}>{'01　오가며 쓰던 도구'}</ColTitle>
      <ColTitle x={436}>{'02　하나의 웹 화면 · LangGraph'}</ColTitle>
      <ColTitle x={996}>{'03　확인과 납품'}</ColTitle>

      {/* 01 오가며 쓰던 도구 */}
      <Box x={36} y={78} w={330} h={84}>
        <H x={61} y={129}>구글시트</H>
      </Box>
      <Box x={36} y={183} w={330} h={84}>
        <H x={61} y={234}>구글 검색</H>
      </Box>
      <Box x={36} y={288} w={330} h={84}>
        <H x={61} y={339}>Perplexity 검색</H>
      </Box>
      <Box x={36} y={393} w={330} h={84}>
        <H x={61} y={444}>Statista 검색</H>
      </Box>
      <Box x={36} y={498} w={330} h={84}>
        <H x={61} y={549}>HWP 작성·편집</H>
      </Box>

      {/* 02 하나의 웹 화면 · LangGraph */}
      <Box x={436} y={78} w={488} h={214}>
        <H x={462} y={123}>하나의 웹 화면</H>
        <Sub x={462} y={166}>여러 도구를 오가던 작성 과정을 통합</Sub>
        <Rule d="M462 194H898" />
        <T x={462} y={240}>기획 · 작성 · 검토</T>
      </Box>
      <Box x={436} y={368} w={488} h={214} variant="em">
        <H x={462} y={413}>LangGraph 기반 에이전트</H>
        <Sub x={462} y={456}>전면 자동화 대신</Sub>
        <Sub x={462} y={490}>단순 반복 작업부터 대체</Sub>
      </Box>

      {/* 03 확인과 납품 */}
      <Box x={996} y={78} w={408} h={214}>
        <H x={1024} y={123}>실무진 확인</H>
        <Sub x={1024} y={166}>사업별 평균 3명</Sub>
        <Sub x={1024} y={200}>효과를 직접 확인</Sub>
      </Box>
      <Box x={996} y={368} w={408} h={214} variant="strong">
        <H x={1024} y={413} tone="onStrong">납품 양식 출력</H>
        <T x={1024} y={456} tone="onStrong">공공기관 납품용</T>
        <T x={1024} y={493} tone="onStrongAccent">HWP 양식 대응</T>
      </Box>

      {/* 다섯 도구가 한 줄로 모여 웹 화면으로 들어간다 */}
      <Line d="M366 120H401V540H366" plainEnd />
      <Line d="M366 225H401" plainEnd />
      <Line d="M366 330H401" plainEnd />
      <Line d="M366 435H401" plainEnd />
      <Line d="M401 185H430" />
      {/* 웹 화면 ↔ 에이전트 */}
      <Line d="M680 298V362" both />
      {/* 웹 화면 ↔ 실무진 확인 */}
      <Line d="M930 185H990" both />
      {/* 에이전트 → 납품 양식 출력 */}
      <Line d="M924 475H990" />
    </DiagramSvg>
  )
}
