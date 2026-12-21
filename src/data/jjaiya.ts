const repo = 'https://github.com/moon-light-6/JJAIYA'
const main = repo + '/blob/main/'
const raw = 'https://raw.githubusercontent.com/moon-light-6/JJAIYA/main/'
export const jjaiya = {
    repository: repo,
    screenshot: raw + 'docs/images/home.png',
    logo: raw + 'docs/images/logo_16x9_background.png',
    planningPdf: main + 'SAI_Research_Office_서비스_기획안_v5.pdf',
    presentationPdf: import.meta.env.BASE_URL + 'pdf/JJAIYA.pdf',
    demoVideo: null as string | null,
    benchmarkSource: main + 'evaluation/report_bench/실행_비교_점수_토큰.md',
    overview: '멀티 에이전트 협업에서 발생하는 정보 전달과 의사결정 오류를 분석하고, 독립 검증과 사람의 승인 체계를 적용한 재무 분석 연구 프로젝트입니다.',
    features: [
        { name: 'Multi-Agent', text: '계획·재무 조사·문서 조사·독립 검증·보고서 작성 역할 분리' },
        { name: 'Deep Research', text: 'DART 공시 수치 조회, 문서 검색 및 근거 기반 조사' },
        { name: 'Agent Guard', text: '계획·수집 결과·최종 산출물 검사 및 오류 대응' },
        { name: 'Human-in-the-loop', text: '사람의 계획 승인과 최종 보고서 승인' },
        { name: 'Execution Recovery', text: '체크포인트 기반 중단 실행 재개' },
        { name: 'Visualization', text: '실행 상태, 업무 로그 및 검증 결과 시각화' },
    ],
    stages: [
        { name: 'Deep Research', text: '기업 공시 데이터를 검색·분석하는 재무제표 질의응답 파이프라인 연구', link: 'https://github.com/moon-light-6/JaemuJepyoEYA' },
        { name: 'SAI World', text: 'LLM 에이전트의 사회 시뮬레이션을 통해 협력·경쟁·정보 전달 과정의 행동을 관찰', link: repo + '/tree/main/ai_world' },
        { name: 'JJAIYA Office', text: '역할 기반 AI 조직과 독립 검증, 사람의 승인 체계를 실제 재무 분석 업무에 통합', link: repo },
    ],
    contributions: [
        { title: '조사 파이프라인 개선', text: '질문별 조사 결과 병합과 근거 보존, 조사 범위 상한, XML 표 구조를 보존하는 청킹 및 인접 청크 검색 개선에 참여하고 통합 브랜치에 반영.', links: [{ label: 'P0·P1 개선 커밋', href: repo + '/commit/879372edbeecbd2530ef7e2050321483525a6bb5' }, { label: '통합 반영 커밋', href: repo + '/commit/1348dd595f36245bdc2858827da383ee0ede513d' }] },
        { title: '체크포인트 기반 실행 복구', text: '상태·이벤트 저장과 재시도, 중단 실행의 재개 API 및 웹 연결을 추가. 완료된 업무를 재사용하고 사람의 승인 상태를 보존.', links: [{ label: '이어하기 구현 커밋', href: repo + '/commit/552732b5c5b7bdf921370573852446e45b3f44c2' }, { label: '복구 구조 문서', href: main + 'docs/execution_resume.md' }] },
        { title: 'Office 인터페이스 및 검증 UI', text: '분석 조건·모델 설정, 실행 중단 상태와 Guard 이슈 표시, 보고서 PDF 출력 등 사용자가 조사·검증 과정을 확인하는 화면 구현.', links: [{ label: '실행 중단 UI 커밋', href: repo + '/commit/47b57e7b49262295fba4adc16054aa9f6d9bb30b' }, { label: 'PDF 출력 커밋', href: repo + '/commit/5ca6a6652320a8b7a40c5d0b8f8761114a1047e9' }] },
    ],
    metrics: [
        { value: '87.5%', label: '토큰 사용량 감소', note: '2,880만 → 360만 토큰' },
        { value: '112/112', label: '수치 문항 점수', note: '두 조건 모두 동일' },
        { value: '15.5/48', label: '정성 문항 점수', note: '기존 27.5/48에서 하락' },
    ],
    benchmarkRows: [
        { name: '병합 이전 · 상한 700만', tokens: 2880, numeric: '112/112', qualitative: '27.5/48' },
        { name: '통합 코드 · 상한 80만', tokens: 360, numeric: '112/112', qualitative: '15.5/48' },
        { name: '동일 통합 코드 · 상한 700만', tokens: 1427, numeric: '112/112', qualitative: '21.5/48' },
    ],
    benchQualification: '2026.12.13 이전 실행 비교 문서 기준. 세 조건에서 모두 완주하고 정성 문항이 있는 동일 7개 기업의 합계이며 전체 실행의 성능을 의미하지 않습니다. 병합 이전과 80만 조건은 코드와 토큰 상한이 모두 다릅니다.',
    codeLinks: [
        { label: 'AI 조직 · 실행 · 검증', href: repo + '/tree/main/src/sai_research_office' },
        { label: '재무 검색 및 수치 검증', href: repo + '/tree/main/src/fin_research' },
        { label: 'Office 웹 인터페이스', href: repo + '/tree/main/frontend/office' },
        { label: 'Office 테스트', href: repo + '/tree/main/tests/office' },
    ],
}
