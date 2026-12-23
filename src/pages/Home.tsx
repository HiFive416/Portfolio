import { PortfolioCover, PortfolioContact } from './LegacyPortfolioFrame'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { projects, type PortfolioProject } from '../data/projects'
import { jjaiya } from '../data/jjaiya'
import { forMate } from '../data/forMate'
import ForMateMatchedSummary from './ForMateMatchedSummary'
import jjaiyaTheme from './JJAIYATheme.module.css'
import forMateTheme from './ForMateTheme.module.css'
import styles from './Home.module.css'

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
                                    <img className={styles.realScreenshot} src={forMate.cover} alt="For Mate 서비스 화면" />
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

// 메인 프로젝트 요약
function CompactProjects() {
    const items = [
        { id: 'jjaiya', title: 'JJAIYA', category: 'AI AGENT / LLM RESEARCH', description: '멀티 에이전트 협업 오류를 분석하고 독립 검증과 장애 복구를 재무 분석 업무에 적용한 연구', meta: '2026.11 – 2026.12 · 6인 팀 · 팀장 / 시스템 개선 / 프론트엔드', tech: ['Python', 'LangChain', 'LangGraph', 'FastAPI', 'PostgreSQL', 'ChromaDB'], problems: [['협업 과정의 오류', '독립 검증 및 재검증 흐름 설계', 'guard'], ['실행 중단', '체크포인트 기반 복구 기능 구현', 'resume'], ['실험 기록 관리', '실행 로그 분석과 결과 시트 자동 연동', 'logs']], metrics: [['117건', '협업 오류 사례 분석'], ['25% → 61.3%', '재무 분석 핵심 문항 점수']], note: '팀 연구 결과 · 평가 조건은 상세 페이지 참조', image: jjaiya.screenshot, repo: 'https://github.com/moon-light-6/JJAIYA' },
        { id: 'for-mate', title: 'For Mate', category: 'COMPUTER VISION / IMAGE RETRIEVAL', description: '동물 이미지의 개체별 특징을 활용해 실종·발견 동물의 유사 후보를 찾는 서비스', meta: '2026.08 – 2026.09 · 6인 팀 · CV 서빙 연동 / 매칭 백엔드 / 프론트엔드', tech: ['Python', 'PyTorch', 'DINOv2', 'FastAPI', 'PostgreSQL', 'pgvector', 'React'], problems: [['임베딩 공간 혼용', '모델 버전과 종별 벡터 공간 분리', 'embedding'], ['후보 순위 정리', '여러 사진의 후보 집계 및 순위 후처리', 'ranking'], ['매칭 대상 누락', '발견 제보 임베딩 및 알림 연동', 'found']], metrics: [['91.6%', '개 Recall@5'], ['82.8%', '고양이 Recall@5']], note: '팀 모델 평가 · 종별 정답 383개체와 방해 이미지 3,000장', image: forMate.cover, repo: 'https://github.com/team-formate/for_mate' },
    ]
    return <section id="projects" className={styles.compactProjects}><div className={`${styles.compactInner} w1600`}>
        <h2>Projects</h2>{items.map(item => <article key={item.id} id={item.id} className={item.id === 'jjaiya' ? styles.compactCard : `${styles.compactCard} ${styles.compactGreen}`}>
            <div><p className={styles.compactCategory}>{item.category}</p><h3>{item.title}</h3><p>{item.description}</p><p className={styles.compactMeta}>{item.meta}</p><ul className={styles.compactTags}>{item.tech.map(t => <li key={t}>{t}</li>)}</ul><h4>핵심 문제 해결</h4><ul className={styles.compactProblems}>{item.problems.map(([problem, solution, target]) => <li key={problem}><Link to={`/projects/${item.id}?case=${target}`} aria-label={`${problem} 상세 보기`}><strong>{problem}</strong><span>{solution}</span><span className={styles.compactArrow} aria-hidden="true">↗</span></Link></li>)}</ul><div className={styles.compactResults}><h4>팀 연구 성과</h4><div className={styles.compactMetrics}>{item.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><p className={styles.compactNote}>{item.note}</p></div></div>
            <div className={styles.compactVisual}><div className={`${styles.monitor} ${styles.compactMonitor}`}><img className={styles.monitorFrame} src={oldAssets + '/mockup-pc.png'} alt="" /><div className={`${styles.monitorScreen} ${styles.compactMonitorScreen}`}>{item.image ? <img src={item.image} alt={`${item.title} 구현 화면`} /> : <span>서비스 화면 추가 예정</span>}</div></div></div>
            <div className={styles.compactLinks}><Link to={`/projects/${item.id}`}>프로젝트 상세보기 ↗</Link><a href={item.repo} target="_blank" rel="noreferrer">GitHub ↗</a></div>
        </article>)}
    </div></section>
}

// 기술 스택은 프로젝트 경험 및 GitHub 프로필 기준
function CompactSkills() {
    const groups = [['AI / Computer Vision', 'PyTorch · OpenCV · YOLO · DINOv2 · scikit-learn'], ['LLM / AI Agent', 'LangChain · LangGraph'], ['Web', 'HTML · CSS · JavaScript · TypeScript · React · Vite · FastAPI · Node.js · Express'], ['Database', 'PostgreSQL · pgvector · MongoDB · SQLite · ChromaDB'], ['Tools', 'Git · GitHub · Figma']]
    return <section id="skills" className={styles.compactSkills}><div className={`${styles.compactInner} w1600`}><h2>Skills</h2><p>주요 기술</p><div className={styles.compactTags}>{['Python', 'PyTorch', 'OpenCV', 'YOLO', 'FastAPI', 'React'].map(t => <span key={t}>{t}</span>)}</div>{groups.map(([name, list]) => <div className={styles.compactSkillRow} key={name}><strong>{name}</strong><span>{list}</span></div>)}</div></section>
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
