import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PortfolioCover, PortfolioContact } from './LegacyPortfolioFrame'
import ScrollReveal from '../components/common/ScrollReveal'
import GitHubIcon from '../components/common/GitHubIcon'
import ForMateScreenshot from './ForMateScreenshot'
import { featuredProjects, otherProjects, skillGroups, type FeaturedProject, type OtherProject } from '../data/mainPortfolio'
import styles from './MainProjects.module.css'

const base = import.meta.env.BASE_URL
const github = 'https://github.com/HiFive416'
const blog = 'https://sdesign416.tistory.com/'

function GitHubLabel() {
    return (
        <span className={styles.gitLabel}>
            <GitHubIcon />
            GitHub
        </span>
    )
}

// 프로젝트와 프로필에서 같은 기술 배지를 사용합니다.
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
    ChromaDB: 'chroma',
    Git: 'git',
    GitHub: 'github',
    Figma: 'figma',
}

function SkillTags({ tech }: { tech: string[] }) {
    return (
        <ul className={styles.tags} aria-label="사용 기술">
            {tech.map((name) => (
                <li className={styles.tag} key={name}>
                    {skillIcons[name] && (
                        <img src={`${base}main/skills/${skillIcons[name]}.svg`} alt="" aria-hidden="true" />
                    )}
                    {name}
                </li>
            ))}
        </ul>
    )
}

// 프로필, 경력·교육 및 기술 스택을 하나의 영역에 표시합니다.
function Profile() {
    return (
        <section id="about" className={`${styles.section} ${styles.profile}`} aria-labelledby="about-heading">
            <div className="w1600">
                <div className={styles.sectionHeading}>
                    <h2 id="about-heading">About me</h2>
                </div>
                <ScrollReveal className={styles.profilePanel}>
                    <div className={styles.profileIdentity}>
                        <div className={styles.portrait}>
                            <img src={`${base}main/osa.png`} alt="오승아 프로필 사진" loading="lazy" />
                        </div>
                        <div className={styles.profileName}>
                            <h3>오승아</h3>
                            <p>COMPUTER VISION · AI DEVELOPER</p>
                        </div>
                        <p className={styles.profileIntro}>
                            문제의 원인을 찾고, 검증하며,<br />
                            끝까지 구현하는 신입 AI 개발자입니다.
                        </p>
                        <div className={styles.profileLinks}>
                            <a href={github} target="_blank" rel="noreferrer">
                                <GitHubLabel /> <span aria-hidden="true">↗</span>
                            </a>
                            <a href={blog} target="_blank" rel="noreferrer">기술 블로그 ↗</a>
                        </div>
                    </div>
                    <div className={styles.profileContent}>
                        <div className={styles.experienceGrid} id="journey">
                            <article>
                                <h4>Experience</h4>
                                <p className={styles.period}>2021 – 2025</p>
                                <p>웹디자인 실무 경력</p>
                            </article>
                            <article>
                                <h4>Education</h4>
                                <time dateTime="2026-12">2026.12</time>
                                <p>랭체인 기반 AI KDT 과정 수료</p>
                            </article>
                        </div>
                        <section className={styles.skillArea} id="skills" aria-labelledby="skills-heading">
                            <h4 id="skills-heading">기술 스택</h4>
                            {skillGroups.map((group) => (
                                <div className={styles.skillRow} key={group.name}>
                                    <strong>{group.name}</strong>
                                    <SkillTags tech={group.tech} />
                                </div>
                            ))}
                        </section>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    )
}

// 공개 준비 중인 상세 링크는 실제 이동 경로를 렌더링하지 않습니다.
function DetailLink({ ready, to, className, label, children }: {
    ready: boolean
    to: string
    className: string
    label: string
    children: ReactNode
}) {
    if (ready) {
        return <Link className={className} to={to} aria-label={label}>{children}</Link>
    }

    return (
        <div
            className={`${className} ${styles.pendingLink}`}
            role="link"
            aria-disabled="true"
            aria-label={`${label} · 준비 중입니다`}
            tabIndex={0}
        >
            {children}
            <span className={styles.pendingTooltip} aria-hidden="true">준비 중입니다</span>
        </div>
    )
}

// 대표 프로젝트의 실제 결과 화면을 동일한 크기의 프레임에 배치합니다.
function ProjectVisual({ project }: { project: FeaturedProject }) {
    return (
        <figure className={styles.visual}>
            <div className={styles.visualFrame}>
                {project.id === 'for-mate' ? (
                    <ForMateScreenshot src={project.image} alt={project.imageAlt} crop="cover" />
                ) : (
                    <img className={styles.projectImage} src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
                )}
            </div>
            <figcaption>{project.imageCaption}</figcaption>
        </figure>
    )
}

// 대표 프로젝트: 소개, 팀 성과와 개인 기여를 각각 하나의 단락으로 구성합니다.
function ProjectCard({ project }: { project: FeaturedProject }) {
    const detailPath = `/projects/${project.id}`
    return (
        <article
            className={`${styles.featuredCard} ${styles[project.tone]}`}
            id={project.id}
            aria-labelledby={`project-title-${project.id}`}
        >
            <div className={styles.featuredTop}>
                <ProjectVisual project={project} />
                <div className={styles.projectIntro}>
                    <div className={styles.projectHeading}>
                        <p className={styles.category}>{project.category}</p>
                        <h3 id={`project-title-${project.id}`}>{project.title}</h3>
                    </div>
                    <div className={styles.projectNarrative}>
                        <h4 className={styles.slogan}>
                            {project.slogan[0]}<br />
                            <em>{project.slogan[1]}</em>
                        </h4>
                        <p className={styles.projectDesc}>{project.description}</p>
                    </div>
                    <div className={styles.projectInfo}>
                        <dl className={styles.projectMeta}>
                            <div>
                                <dt>기간 · 인원</dt>
                                <dd>{project.period}</dd>
                            </div>
                            <div>
                                <dt>담당 역할</dt>
                                <dd>{project.role}</dd>
                            </div>
                        </dl>
                        <SkillTags tech={project.tech} />
                    </div>
                </div>
            </div>
            <div className={styles.featuredBottom}>
                <section className={styles.evidence} aria-label={project.metricsTitle}>
                    <h4>{project.metricsTitle}</h4>
                    <div className={`${styles.metricGrid}${project.featureResults ? ` ${styles.featureMetrics}` : ''}`}>
                        {project.metrics.map((metric) => (
                            <div className={styles.metric} key={metric.label}>
                                <strong>{metric.value}</strong>
                                <b>{metric.label}</b>
                                <small>{metric.note}</small>
                            </div>
                        ))}
                    </div>
                    <p className={styles.note}>{project.note}</p>
                </section>
                <section className={styles.contributions} aria-label="개인 기여">
                    <h4>개인 기여</h4>
                    <ul>
                        {project.contributions.map((contribution) => (
                            <li key={contribution.keyword}>
                                {contribution.target ? (
                                    <DetailLink
                                        ready={project.detailReady}
                                        to={`${detailPath}?case=${contribution.target}`}
                                        className={styles.contributionLink}
                                        label={`${contribution.title} 상세 보기`}
                                    >
                                        <b>{contribution.keyword}</b>
                                        <span>{contribution.description}</span>
                                    </DetailLink>
                                ) : (
                                    <div className={styles.contributionText}>
                                        <b>{contribution.keyword}</b>
                                        <span>{contribution.description}</span>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
            <div className={styles.projectActions}>
                <a className={styles.githubLink} href={project.repo} target="_blank" rel="noreferrer">
                    <GitHubLabel /> <span aria-hidden="true">↗</span>
                </a>
                <DetailLink
                    ready={project.detailReady}
                    to={detailPath}
                    className={styles.cta}
                    label={`${project.title} 프로젝트 상세보기`}
                >
                    프로젝트 상세보기 <span aria-hidden="true">↗</span>
                </DetailLink>
            </div>
        </article>
    )
}

// 현재 읽고 있는 대표 프로젝트에 맞춰 좌측 고정 메뉴를 갱신합니다.
function FeaturedProjects() {
    const [activeProject, setActiveProject] = useState(featuredProjects[0].id)

    useEffect(() => {
        let frame = 0

        function updateActiveProject() {
            const threshold = Math.max(120, window.innerHeight * 0.28)
            let current = featuredProjects[0].id

            for (const project of featuredProjects) {
                const target = document.getElementById(project.id)
                if (target && target.getBoundingClientRect().top <= threshold) current = project.id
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

    function moveToProject(id: string) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        setActiveProject(id)
        document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    }

    return (
        <section id="projects" className={`${styles.section} ${styles.featured}`} aria-labelledby="projects-heading">
            <div className="w1600">
                <div className={styles.sectionHeading}>
                    <h2 id="projects-heading">대표 프로젝트</h2>
                    <p>연구부터 실제 서비스 구현까지</p>
                </div>
                <div className={styles.featuredLayout}>
                    <aside className={styles.projectNav}>
                        <nav aria-label="대표 프로젝트 바로가기">
                            <ul>
                                {featuredProjects.map((project) => (
                                    <li key={project.id}>
                                        <button
                                            type="button"
                                            aria-current={activeProject === project.id ? 'location' : undefined}
                                            aria-controls={project.id}
                                            onClick={() => moveToProject(project.id)}
                                        >
                                            <strong>{project.title}</strong>
                                            <small>{project.navLabel}</small>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </aside>
                    <div className={styles.featuredList}>
                        {featuredProjects.map((project) => <ProjectCard project={project} key={project.id} />)}
                    </div>
                </div>
            </div>
        </section>
    )
}

// 시연 이미지가 없는 프로젝트는 실제 저장소의 구조를 간단한 개념도로 표현합니다.
function OtherProjectVisual({ project }: { project: OtherProject }) {
    const media = project.media
    const mediaClass = media.type === 'image'
        ? project.id === 'smart-face-camera' ? styles.cvMedia : styles.rlMedia
        : styles[media.type]

    return (
        <figure className={styles.otherVisual}>
            <div className={`${styles.otherMedia} ${mediaClass}`}>
                {media.type === 'image' ? (
                    <img src={media.path} alt={media.alt} loading="lazy" decoding="async" />
                ) : media.type === 'webrtc' ? (
                    <div className={styles.webDiagram} aria-label="WebRTC 서비스 연결 개념도">
                        <div><b>선생님</b><span>카메라 · 마이크</span></div>
                        <span className={styles.signal}>WebRTC<br />⇄</span>
                        <div><b>학생</b><span>영상 · 음성</span></div>
                        <small>Socket.IO · 연결 시그널링</small>
                    </div>
                ) : (
                    <div className={styles.notificationDiagram} aria-label="XProject 실시간 알림 흐름 개념도">
                        <div className={styles.notificationSource}>
                            <strong>게시판</strong>
                            <span>작성 · 수정 · 삭제 · 좋아요</span>
                        </div>
                        <span className={styles.notificationChannel}>↓ Socket.IO</span>
                        <div className={styles.notificationTarget}>
                            <strong>실시간 알림</strong>
                            <span>게시글 변경 · 좋아요 알림</span>
                        </div>
                    </div>
                )}
            </div>
            <figcaption>{project.mediaCaption}</figcaption>
        </figure>
    )
}

// 대표 프로젝트 외의 연구 및 팀 과제는 작은 카드로 구분합니다.
function OtherProjects() {
    return (
        <section id="others" className={`${styles.section} ${styles.others}`} aria-labelledby="others-heading">
            <div className="w1600">
                <div className={styles.sectionHeading}>
                    <h2 id="others-heading">다른 프로젝트</h2>
                    <p>연구 및 팀 과제</p>
                </div>
                <div className={styles.otherGrid}>
                    {otherProjects.map((project) => (
                        <article className={styles.otherCard} key={project.id} id={project.id}>
                            <OtherProjectVisual project={project} />
                            <div className={styles.otherBody}>
                                <div className={styles.otherHeading}>
                                    <p className={styles.category}>{project.category}</p>
                                    <h3>{project.title}</h3>
                                </div>
                                <p className={styles.otherDescription}>{project.description}</p>
                                <SkillTags tech={project.tech} />
                                <div className={styles.otherActions}>
                                    <a className={styles.githubLink} href={project.repo} target="_blank" rel="noreferrer">
                                        <GitHubLabel /> <span aria-hidden="true">↗</span>
                                    </a>
                                    <DetailLink
                                        ready={false}
                                        to={`/projects/${project.id}`}
                                        className={styles.cta}
                                        label={`${project.title} 프로젝트 상세보기`}
                                    >
                                        상세보기 <span aria-hidden="true">↗</span>
                                    </DetailLink>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

// 메인 구성: 기존 커버 → 프로필·스킬 → 대표 프로젝트 → 다른 프로젝트 → 기존 Contact
export default function Home() {
    const location = useLocation()

    useEffect(() => {
        const state = location.state as { scrollTo?: unknown } | null
        if (typeof state?.scrollTo !== 'string') return

        const targetId = state.scrollTo
        const frame = window.requestAnimationFrame(() => {
            const target = document.getElementById(targetId)
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
            if (target instanceof HTMLDetailsElement) target.open = true
            target?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
        })

        return () => window.cancelAnimationFrame(frame)
    }, [location.key, location.state])

    return (
        <div className={styles.page}>
            <PortfolioCover />
            <Profile />
            <FeaturedProjects />
            <OtherProjects />
            <PortfolioContact />
        </div>
    )
}
