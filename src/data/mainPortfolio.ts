import { jjaiya } from './jjaiya'
import { forMate } from './forMate'

const base = import.meta.env.BASE_URL

// 메인에서 팀 연구 성과와 개인 구현을 분리해 보여주는 데이터
export type FeaturedProject = {
    id: string
    title: string
    navLabel: string
    tone: 'jjaiya' | 'forMate' | 'mollip'
    detailReady: boolean
    category: string
    slogan: [string, string]
    description: string
    period: string
    role: string
    tech: string[]
    metricsTitle: string
    featureResults?: boolean
    metrics: { value: string; label: string; note: string }[]
    note: string
    contributions: { keyword: string; title: string; description: string; target?: string }[]
    image: string
    imageAlt: string
    imageCaption: string
    repo: string
}

export const featuredProjects: FeaturedProject[] = [
    {
        id: 'jjaiya',
        title: 'JJAIYA',
        navLabel: 'AI Agent Research',
        tone: 'jjaiya',
        detailReady: true,
        category: 'AI AGENT / LLM RESEARCH',
        slogan: ['AI 에이전트의 협업을', '검증 가능한 업무 시스템으로.'],
        description:
            '멀티 에이전트 협업 과정의 오류를 분석하고, 독립 검증과 실행 복구를 실제 재무 분석 업무에 적용한 연구입니다.',
        period: '2026.11 – 2026.12 · 6인 팀 · 팀장',
        role: 'Agent Guard 설계 · 실행 복구 · 프론트엔드',
        tech: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'PostgreSQL', 'ChromaDB'],
        metricsTitle: '팀 연구 성과',
        metrics: [
            {
                value: '+36.3%p',
                label: '핵심 문항 점수율 변화',
                note: '25.0% → 61.3% · 여러 시스템 변경 반영',
            },
            {
                value: '117건',
                label: '협업 오류 사례 분석',
                note: '수직사회 실험에서 기록한 오류',
            },
            {
                value: '2 → 0건',
                label: '차단 이슈 재검증',
                note: '특정 복구 사례 기준',
            },
            {
                value: '약 20% ↓',
                label: '모델 조합별 토큰 비교',
                note: '대표 조합과 고성능 조합 비교',
            },
        ],
        note: '팀 연구 결과이며 개별 설계 요소의 효과는 추가 통제 실험이 필요합니다.',
        contributions: [
            {
                keyword: 'Agent Guard',
                title: '오류가 전파되기 전에 검증',
                description: '독립 검증 및 재검증 흐름을 설계하고 통합했습니다.',
                target: 'guard',
            },
            {
                keyword: 'Execution Recovery',
                title: '중단된 실행을 이어서 복구',
                description: '체크포인트 기반 상태 저장 및 실행 재개를 구현했습니다.',
                target: 'resume',
            },
            {
                keyword: 'Experiment Logs',
                title: '실험 기록을 분석 가능한 데이터로',
                description: '실행 로그 분석과 결과 시트 자동 연동을 구현했습니다.',
                target: 'logs',
            },
        ],
        image: base + 'images/JJAIYA/slide03.png',
        imageAlt: 'JJAIYA 에이전트 조직과 검증 화면',
        imageCaption: 'SAI Research Office · 실제 구현 화면 (예시 데이터)',
        repo: jjaiya.repository,
    },
    {
        id: 'for-mate',
        title: 'For Mate',
        navLabel: 'Computer Vision',
        tone: 'forMate',
        detailReady: false,
        category: 'COMPUTER VISION / IMAGE RETRIEVAL',
        slogan: ['동물의 시각적 특징으로', '실종동물의 유사 후보를 찾다.'],
        description:
            '동물 이미지에서 개체별 특징을 검색하고, 실종·발견 제보와 연결해 사용자가 유사 후보를 비교할 수 있도록 구현한 서비스입니다.',
        period: '2026.08 – 2026.09 · 5인 팀',
        role: '매칭 백엔드 · CV 서빙 연동 · 프론트엔드',
        tech: ['Python', 'PyTorch', 'DINOv2', 'FastAPI', 'PostgreSQL', 'pgvector', 'React'],
        metricsTitle: '팀 모델 평가',
        metrics: [
            {
                value: '84.1%',
                label: '개 Recall@1',
                note: '첫 번째 후보에 정답 개체 포함',
            },
            {
                value: '91.6%',
                label: '개 Recall@5',
                note: '상위 5개 후보에 정답 개체 포함',
            },
            {
                value: '76.8%',
                label: '고양이 Recall@1',
                note: '첫 번째 후보에 정답 개체 포함',
            },
            {
                value: '82.8%',
                label: '고양이 Recall@5',
                note: '상위 5개 후보에 정답 개체 포함',
            },
        ],
        note: '팀 모델 평가 · 종별 정답 383개체와 방해 이미지 3,000장 · 개인 구현 성과와 구분',
        contributions: [
            {
                keyword: 'Embedding Version',
                title: '서로 다른 벡터 공간의 혼용 방지',
                description: '모델 버전과 종별 벡터 공간을 분리하도록 설계했습니다.',
                target: 'embedding',
            },
            {
                keyword: 'Candidate Ranking',
                title: '여러 사진의 후보를 개체 단위로',
                description: '후보를 집계하고 중복과 순위를 정리하는 후처리를 개선했습니다.',
                target: 'ranking',
            },
            {
                keyword: 'Matching Integration',
                title: '발견 제보까지 검색 결과에 연결',
                description: '발견 제보 임베딩과 매칭 조회·알림을 연동했습니다.',
                target: 'found',
            },
        ],
        image: forMate.cover,
        imageAlt: 'For Mate AI 매칭 후보 순위와 유사도 결과',
        imageCaption: 'For Mate · 실제 AI 매칭 결과 화면',
        repo: forMate.repository,
    },
    {
        id: 'mollip',
        title: '몰입 (Mollip)',
        navLabel: 'AI Learning Service',
        tone: 'mollip',
        detailReady: false,
        category: 'AI SERVICE / FULL-STACK',
        slogan: ['학습 기록을 행동으로 연결하는', 'AI 학습 관리 플랫폼.'],
        description: '학습 시간과 기록을 관리하고, AI 학습 분석 및 추천을 일일 학습 계획과 연결한 그룹 기반 학습 관리 서비스입니다.',
        period: '2026.07 – 2026.08 · 팀 프로젝트',
        role: '로그인 · ToDoList · AI 추천 연동 · 관리자 기능',
        tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Redis', 'FastAPI', 'Python'],
        metricsTitle: '서비스 구현 결과',
        featureResults: true,
        metrics: [
            { value: '학습 기록', label: '타이머 · 통계', note: '일일 학습을 기록·조회' },
            { value: 'AI 분석', label: '학습 기록 기반', note: 'AI 학습 리포트' },
            { value: '그룹 학습', label: '실시간 상태', note: '목표와 학습 과정 공유' },
        ],
        note: '팀 서비스의 주요 기능으로, 개인 담당 기능은 별도로 표시했습니다.',
        contributions: [
            { keyword: 'Daily ToDo', title: '일일 ToDo 관리', description: '일일 ToDoList와 완료 상태를 관리하는 기능을 구현했습니다.' },
            { keyword: 'AI Recommendation', title: 'AI 추천과 일일 계획 연동', description: 'AI 추천 ToDo를 일일 ToDoList에 연결했습니다.' },
            { keyword: 'Account Management', title: '회원 및 계정 관리', description: '로그인, 관리자 회원 상세 및 휴면 계정 메일 기능을 구현했습니다.' },
        ],
        image: base + 'images/Mollip/home.jpg',
        imageAlt: '몰입 시연 영상의 학습 타이머, TodoList 및 학습 달력 화면',
        imageCaption: 'Mollip · 실제 시연 영상에서 캡처한 홈 화면',
        repo: 'https://github.com/harwoon/mollip',
    },
]

// 프로필에 통합할 기술 스택
export const skillGroups = [
    { name: 'AI / Computer Vision', tech: ['Python', 'PyTorch', 'OpenCV', 'YOLO', 'DINOv2', 'scikit-learn'] },
    { name: 'LLM / AI Agent', tech: ['LangChain', 'LangGraph'] },
    { name: 'Web / Backend', tech: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vite', 'FastAPI', 'Node.js', 'Express'] },
    { name: 'Database', tech: ['PostgreSQL', 'pgvector', 'MongoDB', 'SQLite', 'ChromaDB'] },
    { name: 'Tools', tech: ['Git', 'GitHub', 'Figma'] },
]

export type OtherProject = {
    id: string
    title: string
    category: string
    description: string
    tech: string[]
    repo: string
    media: { type: 'image'; path: string; alt: string } | { type: 'webrtc' | 'xproject' }
    mediaCaption: string
}

// 대표 프로젝트 외의 연구 및 팀 과제
export const otherProjects: OtherProject[] = [
    {
        id: 'guardians-moonlight',
        title: '월하사신',
        category: 'REINFORCEMENT LEARNING',
        description: '랜덤 타워 디펜스 게임 환경을 구현하고 PPO 기반 강화학습을 실험한 팀 과제입니다.',
        tech: ['Python', 'PPO'],
        repo: 'https://github.com/moon-light-6/guardians-moonlight',
        media: { type: 'image', path: base + 'images/OtherProjects/moonlight.jpg', alt: '월하사신 게임 소개 이미지' },
        mediaCaption: '게임 소개',
    },
    {
        id: 'smart-face-camera',
        title: 'Smart Face Camera',
        category: 'COMPUTER VISION',
        description: '웹캠 영상에 필터·AR 아이템을 적용하고 전이학습 CNN으로 등록된 얼굴을 분류하는 팀 과제입니다.',
        tech: ['Python', 'OpenCV', 'PyTorch'],
        repo: 'https://github.com/team-formate/smart_face_camera',
        media: { type: 'image', path: base + 'images/OtherProjects/smart-face-camera.png', alt: '모델별 검증 정확도 비교 그래프' },
        mediaCaption: '팀 모델 평가 · 검증 정확도 비교',
    },
    {
        id: 'webrtc',
        title: 'WebRTC 화상 과외',
        category: 'REAL-TIME WEB',
        description: '실시간 채팅과 1:1 영상 과외 플랫폼을 구현한 팀 과제로, 로그인·회원가입을 담당했습니다.',
        tech: ['WebRTC', 'Socket.IO', 'Node.js'],
        repo: 'https://github.com/dagachi-team/WebRTC',
        media: { type: 'webrtc' },
        mediaCaption: '서비스 연결 개념도',
    },
    {
        id: 'xproject',
        title: 'XProject',
        category: 'REAL-TIME WEB',
        description: '게시글 작성·수정·삭제와 좋아요, Socket.IO 기반 실시간 알림을 구현한 팀 과제입니다.',
        tech: ['React', 'Node.js', 'Socket.IO', 'MongoDB'],
        repo: 'https://github.com/dagachi-team/XProject',
        media: { type: 'xproject' },
        mediaCaption: '실시간 알림 흐름 개념도',
    },
]
