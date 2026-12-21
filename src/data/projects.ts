export interface PortfolioProject {
    id: string
    name: string
    subtitle: string
    category: string
    period: string
    role: string
    stack: string[]
    color: string
    overview: string
    flow: string[]
    contributions: string[]
    repository?: string
}

export const projects: PortfolioProject[] = [
    {
        id: 'jjaiya', 
        name: 'JJAIYA', 
        subtitle: '멀티 에이전트 협업 및 독립 검증 시스템 연구',
        category: 'AI AGENT / LLM', 
        period: '2026.11.04 – 2026.12.16', 
        role: '팀장 · 데이터 처리 · 시스템 개선 · 프론트엔드',
        stack: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'PostgreSQL', 'SQLite', 'ChromaDB', 'HTML/CSS/JS'],
        color: '#9c790d',
        overview: '멀티 에이전트 협업에서 발생하는 정보 전달과 의사결정 오류를 분석하고, 독립 검증과 사람의 승인 체계를 적용한 재무 분석 연구 프로젝트입니다.',
        flow: ['계획 수립', '사람 승인', '조사', '독립 검증', '보고서 작성', '최종 승인'],
        contributions: ['질문별 조사 결과 병합 및 XML 청킹 개선', '체크포인트 기반 실행 복구 기능 구현', 'Office 인터페이스 및 검증 UI 구현'],
        repository: 'https://github.com/moon-light-6/JJAIYA',
    },
    {
        id: 'for-mate', 
        name: 'For Mate', 
        subtitle: '실종동물 이미지 기반 매칭 서비스',
        category: 'COMPUTER VISION', 
        period: '2026', 
        role: '팀 프로젝트',
        stack: ['Python', 'DINOv2', 'React'],
        color: '#428c79',
        overview: '실종·발견 동물의 이미지를 비교하여 유사한 후보를 찾는 서비스입니다. 이미지 임베딩 및 매칭 전략을 실험했습니다.',
        flow: ['동물 이미지', '특징 추출', '임베딩 비교', '후보 매칭'],
        contributions: ['이미지 매칭 전략 비교 실험', '실종동물 검색·필터 UI 작업'],
    },
    {
        id: 'smart-face-camera', 
        name: 'Smart Face Camera', 
        subtitle: '얼굴 이미지 기반 스마트 카메라',
        category: 'COMPUTER VISION', 
        period: '2026', 
        role: '팀 프로젝트',
        stack: ['Python', 'PyTorch', 'ResNet'],
        color: '#6652a0',
        overview: '얼굴 이미지를 활용한 컴퓨터 비전 프로젝트로, 데이터 수집부터 모델 학습과 검증까지의 과정을 경험했습니다.',
        flow: ['데이터 수집', '전처리', '전이학습', '검증'],
        contributions: ['데이터 수집 및 모델 학습 과정 정리', '검증 결과의 해석과 발표'],
    },
]
