import { Box, ColTitle, DiagramSvg, H, Label, Line, Rule, Sub, T } from './parts'

/**
 * 04 사내 ERP 내재화와 운영·평가 체계 구조도.
 * 가로 3단 × 세로 3줄. DB 는 MariaDB, 오른쪽 아래는 운영·평가(Eval) 체계다.
 */
export function ErpDiagram() {
  return (
    <DiagramSvg
      height={660}
      title="사내 ERP의 화면, 서버, 데이터 구성과 AI 기능, 운영·평가 체계"
      desc="첫 줄은 ERP 웹 화면과 업무 로직, MariaDB가 서로 주고받는다. 둘째 줄은 영수증 업로드에서 지출결의 자동 입력으로 이어지고, 지출결의 자동 입력은 MariaDB의 기존 데이터를 조회한다. 셋째 줄에는 일일 WBS 자동 작성이 있다. 두 AI 기능은 운영·평가 체계와 주고받고, 실무진 피드백도 운영·평가 체계로 모인다."
    >
      <ColTitle x={36}>{'01　직원 · 웹'}</ColTitle>
      <ColTitle x={458}>{'02　ERP 서버 · AWS'}</ColTitle>
      <ColTitle x={1014}>{'03　데이터와 운영·평가'}</ColTitle>

      {/* 첫 줄 */}
      <Box x={36} y={78} w={318} h={120}>
        <H x={61} y={147}>ERP 웹 화면</H>
      </Box>
      <Box x={458} y={78} w={452} h={120}>
        <H x={484} y={126}>업무 로직</H>
        <Sub x={484} y={167}>리팩토링 · 자체 유지보수</Sub>
      </Box>
      <Box x={1014} y={78} w={390} h={120}>
        <H x={1042} y={147}>MariaDB</H>
      </Box>

      {/* 둘째 줄 */}
      <Box x={36} y={278} w={318} h={128}>
        <H x={61} y={351}>영수증 업로드</H>
      </Box>
      <Box x={458} y={278} w={452} h={128} variant="em">
        <H x={484} y={326}>지출결의 자동 입력</H>
        <Sub x={484} y={369}>OCR + 기존 데이터 기반 추천</Sub>
      </Box>

      {/* 셋째 줄 */}
      <Box x={36} y={452} w={318} h={128}>
        <H x={61} y={500}>실무진 피드백</H>
        <Sub x={61} y={543}>정기 소통 · 상시 수집</Sub>
      </Box>
      <Box x={458} y={452} w={452} h={128} variant="em">
        <H x={484} y={525}>일일 WBS 자동 작성</H>
      </Box>

      {/* 둘째·셋째 줄이 함께 닿는 운영·평가 체계 */}
      <Box x={1014} y={278} w={390} h={302}>
        <H x={1042} y={323}>운영·평가(Eval) 체계</H>
        <Sub x={1042} y={366}>배포한 뒤의 꾸준한 개선</Sub>
        <Rule d="M1042 394H1376" />
        <T x={1042} y={436}>도구별 실행 로그</T>
        <T x={1042} y={481}>선제적 이상 감지</T>
        <T x={1042} y={526}>피드백 기능</T>
      </Box>

      {/* 첫 줄: 웹 화면 ↔ 업무 로직 ↔ MariaDB */}
      <Line d="M360 138H452" both />
      <Line d="M916 138H1008" both />
      {/* 둘째 줄: 영수증 → 지출결의 자동 입력 ↔ 운영·평가 */}
      <Line d="M354 342H452" />
      <Line d="M916 342H1008" both />
      {/* 셋째 줄: 일일 WBS 자동 작성 ↔ 운영·평가 */}
      <Line d="M916 516H1008" both />
      {/* MariaDB → 지출결의 자동 입력: 기존 데이터 조회 */}
      <Line d="M1070 198V238H800V272" />
      {/* 실무진 피드백 → 운영·평가 */}
      <Line d="M195 580V622H1209V586" />

      <Label x={935} y={226} anchor="middle">기존 데이터 조회</Label>
    </DiagramSvg>
  )
}
