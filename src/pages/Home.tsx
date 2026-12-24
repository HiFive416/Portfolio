import { PortfolioCover, PortfolioContact } from './LegacyPortfolioFrame'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { projects, type PortfolioProject } from '../data/projects'
import { jjaiya } from '../data/jjaiya'
import { forMate } from '../data/forMate'
import ForMateMatchedSummary from './ForMateMatchedSummary'
import ForMateScreenshot from './ForMateScreenshot'
import jjaiyaTheme from './JJAIYATheme.module.css'
import forMateTheme from './ForMateTheme.module.css'
import styles from './Home.module.css'
import projectStyles from './MainProjects.module.css'

// 공통 링크와 기존 포트폴리오 이미지 경로
const github = 'https://github.com/HiFive416'
const blog = 'https://sdesign416.tistory.com/'
const oldAssets = 'https://sdesign416.github.io/images'

// 스크롤 시 콘텐츠가 화면에 나타나는 공통 애니메이션
function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
    const reduced = useReducedMotion()
    return (
        <motion.div
            className={className}
            initial={reduced ? false : className === styles.profileLeft ? { opacity: 0, x: 15 } : className === styles.profileRight ? { opacity: 0, x: -15 } : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        >
            {children}
        </motion.div>
    )
}

// About 화면: 프로필, 연락처, 경력, 교육 및 자격증
function Profile() {
    return (
        <section id="about" className={styles.profile}>
            <div className={`${styles.profileInner} w1600`}>
                {/* 왼쪽: 프로필 사진과 자기소개 */}
                <Reveal className={styles.profileLeft}>
                    <div className={styles.portrait}>
                        <img src={oldAssets + '/osa.png'} alt="프로필 사진" />
                    </div>
                    <h2>Oh Seung Ah</h2>
                    <p>문제의 원인을 찾고, 검증하며,<br />끝까지 구현하는 신입 AI 개발자입니다.</p>
                </Reveal>

                {/* 오른쪽: 개인 정보와 이력 */}
                <Reveal className={styles.profileRight}>
                    <div className={styles.profileGrid}>
                        <article>
                            <h3>About</h3>
                            <dl>
                                <dt>이름</dt>
                                <dd>오승아</dd>
                            </dl>
                            <dl>
                                <dt>직무</dt>
                                <dd>AI Developer</dd>
                            </dl>
                        </article>

                        <article>
                            <h3>Contact</h3>
                            <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
                            <a href={blog} target="_blank" rel="noreferrer">기술 블로그 <ArrowUpRight /></a>
                        </article>

                        <article className={styles.wide} id="journey">
                            <h3>Experience</h3>
                            <dl>
                                <dt>2021 – 2025</dt>
                                <dd>웹디자인 실무 경력</dd>
                            </dl>
                        </article>

                        <article>
                            <h3>Education</h3>
                            <dl>
                                <dt>2026.12</dt>
                                <dd>랭체인 기반 AI KDT 과정 수료</dd>
                            </dl>
                        </article>

                        <article>
                            <h3>Certificate</h3>
                            <dl>
                                <dt>2026</dt>
                                <dd>정보처리기사 필기 합격</dd>
                            </dl>
                        </article>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}

// JJAIYA 메인: 주요 연구 내용
const jjaiyaResearch = [
    {
        name: '자율사회 실험',
        title: 'Autonomous Society',
        text: '자율적인 환경에서 AI 에이전트의 협력·경쟁·의사결정 행동을 관찰했습니다.'
    },
    {
        name: '수직사회 실험',
        title: 'Hierarchical Society',
        text: '역할과 위계에 따른 정보 전달 및 협업 과정의 오류를 분석했습니다.'
    },
    {
        name: '독립 검증 체계 연구',
        title: 'Agent Guard',
        text: 'Python 수치 검증과 독립 LLM 검토를 결합한 오류 검증 체계를 설계했습니다.'
    },
    {
        name: '재무 분석 업무 적용',
        title: 'Application to Financial Analysis',
        text: '독립 검증 체계를 기업 공시 조사와 재무 보고서 작성에 적용했습니다.'
    },
    {
        name: '성능 및 효율성 평가',
        title: 'Performance & Efficiency',
        text: '모델 조합과 조사 구조에 따른 보고서 점수와 토큰 사용량을 비교했습니다.'
    },
]

// JJAIYA 메인: 연구 성과
const jjaiyaResults = [
    {
        value: '117건',
        label: '협업 과정의 오류 사례 분석',
        note: '수직사회 실험에서 기록한 오류 사례 117건을 16개 유형으로 분류해 정보 전달과 판단 과정의 문제를 분석했습니다.'
    },
    {
        value: '2 → 0건',
        label: '독립 검증 및 오류 복구',
        note: 'Python 수치 검증과 독립 LLM 검토를 결합한 Hybrid Agent Guard를 구현했습니다. 특정 복구 사례에서 차단 이슈 2건이 재검증 후 해소되었습니다.'
    },
    {
        value: '+36.3%p',
        label: '재무 분석 벤치마크 점수 개선',
        note: '질문 보존과 조사 범위 관리 등을 개선한 버전에서 핵심 문항 점수가 25%에서 61.3%로 상승했습니다.'
    },
    {
        value: '약 20% ↓',
        label: '모델 조합별 토큰 효율 비교',
        note: '대표 모델 조합은 고성능 조합보다 약 20% 적은 토큰을 사용했습니다. 보조 문항 포함 점수는 각각 64%, 63.5%였습니다.'
    },
]
// JJAIYA 메인: Overview 소개 문구
const jjaiyaOverviewLines = [
    <b>어떤 모델 조합과 협업 구조가 AI 에이전트의 신뢰성을 높일 수 있을까?</b>,

    <>JJAIYA는 멀티 에이전트 시스템의 협업 과정에서 발생하는 <b>정보 왜곡과 의사결정 오류</b>를 탐구하고, 이를 해결하기 위한 연구 프로젝트입니다.</>,

    <>자율사회와 수직사회 환경에서 에이전트 간 상호작용을 실험·관찰하고, 발견된 문제를 바탕으로 <b>독립 검증 체계와 오류 대응 아키텍처</b>를 설계했습니다. 이를 기업 재무 분석 업무에 적용해 멀티 에이전트 시스템의 <b>안정성과 신뢰성</b>을 높이는 방안을 연구했습니다.</>,
]

// JJAIYA 메인: 주요 연구 내용, 연구 성과, 결론과 상세보기 버튼
function JJAIYAMainSummary() {
    return (
        <div className={`${styles.jjaiyaSummary} ${styles.jjaiyaMainSummary}`}>
            <Reveal className={styles.summaryInner}>
                {/* Key Research: 주요 연구 내용 카드 */}
                <h3>Key Research <span className={styles.koreanHeading}>주요 연구 내용</span></h3>
                <div className={`${styles.featureGrid} ${styles.researchGrid}`}>
                    {jjaiyaResearch.map(item => (
                        <article key={item.name}>
                            <h4>{item.name}</h4>
                            <strong className={styles.featureKorean}>{item.title}</strong>
                            <p>{item.text}</p>
                        </article>
                    ))}
                </div>

                {/* Research Results: 연구 성과 수치와 설명 카드 */}
                <h3>Research Results <span className={styles.koreanHeading}>연구 성과</span></h3>
                <div className={`${styles.metricGrid} ${styles.researchResultGrid}`}>
                    {jjaiyaResults.map(item => (
                        <article key={item.label}>
                            <strong>{item.value}</strong>
                            <h4>{item.label}</h4>
                            <p>{item.note}</p>
                        </article>
                    ))}
                </div>

                {/* 프로젝트 상세 페이지 이동 버튼 */}
                <div className={styles.projectDetailCta}>
                    <Link to="/projects/jjaiya">프로젝트 상세보기 <ArrowUpRight aria-hidden="true" /></Link>
                </div>
            </Reveal>
        </div>
    )
}

// 메인 프로젝트 공통 화면: 프로젝트 정보, 목업, 개요와 주요 내용
function ProjectPreview({ project, index }: { project: PortfolioProject; index: number }) {
    const isJJAIYA = project.id === 'jjaiya'
    const isForMate = project.id === 'for-mate'
    return (
        <article
            id={project.id}
            className={`${styles.project} ${isJJAIYA ? jjaiyaTheme.theme : isForMate ? forMateTheme.theme : ''}`}
            style={{ '--project-color': isJJAIYA || isForMate ? 'var(--accent)' : project.color } as React.CSSProperties}
        >
            {/* 프로젝트 첫 화면: 제목과 목업 */}
            <div className={styles.projectTop}>
                <div className={styles.projectInner}>
                    <p className={styles.sideText}>Main Project {String(index + 1).padStart(2, '0')}</p>

                    {/* 왼쪽: 프로젝트명, 이동 링크 및 개발 정보 */}
                    <Reveal className={styles.projectText}>
                        <span className={styles.projectNumber}>{String(index + 1).padStart(2, '0')}.</span>
                        <h2>{project.name}</h2>
                        <p className={styles.subtitle}>{project.subtitle}</p>

                        {/* 상세보기, GitHub와 발표자료 링크 */}
                        <div className={styles.actions}>
                            {isJJAIYA || isForMate ? (
                                <Link to={`/projects/${project.id}`}>View Project <ArrowUpRight /></Link>
                            ) : (
                                <Link to="/" state={{ scrollTo: project.id + '-overview' }}>View Project <ArrowDown /></Link>
                            )}
                            {project.repository && (
                                <a href={project.repository} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
                            )}
                            {isJJAIYA && (
                                <Link to="/projects/jjaiya?tab=resources">발표자료 · 관련 문서 <ArrowUpRight /></Link>
                            )}
                            {isForMate && (
                                <Link to="/projects/for-mate">연구 · 구현 상세 <ArrowUpRight /></Link>
                            )}
                        </div>

                        {/* 담당 역할, 팀원 수, 개발 기간, 기술 스택 */}
                        <dl className={styles.details}>
                            <div>
                                <dt>Role</dt>
                                <dd>{project.role}</dd>
                            </div>
                            {isJJAIYA && (
                                <div>
                                    <dt>Team</dt>
                                    <dd>6명</dd>
                                </div>
                            )}
                            <div>
                                <dt>Date</dt>
                                <dd>{project.period}</dd>
                            </div>
                            <div>
                                <dt>Stack</dt>
                                <dd className={styles.tags}>
                                    {project.stack.map(tech => <span key={tech}>{tech}</span>)}
                                </dd>
                            </div>
                        </dl>
                    </Reveal>

                    {/* 오른쪽: PC 및 모바일 목업 */}
                    <Reveal className={styles.mockups}>
                        <div className={styles.monitor}>
                            <img className={styles.monitorFrame} src={oldAssets + '/mockup-pc.png'} alt="" />
                            <div className={styles.monitorScreen}>
                                {isJJAIYA ? (
                                    <img className={styles.realScreenshot} src={jjaiya.screenshot} alt="JJAIYA Office 실제 첫 화면" />
                                ) : isForMate && forMate.cover ? (
                                    <ForMateScreenshot src={forMate.cover} crop="cover" alt="For Mate AI 매칭 결과 화면" />
                                ) : (
                                    <div className={styles.screenContent}>
                                        <p>{project.category}</p>
                                        <strong>{project.name}</strong>
                                        <div className={styles.screenFlow}>
                                            {project.flow.map((item, i) => (
                                                <span key={item}><b>{i + 1}</b>{item}</span>
                                            ))}
                                        </div>
                                        <small>{isForMate ? '서비스 대표 화면 추가 예정' : '프로젝트 구성 개요'}</small>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* JJAIYA 외 프로젝트의 모바일 목업 */}
                        {!isJJAIYA && (
                            <div className={styles.mobile}>
                                <img src={oldAssets + '/mockup-mobile.png'} alt="" />
                                <div className={styles.mobileScreen}>
                                    <small>{project.category}</small>
                                    <strong>{project.name}</strong>
                                    <p>{project.subtitle}</p>
                                </div>
                            </div>
                        )}
                    </Reveal>
                </div>
            </div>

            {/* Overview: 프로젝트 소개와 진행 과정 */}
            <div id={project.id + '-overview'} className={styles.overview}>
                <Reveal className={styles.overviewInner}>
                    <p className={styles.overviewLabel}>Overview{isJJAIYA && <span className={styles.overviewKorean}>프로젝트 개요</span>}</p>
                    <h3>{project.subtitle}</h3>
                    {isJJAIYA ? (
                        <div className={styles.jjaiyaOverviewCopy}>
                            {jjaiyaOverviewLines.map((line, index) => <p key={index}>{line}</p>)}
                        </div>
                    ) : isForMate ? (
                        <div className={styles.jjaiyaOverviewCopy}>
                            <p><b>사진이 달라져도 같은 동물을 찾을 수 있을까?</b></p>
                            <p>{project.overview}</p>
                            <p>팀은 보호소 사진과 방해 후보를 포함한 평가를 진행했습니다. 저는 공고·매칭 화면과 발견 제보 매칭, 후보 후처리 서버 로직을 연결했습니다.</p>
                        </div>
                    ) : (
                        <p>{project.overview}</p>
                    )}
                    {!isJJAIYA && (
                        <div className={styles.overviewFlow}>
                            {project.flow.map((step, i) => (
                                <span key={step}>{i > 0 && <b aria-hidden="true">→</b>}{step}</span>
                            ))}
                        </div>
                    )}
                </Reveal>
            </div>

            {/* JJAIYA 연구 성과 또는 다른 프로젝트의 개인 기여도 */}
            {isJJAIYA ? (
                <JJAIYAMainSummary />
            ) : isForMate ? (
                <ForMateMatchedSummary />
            ) : (
                <div className={styles.jjaiyaSummary}>
                    <Reveal className={styles.summaryInner}>
                        <h3>My Contribution</h3>
                        <div className={styles.contributionGrid}>
                            {project.contributions.map(item => (
                                <article key={item}>
                                    <p>{item}</p>
                                </article>
                            ))}
                        </div>
                    </Reveal>
                </div>
            )}
        </article>
    )
}

// 메인 프로젝트의 연구 성과와 개인 기여
const compactProjectItems = [
    {
        id: 'jjaiya',
        title: 'JJAIYA',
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
        image: import.meta.env.BASE_URL + 'images/JJAIYA/slide03.png',
        repo: jjaiya.repository,
    },
    {
        id: 'for-mate',
        title: 'For Mate',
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
        repo: forMate.repository,
    },
]

// 프로젝트 대표 이미지와 For Mate 매칭 파이프라인
const matchingFlow = [
    { title: '실종·발견 동물 사진', description: '여러 이미지 입력' },
    { title: 'RT-DETR · DINOv2', description: '동물 영역 검출 · 특징 벡터 추출' },
    { title: 'pgvector · 후보 검색', description: '종별·모델별 유사 벡터 조회' },
    { title: '개체 단위 후보 정리', description: '중복 제거 · 순위 후처리 · 결과 확인' },
]

function CompactProjectVisual({ item }: { item: (typeof compactProjectItems)[number] }) {
    if (item.image) {
        const isJJAIYA = item.id === 'jjaiya'

        return (
            <figure className={projectStyles.screenVisual} aria-label={`${item.title} 실제 구현 화면`}>
                <div className={projectStyles.screenWrap}>
                    {isJJAIYA ? (
                        <img
                            src={item.image}
                            alt="에이전트 조직도와 작업 상태, 검증 결과 및 이벤트 기록"
                            loading="lazy"
                            decoding="async"
                        />
                    ) : (
                        <ForMateScreenshot src={item.image} crop="cover" alt="For Mate AI 매칭 결과 화면" />
                    )}
                </div>
                <figcaption>
                    <span>{isJJAIYA ? 'SAI Research Office' : item.title}</span>
                    <span>{isJJAIYA ? '실제 구현 화면 · 예시 데이터' : '실제 구현 화면'}</span>
                </figcaption>
            </figure>
        )
    }

    return (
        <figure className={projectStyles.flowVisual} aria-label="For Mate 연구 및 매칭 시스템 구조">
            <div className={projectStyles.flowHeading}>
                <strong>Image Retrieval Pipeline</strong>
                <span>팀 모델 연구 · 서비스 연결</span>
            </div>
            <ol className={projectStyles.flowSteps}>
                {matchingFlow.map((step, index) => (
                    <li key={step.title}>
                        <div
                            className={`${projectStyles.flowCard} ${index === matchingFlow.length - 1 ? projectStyles.flowLast : ''}`}
                        >
                            <span className={projectStyles.flowMark}>{String(index + 1).padStart(2, '0')}</span>
                            <div>
                                <b>{step.title}</b>
                                <small>{step.description}</small>
                            </div>
                        </div>
                        {index < matchingFlow.length - 1 && (
                            <div className={projectStyles.flowConnector} aria-hidden="true" />
                        )}
                    </li>
                ))}
            </ol>
            <figcaption>실제 시스템 구조를 바탕으로 정리한 개념도</figcaption>
        </figure>
    )
}

// 상세 페이지 공개 전에는 이동 링크를 제거하고 준비 상태를 안내합니다.
function CompactProjectDetailLink({ pending, to, className, label, children }: {
    pending: boolean
    to: string
    className: string
    label: string
    children: React.ReactNode
}) {
    if (pending) {
        return (
            <div
                className={`${className} ${projectStyles.pendingLink}`}
                role="link"
                aria-disabled="true"
                aria-label={`${label} · 준비 중입니다`}
                tabIndex={0}
            >
                {children}
                <span className={projectStyles.pendingTooltip} aria-hidden="true">준비 중입니다</span>
            </div>
        )
    }

    return <Link className={className} to={to} aria-label={label}>{children}</Link>
}

// 메인 프로젝트: 소개, 연구 결과, 개인 기여 및 상세 페이지 연결
function CompactProjects() {
    const [activeProject, setActiveProject] = useState(compactProjectItems[0].id)

    // 스크롤 위치를 기준으로 현재 보고 있는 프로젝트를 메뉴에 표시
    useEffect(() => {
        let frame = 0

        function updateActiveProject() {
            const threshold = Math.max(120, window.innerHeight * 0.28)
            let current = compactProjectItems[0].id

            for (const item of compactProjectItems) {
                const target = document.getElementById(item.id)
                if (target && target.getBoundingClientRect().top <= threshold) {
                    current = item.id
                }
            }

            setActiveProject(current)
        }

        function scheduleUpdate() {
            window.cancelAnimationFrame(frame)
            frame = window.requestAnimationFrame(updateActiveProject)
        }

        updateActiveProject()
        window.addEventListener('scroll', scheduleUpdate, { passive: true })
        window.addEventListener('resize', scheduleUpdate)

        return () => {
            window.cancelAnimationFrame(frame)
            window.removeEventListener('scroll', scheduleUpdate)
            window.removeEventListener('resize', scheduleUpdate)
        }
    }, [])

    // HashRouter의 경로를 변경하지 않고 프로젝트 영역으로 이동
    function moveToProject(id: string) {
        const target = document.getElementById(id)
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    }

    return (
        <section id="projects" className={projectStyles.projects} aria-labelledby="main-projects-heading">
            <div className={`w1720 ${projectStyles.projectsInner}`}>
                {/* 프로젝트 목차: 데스크톱에서는 스크롤을 따라가는 좌측 메뉴 */}
                <aside className={projectStyles.projectsSidebar}>
                    <h2 id="main-projects-heading">대표 프로젝트</h2>
                    <nav className={projectStyles.projectNav} aria-label="대표 프로젝트 바로가기">
                        {compactProjectItems.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                className={projectStyles.projectNavItem}
                                aria-current={activeProject === item.id ? 'location' : undefined}
                                aria-controls={item.id}
                                onClick={() => moveToProject(item.id)}
                            >
                                {item.title}
                            </button>
                        ))}
                    </nav>
                </aside>

                <div className={projectStyles.projectList}>
                    {compactProjectItems.map((item) => (
                        <article
                            key={item.id}
                            id={item.id}
                            className={`${projectStyles.project} ${item.id === 'for-mate' ? projectStyles.forMate : ''}`}
                            aria-labelledby={`project-title-${item.id}`}
                        >
                            {/* 프로젝트 대표 소개와 시연 화면 */}
                            <div className={projectStyles.projectHero}>
                                <div className={projectStyles.projectIntro}>
                                    <div className={projectStyles.projectName}>
                                        <p className={projectStyles.category}>{item.category}</p>
                                        <h3 id={`project-title-${item.id}`}>{item.title}</h3>
                                    </div>
                                    <div className={projectStyles.projectMessage}>
                                        <h4>
                                            {item.slogan[0]}
                                            <br /> <em>{item.slogan[1]}</em>
                                        </h4>
                                        <p>{item.description}</p>
                                    </div>
                                    <dl className={projectStyles.projectMeta}>
                                        <div>
                                            <dt>기간 · 인원</dt>
                                            <dd>{item.period}</dd>
                                        </div>
                                        <div>
                                            <dt>담당 역할</dt>
                                            <dd>{item.role}</dd>
                                        </div>
                                    </dl>
                                    <ul className={projectStyles.techTags} aria-label="사용 기술">
                                        {item.tech.map((tech) => (
                                            <li key={tech}>
                                                <SkillBadge
                                                    name={tech}
                                                    iconOverride={tech === 'ChromaDB' ? 'chroma' : undefined}
                                                />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className={projectStyles.projectVisual}>
                                    <CompactProjectVisual item={item} />
                                </div>
                            </div>

                            {/* 팀 연구 결과와 개인 구현 영역을 분리 */}
                            <div className={projectStyles.projectDetail}>
                                <section className={projectStyles.results} aria-label={item.metricsTitle}>
                                    <div className={projectStyles.sectionTitle}>
                                        <h4>{item.metricsTitle}</h4>
                                    </div>
                                    <div className={projectStyles.metrics}>
                                        {item.metrics.map((metric) => (
                                            <div className={projectStyles.metric} key={metric.label}>
                                                <strong>{metric.value}</strong>
                                                <b>{metric.label}</b>
                                                <p>{metric.note}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <p className={projectStyles.evidenceNote}>{item.note}</p>
                                </section>

                                <section className={projectStyles.ownership} aria-label="개인 기여 및 문제 해결">
                                    <div className={projectStyles.sectionTitle}>
                                        <h4>개인 기여 · 문제 해결</h4>
                                    </div>
                                    <div className={projectStyles.contributionGrid}>
                                        {item.contributions.map((contribution) => (
                                            <CompactProjectDetailLink
                                                key={contribution.target}
                                                pending={item.id === 'for-mate'}
                                                className={projectStyles.contribution}
                                                to={`/projects/${item.id}?case=${contribution.target}`}
                                                label={`${contribution.title} 상세 보기`}
                                            >
                                                <span className={projectStyles.topic}>{contribution.keyword}</span>
                                                <h5>{contribution.title}</h5>
                                                <p>{contribution.description}</p>
                                                <span className={projectStyles.caseLink}>
                                                    자세히 보기 <span aria-hidden="true">↗</span>
                                                </span>
                                            </CompactProjectDetailLink>
                                        ))}
                                    </div>
                                </section>

                                <div className={projectStyles.projectActions}>
                                    <a
                                        className={projectStyles.repoLink}
                                        href={item.repo}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        GitHub <span aria-hidden="true">↗</span>
                                    </a>
                                    <CompactProjectDetailLink
                                        pending={item.id === 'for-mate'}
                                        className={projectStyles.detailLink}
                                        to={`/projects/${item.id}`}
                                        label={`${item.title} 프로젝트 상세보기`}
                                    >
                                        프로젝트 상세보기 <span aria-hidden="true">↗</span>
                                    </CompactProjectDetailLink>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

// 프로젝트와 Skills에서 동일한 기술 배지 사용
const skillIcons: Record<string, string> = {
    Python: 'python',
    PyTorch: 'pytorch',
    OpenCV: 'opencv',
    YOLO: 'ultralytics',
    'scikit-learn': 'scikitlearn',
    LangChain: 'langchain',
    LangGraph: 'langgraph',
    HTML: 'html5',
    CSS: 'css',
    JavaScript: 'javascript',
    TypeScript: 'typescript',
    React: 'react',
    Vite: 'vite',
    FastAPI: 'fastapi',
    'Node.js': 'nodedotjs',
    Express: 'express',
    PostgreSQL: 'postgresql',
    MongoDB: 'mongodb',
    SQLite: 'sqlite',
    Git: 'git',
    GitHub: 'github',
    Figma: 'figma',
}

function SkillBadge({ name, iconOverride }: { name: string; iconOverride?: string }) {
    const icon = iconOverride ?? skillIcons[name]
    return (
        <span className={styles.skillBadge}>
            {icon && (
                <img
                    src={`${import.meta.env.BASE_URL}main/skills/${icon}.svg`}
                    alt=""
                    aria-hidden="true"
                />
            )}
            {name}
        </span>
    )
}

// 기술 스택은 프로젝트 경험 및 GitHub 프로필 기준
function CompactSkills() {
    const groups = [
        ['AI / Computer Vision', 'PyTorch · OpenCV · YOLO · DINOv2 · scikit-learn'],
        ['LLM / AI Agent', 'LangChain · LangGraph'],
        ['Web', 'HTML · CSS · JavaScript · TypeScript · React · Vite · FastAPI · Node.js · Express'],
        ['Database', 'PostgreSQL · pgvector · MongoDB · SQLite · ChromaDB'],
        ['Tools', 'Git · GitHub · Figma'],
    ]
    return (
        <section id="skills" className={styles.compactSkills}>
            <div className={`${styles.compactInner} w1600`}>
                <h2>Skills</h2>
                <p>주요 기술</p>
                <div className={styles.compactTags}>
                    {['Python', 'PyTorch', 'OpenCV', 'YOLO', 'FastAPI', 'React'].map(tech => (
                        <SkillBadge key={tech} name={tech} />
                    ))}
                </div>
                {groups.map(([name, list]) => (
                    <div className={styles.compactSkillRow} key={name}>
                        <strong>{name}</strong>
                        <div className={styles.skillGroup}>
                            {list.split(' · ').map(tech => (
                                <SkillBadge key={tech} name={tech} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

// 메인 페이지: 커버, 프로필, 프로젝트 목록 및 마무리 화면
function Home() {
    void ProjectPreview
    void projects
    const location = useLocation()

    // 내부 링크로 이동할 때 지정된 섹션까지 스크롤
    useEffect(() => {
        const state = location.state as { scrollTo?: unknown } | null
        if (typeof state?.scrollTo !== 'string') return
        const frame = window.requestAnimationFrame(() => {
            const target = document.getElementById(state.scrollTo as string)
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            if (target instanceof HTMLDetailsElement) target.open = true
            target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
        })
        return () => window.cancelAnimationFrame(frame)
    }, [location.key, location.state])

    return (
        <div className={styles.sections}>
            {/* Hero: 메인 커버와 헤드라인 */}
            <PortfolioCover />

            <CompactProjects />
            <CompactSkills />
            <Profile />

            {/* Contact: 페이지 마지막 인사와 연락처 링크 */}
            <PortfolioContact />
        </div>
    )
}

export default Home
