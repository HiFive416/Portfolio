import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { projects, type PortfolioProject } from '../data/projects'
import { jjaiya } from '../data/jjaiya'
import styles from './Home.module.css'

// 공통 링크와 기존 포트폴리오 이미지 경로
const github = 'https://github.com/OhSeungAh2'
const blog = 'https://sdesign416.tistory.com/'
const oldAssets = 'https://sdesign416.github.io/images'

// 메인 커버와 하단에 표시하는 원형 장식
function Orbs() {
    return (
        <div className={styles.orbs} aria-hidden="true">
            <span />
            <span />
            <span />
        </div>
    )
}

// 스크롤 시 콘텐츠가 화면에 나타나는 공통 애니메이션
function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
    const reduced = useReducedMotion()
    return (
        <motion.div
            className={className}
            initial={reduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            {children}
        </motion.div>
    )
}

// About 화면: 프로필, 연락처, 경력, 교육 및 자격증
function Profile() {
    return (
        <section id="about" className={styles.profile}>
            <div className={styles.profileInner}>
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

// JJAIYA 메인: Key Research 카드 데이터
const jjaiyaResearch = [
    {
        name: '자율사회 실험',
        title: 'Autonomous Society',
        text: '자율적인 환경에서 AI 에이전트의 협력·경쟁·의사결정 행동을 관찰했습니다.'
    },
    {
        name: '수직사회 실험',
        title: 'Hierarchical Society',
        text: '역할과 위계가 부여된 환경에서 정보 전달 및 협업 과정의 오류를 분석했습니다.'
    },
    {
        name: '독립 검증 체계 연구',
        title: 'Agent Guard',
        text: '에이전트 협업에서 발생하는 오류를 탐지하고 대응하기 위한 독립 검증 체계를 연구했습니다.'
    },
    {
        name: '업무 환경 적용',
        title: 'Real-World Application',
        text: '사회 시뮬레이션에서 발견한 문제와 검증 체계를 실제 업무 환경에 적용했습니다.'
    },
    {
        name: '성능 및 효율성 평가',
        title: 'Performance & Efficiency',
        text: '모델 조합, 검증 체계, 토큰 사용량에 따른 결과를 비교하고 분석했습니다.'
    },
]

// JJAIYA 메인: Research Results 카드 데이터
const jjaiyaResults = [
    {
        value: '117건',
        label: '멀티 에이전트 협업의 구조적 한계 발견',
        note: '자율사회에서는 협력의 성립이 실제 공동 행동을 보장하지 않는 사례를 확인했습니다. 수직사회에서는 정보 누락·왜곡·오류 전파 등을 포함한 117건의 사례를 16개 유형으로 분류했습니다.'
    },
    {
        value: '2 → 0건',
        label: '독립 검증 및 오류 복구 체계 구축',
        note: 'Python 기반 정량 검증과 LLM 기반 의미 검증을 결합한 Hybrid Agent Guard를 구축했습니다. 특정 복구 사례에서 차단 이슈 2건이 재검증 후 모두 해소되었습니다.'
    },
    {
        value: '+36.3%p',
        label: '실제 업무 환경에서의 개선 가능성 확인',
        note: '원본 질문 보존, 조사 범위 관리, 공통 근거 활용 등 업무 수행 구조를 개선하여 핵심 벤치마크 문항 점수가 초기 버전 25%에서 개선 버전 61.3%로 상승했습니다.'
    },
    {
        value: '약 20% ↓',
        label: '모델 성능과 실행 효율성의 균형 확인',
        note: '대표 모델 조합은 고성능 조합 대비 약 20% 적은 토큰을 사용하면서 보조 문항을 포함한 평가에서 유사한 점수(64% vs 63.5%)를 기록했습니다.'
    },
]

// JJAIYA 메인: Overview 소개 문구
const jjaiyaOverviewLines = [
    <b>협업하는 AI 에이전트는 어떻게 신뢰할 수 있는 결과를 만들어내는가?</b>,

    <>JJAIYA는 멀티 에이전트 시스템의 협업 과정에서 발생하는 <b>정보 왜곡과 의사결정 오류</b>를 탐구하고, 이를 해결하기 위한 연구 프로젝트입니다.</>,

    <>자율사회와 수직사회 환경에서 에이전트 간 상호작용을 실험·관찰하고, 발견된 문제를 바탕으로 <b>독립 검증 체계와 오류 대응 아키텍처</b>를 설계했습니다. 이를 실제 업무 환경에 적용하여 멀티 에이전트 시스템의 <b>안정성과 신뢰성</b>을 높이는 방안을 연구했습니다.</>,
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
    return (
        <article id={project.id} className={styles.project} style={{ '--project-color': project.color } as React.CSSProperties}>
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
                            {isJJAIYA ? (
                                <Link to="/projects/jjaiya">View Project <ArrowUpRight /></Link>
                            ) : (
                                <Link to="/" state={{ scrollTo: project.id + '-overview' }}>View Project <ArrowDown /></Link>
                            )}
                            {project.repository && (
                                <a href={project.repository} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
                            )}
                            {isJJAIYA && (
                                <Link to="/projects/jjaiya?tab=resources">발표자료 · 관련 문서 <ArrowUpRight /></Link>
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
                                ) : (
                                    <div className={styles.screenContent}>
                                        <p>{project.category}</p>
                                        <strong>{project.name}</strong>
                                        <div className={styles.screenFlow}>
                                            {project.flow.map((item, i) => (
                                                <span key={item}><b>{i + 1}</b>{item}</span>
                                            ))}
                                        </div>
                                        <small>프로젝트 구성 개요</small>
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

// 메인 페이지: 커버, 프로필, 프로젝트 목록 및 마무리 화면
function Home() {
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
            <section id="hero" className={styles.cover}>
                <div className={styles.coverBg} aria-hidden="true" />
                <div className={styles.coverInner}>
                    <div className={styles.coverTop}>
                        <p>Portfolio</p>
                        <Orbs />
                    </div>

                    <div className={styles.coverSlogan}>
                        <p>COMPUTER VISION · AI DEVELOPER</p>
                        <h1>
                            <span>시각 데이터를 <b>탐구</b>하고,</span>
                            <span><b>실험</b>과 <b>검증</b>으로 발전하는</span>
                            <span>AI 개발자 오승아입니다.</span>
                        </h1>
                    </div>

                    {/* 커버 하단 연락처 링크 */}
                    <div className={styles.coverBottom}>
                        <Orbs />
                        <div>
                            <p>Contact</p>
                            <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
                            <a href={blog} target="_blank" rel="noreferrer">Blog <ArrowUpRight /></a>
                        </div>
                    </div>

                    <Link
                        className={styles.scrollDown}
                        to="/"
                        state={{ scrollTo: 'about' }}
                        aria-label="프로필로 이동"
                    >
                        <ArrowDown />
                    </Link>
                </div>
            </section>

            {/* About: 프로필 및 이력 */}
            <Profile />

            {/* Main Projects: 주요 프로젝트 목록 */}
            <section id="projects" aria-label="Main Projects">
                {projects.map((project, index) => (
                    <ProjectPreview key={project.id} project={project} index={index} />
                ))}
            </section>

            {/* More Projects: 추가 프로젝트와 개발 기록 */}
            <section id="more-works" className={styles.more}>
                <Reveal className={styles.moreInner}>
                    <h2>More Projects</h2>
                    <div className={styles.moreGrid}>
                        <article>
                            <span>REINFORCEMENT LEARNING</span>
                            <h3>PPO 실습</h3>
                            <p>강화학습 모델 학습 및 성능 비교</p>
                        </article>
                    </div>

                    {/* Dev Log: 기술 블로그 소개 */}
                    <div id="dev-log" className={styles.devLog}>
                        <h2>Dev Log</h2>
                        <p>학습 과정과 개발 경험을 기술 블로그에 기록합니다.</p>
                        <a href={blog} target="_blank" rel="noreferrer">Visit Blog <ArrowUpRight /></a>
                    </div>
                </Reveal>
            </section>

            {/* Contact: 페이지 마지막 인사와 연락처 링크 */}
            <section id="contact" className={styles.end}>
                <Reveal className={styles.endInner}>
                    <Orbs />
                    <p>AI Developer Portfolio</p>
                    <h2>Thank you.</h2>
                    <div className={styles.endLinks}>
                        <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
                        <a href={blog} target="_blank" rel="noreferrer">Blog <ArrowUpRight /></a>
                    </div>
                </Reveal>
            </section>
        </div>
    )
}

export default Home
