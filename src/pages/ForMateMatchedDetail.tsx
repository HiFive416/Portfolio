import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import GitHubIcon from '../components/common/GitHubIcon'
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Bell,
    Camera,
    ChevronDown,
    CodeXml,
    Database,
    FileText,
    ScanLine,
    Search,
    UserRound,
} from 'lucide-react'
import { forMate } from '../data/forMate'
import {
    researchStages,
    modelComparisons,
    contributionDetails,
    troubleshootingCases,
} from '../data/forMateMatchedContent'
import ForMateMatchedSlider from './ForMateMatchedSlider'
import ForMateScreenshot from './ForMateScreenshot'
import styles from '../styles/ProjectDetailShared.module.css'
import layout from '../styles/ProjectDetailLayout.module.css'
import theme from './ForMateTheme.module.css'

const sections = [
    { id: 'intro', label: 'Introduction · 프로젝트 소개' },
    { id: 'overview', label: 'Overview · 연구 개요' },
    { id: 'research', label: 'Research · 연구 과정' },
    { id: 'architecture', label: 'Architecture · 시스템 설계' },
    { id: 'my-contribution', label: 'My Contribution · 개인 기여도' },
    { id: 'troubleshooting', label: 'Troubleshooting · 문제 해결' },
    { id: 'evaluation', label: 'Evaluation · 연구 결과 및 한계' },
    { id: 'resources', label: 'Resources · 관련 자료' },
] as const

type SectionId = (typeof sections)[number]['id']
const sectionLayout: Partial<Record<SectionId, string>> = {
    overview: layout.overviewSection + ' ' + theme.overview,
    architecture: layout.architectureSection,
    'my-contribution': layout.contributionSection,
    evaluation: layout.evaluationSection,
    resources: layout.resourcesSection,
}

const matchMetrics = [
    { label: 'Recall@1', dog: 84.1, cat: 76.8, description: '첫 번째 후보에 정답 개체가 포함된 비율' },
    { label: 'Recall@5', dog: 91.6, cat: 82.8, description: '상위 5개 후보에 정답 개체가 포함된 비율' },
    { label: 'Recall@10', dog: 93.2, cat: 84.3, description: '상위 10개 후보에 정답 개체가 포함된 비율' },
]
const operatingStructure = [
    ['RT-DETR', '동물 영역 추출과 입력 크기 정규화'],
    ['DINOv2 + 투영층', '개·고양이별 이미지 특징 벡터 생성'],
    ['pgvector', '동일 종·모델 공간의 후보 벡터 검색'],
]
const caseIds: Record<string, string> = {
    '동일 후보가 여러 번 나타나는 문제': 'duplicate',
    '사진마다 달라지는 후보 순위': 'ranking',
    '모델 변경 후 벡터 비교 문제': 'embedding',
    '발견 제보가 알림에서 빠지는 문제': 'found',
}

function External({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <a className={styles.external} href={href} target="_blank" rel="noreferrer">
            {href.startsWith('https://github.com/') && <GitHubIcon />}
            {children}
            <ArrowUpRight aria-hidden="true" />
        </a>
    )
}

function scrollToId(id: string) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

function scrollToSection(id: SectionId) {
    scrollToId('detail-' + id)
}

function DataTable({ headings, rows }: { headings: string[]; rows: string[][] }) {
    return (
        <div className={styles.researchTableWrap}>
            <table className={styles.researchTable}>
                <thead>
                    <tr>
                        {headings.map((heading) => (
                            <th scope="col" key={heading}>
                                {heading}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row[0]}>
                            <th scope="row">{row[0]}</th>
                            {row.slice(1).map((cell, index) => (
                                <td key={index}>{cell}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

// 실제 서비스 흐름을 설명하는 개념도. 등록된 시연 이미지가 있을 때만 화면을 표시합니다.
const serviceSteps = [
    { icon: Camera, title: '공고·사진 등록', text: '실종·발견·구조동물 사진' },
    { icon: ScanLine, title: '개체 특징 추출', text: 'RT-DETR · DINOv2' },
    { icon: Search, title: '유사 후보 검색', text: '같은 종·모델 공간 조회' },
    { icon: Bell, title: '비교·알림', text: '후보 순위와 매칭 결과 확인' },
]

function ServiceFlow({ compact = false }: { compact?: boolean }) {
    return (
        <figure
            className={compact ? theme.compactFlow : theme.serviceFlow}
            aria-label="For Mate 서비스 구성 개념도"
        >
            <div className={theme.serviceFlowHeader}>
                <strong>For Mate</strong>
                <span>Animal Re-ID · Matching</span>
            </div>
            <div className={theme.serviceSteps}>
                {serviceSteps.map(({ icon: Icon, title, text }, index) => (
                    <div className={theme.serviceStep} key={title}>
                        <Icon size={25} aria-hidden="true" />
                        <div>
                            <b>{title}</b>
                            <p>{text}</p>
                        </div>
                        {index < serviceSteps.length - 1 && (
                            <ArrowRight className={theme.serviceArrow} aria-hidden="true" />
                        )}
                    </div>
                ))}
            </div>
            <figcaption>서비스 구성 개념도</figcaption>
        </figure>
    )
}

// 01. 프로젝트 소개와 기술 스택
function Introduction() {
    const groups = [
        { title: 'Frontend', tech: ['React', 'Vite', 'React Router'] },
        { title: 'Backend & API', tech: ['Node.js', 'Express', 'FastAPI'] },
        { title: 'Database & Storage', tech: ['PostgreSQL', 'pgvector', 'Cloudflare R2'] },
        { title: 'Computer Vision', tech: ['Python', 'PyTorch', 'DINOv2', 'RT-DETR'] },
    ]
    const primary = ['React', 'FastAPI', 'PostgreSQL', 'pgvector', 'Python', 'PyTorch', 'DINOv2', 'RT-DETR']

    return (
        <div className={layout.introContent}>
            <div className={layout.introCopy}>
                <h3 className={layout.introSlogan}>
                    동물의 시각적 특징으로,
                    <br />
                    <em>실종동물의 유사 후보를 찾다.</em>
                </h3>
                <div className={layout.introRule + ' ' + theme.introRule} />
                <p className={layout.introLead}>
                    For Mate는 실종 공고와 발견·구조동물 사진을 비교해 동일 개체일 가능성이 있는 후보를 제시하는
                    컴퓨터 비전 프로젝트입니다. 개체 재식별 모델과 검색 조건을 팀에서 연구하고, 이를 공고 등록,
                    후보 비교, 매칭 알림까지 연결한 서비스로 구현했습니다.
                </p>
            </div>
            <div className={theme.stackGroups}>
                {groups.map((group) => (
                    <div key={group.title} className={layout.stackBlock}>
                        <h4 className={layout.stackHeading + ' ' + theme.stackHeading}>{group.title}</h4>
                        <div className={layout.techTags + ' ' + theme.techTags}>
                            {group.tech.map((tech) => (
                                <span key={tech} className={primary.includes(tech) ? layout.primary : undefined}>
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

// 02. 연구 개요와 서비스 연결
function Overview() {
    const questionRows = [
        [
            ['개체 구분', '품종과 외형이 비슷한 동물 중 같은 개체를 찾을 수 있는가?'],
            ['평가 조건', '후보 규모와 촬영 환경이 달라져도 검색 성능을 유지하는가?'],
            ['후보 제공', '사진별 검색 결과와 중복 후보를 어떻게 정리할 것인가?'],
            ['서비스 연결', '실종·발견 공고와 매칭 알림을 연결할 수 있는가?'],
        ],
        [
            ['Animal Re-ID', '동일 품종 안에서 개체별 시각 특징을 구분하는 방법은 무엇인가?'],
            ['Team Research', '보호소 사진과 방해 후보를 포함한 검색 성능은 어떠한가?'],
            ['Matching', '여러 사진과 데이터 출처를 고려해 후보 순위를 어떻게 구성할까?'],
            ['For Mate', '후보를 사용자가 직접 비교하고 확인하는 흐름을 어떻게 구현할까?'],
        ],
    ]
    const slides = forMate.screens.flatMap((screen) =>
        screen.path ? [{ src: screen.path, caption: screen.title + ' · ' + screen.description }] : [],
    )

    return (
        <div className={layout.overviewContent}>
            <div className={layout.questionPanel + ' ' + theme.questionPanel}>
                <div className={layout.questionHeadline}>
                    <h3>사진이 달라져도 같은 동물을 찾을 수 있을까?</h3>
                    <p>
                        실종동물 검색에서는 품종과 색상이 비슷한 후보가 많고, 같은 동물도 촬영 각도와 털 상태에
                        따라 다르게 보입니다. 공고의 텍스트 정보와 함께 이미지 특징을 활용할 방법을 연구했습니다.
                    </p>
                </div>
                <div className={layout.questionMarquee} aria-label="연구 질문 목록">
                    {questionRows.map((questions, index) => (
                        <div
                            className={layout.questionLane + (index === 1 ? ' ' + layout.reverseLane : '')}
                            key={index}
                        >
                            <div className={layout.questionTrack}>
                                {[0, 1].map((copy) => (
                                    <div
                                        className={layout.questionGroup}
                                        key={copy}
                                        aria-hidden={copy === 1 ? true : undefined}
                                    >
                                        {questions.map(([title, question]) => (
                                            <article
                                                key={title}
                                                className={layout.floatingQuestion + ' ' + theme.floatingQuestion}
                                            >
                                                <span>{title}</span>
                                                <strong>{question}</strong>
                                            </article>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                <div className={theme.questionConnector}>
                    <span />
                    <ArrowDown size={19} aria-hidden="true" />
                </div>
                <div className={theme.researchAnswer}>
                    <div className={theme.answerGlow} aria-hidden="true" />
                    <div className={theme.answerCopy}>
                        <p>그래서,</p>
                        <h4>
                            개체 재식별 모델을 비교하고
                            <br />
                            실종·발견 공고와 유사 후보 검색을 연결했습니다.
                        </h4>
                    </div>
                </div>
            </div>
            <section className={theme.demoShowcase}>
                <div className={theme.centerHeading}>
                    <h3>{slides.length ? '구현 화면' : '서비스 구현 흐름'}</h3>
                    <p>공고 등록부터 매칭 요청, 후보 비교와 알림을 사용자가 확인할 수 있도록 연결했습니다.</p>
                </div>
                {slides.length ? <ForMateMatchedSlider slides={slides} /> : <ServiceFlow />}
                <p className={theme.scopeNote}>
                    팀은 개체 재식별 모델과 평가 조건을 연구했고, 저는 공고·매칭 화면, 발견 제보 매칭 및 후보
                    후처리 서버 로직을 구현했습니다.
                </p>
            </section>
        </div>
    )
}

// 03. 연구 과정: 상세 버튼에서 전체 실험 내용을 확인
function Research() {
    const [openStage, setOpenStage] = useState<number | null>(null)
    const stageNames = ['문제 정의', '모델 비교', '특징 추출', '후보 순위 구성']

    useEffect(() => {
        if (openStage !== null) scrollToId('formate-stage-' + openStage)
    }, [openStage])

    return (
        <div className={layout.researchSummary}>
            <div className={layout.sectionLead}>
                <h3>
                    모델 비교에서 <em>실제 후보 검색까지.</em>
                </h3>
                <p>
                    개체 재식별 모델의 특징과 평가 조건을 검토하고, 보호소 사진과 방해 후보를 포함한 검색 결과를
                    서비스 순위로 연결했습니다. 모델 학습과 선정은 팀 연구 범위입니다.
                </p>
            </div>
            <div className={theme.researchFlow} aria-label="연구 단계">
                {stageNames.map((name, index) => (
                    <div className={theme.researchFlowItem} key={name}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <strong>{name}</strong>
                        {index < stageNames.length - 1 && <ArrowRight size={20} aria-hidden="true" />}
                    </div>
                ))}
            </div>
            <div className={theme.stageCards}>
                {researchStages.map((stage, index) => (
                    <article key={stage.title} className={openStage === index ? theme.selected : undefined}>
                        <span className={theme.stepTag}>{String(index + 1).padStart(2, '0')}</span>
                        <h4>{stage.title}</h4>
                        <p>{stage.question}</p>
                        <button
                            type="button"
                            aria-expanded={openStage === index}
                            aria-controls={'formate-stage-' + index}
                            onClick={() => setOpenStage(openStage === index ? null : index)}
                        >
                            {openStage === index ? '상세 닫기' : '과정 상세보기'}
                            <ChevronDown
                                className={openStage === index ? layout.rotate : undefined}
                                size={18}
                                aria-hidden="true"
                            />
                        </button>
                    </article>
                ))}
            </div>
            {researchStages.map((stage, index) => (
                <article
                    key={stage.title}
                    id={'formate-stage-' + index}
                    className={theme.stageDetail}
                    hidden={openStage !== index}
                >
                    <div className={theme.stageDetailHeading}>
                        <span className={theme.stepTag}>STAGE {String(index + 1).padStart(2, '0')}</span>
                        <h3>{stage.title}</h3>
                        <p>{stage.question}</p>
                    </div>
                    <div className={theme.stageBody}>
                        <p>{stage.text}</p>
                        <section className={theme.innerBlock}>
                            <h4>실험 및 구현 방향</h4>
                            <ul className={theme.bulletList}>
                                {stage.methods.map((method) => (
                                    <li key={method}>{method}</li>
                                ))}
                            </ul>
                        </section>
                        {index === 1 && (
                            <section className={theme.innerBlock}>
                                <h4>모델 후보 비교</h4>
                                <DataTable headings={['모델', '특징', '검토 관점']} rows={modelComparisons} />
                            </section>
                        )}
                        {index === 2 && (
                            <section className={theme.innerBlock}>
                                <h4>최종 운영 구조</h4>
                                <DataTable headings={['구성', '역할']} rows={operatingStructure} />
                            </section>
                        )}
                        <div className={theme.insightBox}>
                            <h4>연구 인사이트</h4>
                            <p>{stage.finding}</p>
                        </div>
                        <small className={theme.scopeNote}>{stage.source}</small>
                        <External href={forMate.repository + '/blob/main/ML/README.md'}>
                            모델 연구·운영 문서
                        </External>
                    </div>
                </article>
            ))}
        </div>
    )
}

// 04. 시스템 설계: 역할, 데이터 경로, 검색 및 후처리
function Architecture() {
    const parts = [
        { title: 'Client', stack: 'React · Vite', text: '공고 등록·조회와 후보 사진 비교' },
        { title: 'Server', stack: 'Node.js · Express', text: '공고·매칭·알림 API 및 후보 집계' },
        { title: 'AI Server', stack: 'FastAPI · PyTorch', text: '동물 영역 추출 및 임베딩 생성' },
        {
            title: 'Database & Storage',
            stack: 'PostgreSQL · pgvector · R2',
            text: '공고·이미지·벡터와 매칭 이력 저장',
        },
    ]
    const phases = [
        {
            title: '사진 등록',
            steps: ['공고 입력', '이미지 저장', '임베딩 요청'],
            description: '실종·발견·구조동물 사진과 공고를 연결합니다.',
        },
        {
            title: '후보 검색',
            steps: ['종·공간 확인', 'pgvector 검색', '후보 집계'],
            description: '활성 모델 및 같은 종의 벡터 공간에서 검색합니다.',
        },
        {
            title: '결과 확인',
            steps: ['종별 후처리', '순위 표시', '후보 비교'],
            description: '표시 유사도와 정렬 점수를 구분해 제공합니다.',
        },
    ]
    const stores = [
        {
            icon: Database,
            name: 'PostgreSQL',
            title: '공고와 매칭 이력을 관리하는',
            text: '실종, 발견, 구조동물의 출처와 공고 데이터를 구분하고 매칭 결과 및 알림 관련 정보를 저장합니다.',
            logo: 'postgresql',
        },
        {
            icon: Search,
            name: 'pgvector',
            title: '동일 특징 공간의 후보를 검색하는',
            text: 'PostgreSQL 확장으로 모델 버전과 종별 벡터 공간을 구분하고 유사도 기반 후보를 조회합니다.',
        },
        {
            icon: Camera,
            name: 'Cloudflare R2',
            title: '공고의 이미지 파일을 저장하는',
            text: '공고 사진을 저장하고 서비스 화면 및 특징 추출 과정에서 참조합니다.',
        },
    ]
    return (
        <div className={theme.architectureContent}>
            <div className={layout.sectionLead}>
                <h3>
                    이미지 특징과 공고 정보를 연결하는
                    <br />
                    <em>개체 중심의 매칭 구조.</em>
                </h3>
                <p>
                    웹 화면과 서버, AI 서버를 분리했습니다. 이미지 임베딩은 모델 버전과 종별 공간을 구분해
                    저장하고, 매칭 서버에서 같은 공간의 후보를 조회합니다.
                </p>
            </div>
            <section className={theme.architectureBlock}>
                <h3>System Architecture · 시스템 구성</h3>
                <div className={theme.systemDiagram}>
                    <div className={theme.clientNode}>
                        <span>Client</span>
                        <strong>{parts[0].stack}</strong>
                        <p>{parts[0].text}</p>
                    </div>
                    <div className={theme.verticalLine}>
                        <ArrowDown size={20} aria-hidden="true" />
                    </div>
                    <div className={theme.serverNode}>
                        <span>Server</span>
                        <strong>{parts[1].stack}</strong>
                        <p>{parts[1].text}</p>
                    </div>
                    <div className={theme.branchLine} aria-hidden="true" />
                    <div className={theme.systemBranches}>
                        {parts.slice(2).map((part) => (
                            <div key={part.title} className={theme.systemNode}>
                                <span>{part.title}</span>
                                <strong>{part.stack}</strong>
                                <p>{part.text}</p>
                            </div>
                        ))}
                    </div>
                    <div className={theme.systemNote}>
                        AI Server가 특징 벡터를 생성하고, Server가 데이터 저장·후보 조회·결과 제공을 연결합니다.
                    </div>
                </div>
            </section>
            <section className={theme.architectureBlock}>
                <h3>Workflow · 매칭 흐름</h3>
                <p>
                    사진별 임베딩을 같은 종과 활성 모델 공간에서 검색한 뒤, 출처와 ID를 기준으로 후보를 합칩니다.
                </p>
                <div className={theme.workflowGrid}>
                    {phases.map((phase, index) => (
                        <article key={phase.title}>
                            <span className={theme.stepTag}>0{index + 1}</span>
                            <h4>{phase.title}</h4>
                            <p>{phase.description}</p>
                            <ol>
                                {phase.steps.map((step) => (
                                    <li key={step}>{step}</li>
                                ))}
                            </ol>
                        </article>
                    ))}
                </div>
            </section>
            <section className={theme.architectureBlock}>
                <h3>후보 집계와 후처리</h3>
                <div className={theme.rankGrid}>
                    <article>
                        <span className={theme.stepTag}>개체별 최고 유사도</span>
                        <h4>같은 출처·ID는 하나의 후보로</h4>
                        <p>
                            한 입력 사진에서 같은 출처·ID의 후보가 반복되면 가장 가까운 벡터를 남깁니다. 여러 입력
                            사진에서도 최고 유사도를 유지합니다.
                        </p>
                    </article>
                    <article>
                        <span className={theme.stepTag}>반복 등장 정보</span>
                        <h4>종별로 다른 가점 적용</h4>
                        <p>
                            사진별 상위 20개 후보의 등장 횟수를 집계합니다. 개는 추가 등장당 0.03을 정렬 점수에
                            반영하고 고양이는 0을 적용합니다.
                        </p>
                    </article>
                </div>
                <div className={theme.formula}>
                    <span>표시 유사도와 정렬 점수</span>
                    <strong>정렬 점수 = 최고 유사도 + max(등장 횟수 − 1, 0) × 종별 가점</strong>
                    <p>가점은 정렬에만 사용하고 화면과 DB에는 원래 유사도를 유지합니다.</p>
                </div>
            </section>
            <section className={theme.architectureBlock}>
                <h3>데이터와 조회 설계</h3>
                <div className={theme.dataLayout}>
                    <div className={theme.storeList}>
                        {stores.map(({ icon: Icon, name, title, text, logo }) => (
                            <article key={name}>
                                <div className={theme.storeLogo}>
                                    {logo ? (
                                        <img
                                            src={import.meta.env.BASE_URL + 'main/skills/' + logo + '.svg'}
                                            alt=""
                                        />
                                    ) : (
                                        <Icon size={30} aria-hidden="true" />
                                    )}
                                </div>
                                <div>
                                    <h4>
                                        {title}
                                        <br />
                                        <em>{name}</em>
                                    </h4>
                                    <p>{text}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className={theme.dataArrow}>
                        <ArrowRight aria-hidden="true" />
                    </div>
                    <div className={theme.dataOutcome}>
                        <h4>
                            공고와 사진, 특징 벡터를 연결해
                            <br />
                            <em>개체 단위로 후보를 검색합니다.</em>
                        </h4>
                        <p>Node.js · Express API에서 후보 결과와 사용자 알림을 연결합니다.</p>
                    </div>
                </div>
                <External href={forMate.repository + '/blob/main/Server/src/modules/matches/matches.service.js'}>
                    매칭 서비스 코드
                </External>
            </section>
        </div>
    )
}

// 05. 개인 기여: 직접 구현과 개선 사항
const contributionHeadlines: Record<string, string> = {
    '실종·발견 공고 화면': '공고 유형에 맞춘 등록·조회 흐름을 구현했습니다.',
    '매칭 요청과 후보 비교 UI': '검색 과정과 후보 비교를 화면으로 연결했습니다.',
    '발견 제보 매칭·알림': '발견 제보까지 매칭 대상에 포함했습니다.',
    '후보 집계와 순위 후처리': '사진별 후보를 개체 단위로 집계하고 순위를 개선했습니다.',
    '임베딩 공간별 조회': '모델 버전과 종별 검색 공간을 구분했습니다.',
}

function MyContribution() {
    const groups = [
        {
            title: '직접 구현 · 프론트엔드',
            items: contributionDetails.filter((item) => item.scope === '프론트엔드'),
        },
        {
            title: '직접 구현 및 개선 · 매칭 백엔드',
            items: contributionDetails.filter((item) => item.scope === '백엔드'),
        },
    ]
    return (
        <div className={theme.contributionContent}>
            <div className={layout.sectionLead}>
                <h3>
                    모델의 검색 결과를
                    <br />
                    <em>사용자가 확인할 수 있는 서비스로.</em>
                </h3>
                <p>
                    공고·매칭 프론트엔드를 구현하고, 발견 제보가 검색과 알림에 연결되도록 매칭 백엔드와 후보 순위
                    후처리를 개선했습니다. 모델 학습과 선정은 팀 연구 범위입니다.
                </p>
            </div>
            {groups.map((group) => (
                <section key={group.title} className={theme.contributionSet}>
                    <h3>
                        <span className={theme.personIcon}>
                            <UserRound size={20} aria-hidden="true" />
                        </span>
                        {group.title}
                    </h3>
                    <dl>
                        {group.items.map((item) => (
                            <div key={item.title}>
                                <dt>{item.title}</dt>
                                <dd>
                                    <strong>{contributionHeadlines[item.title]}</strong>
                                    <p>
                                        {item.problem} {item.action}
                                    </p>
                                    <div className={theme.linkGroup}>
                                        {item.links.map(([label, hash]) => (
                                            <External key={hash} href={forMate.repository + '/commit/' + hash}>
                                                {label}
                                            </External>
                                        ))}
                                    </div>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>
            ))}
        </div>
    )
}

// 06. 문제 해결: 기존 4개 사례의 원인, 해결 및 근거
function Troubleshooting() {
    return (
        <div className={layout.troubleshootCards}>
            <div className={layout.sectionLead}>
                <h3>
                    유사 후보를 정확한 기준으로
                    <br />
                    <em>정리하기 위해 해결한 문제.</em>
                </h3>
                <p>
                    사진별 중복 후보, 모델 변경에 따른 특징 공간 혼용, 반복 등장 순위 및 발견 제보 누락을 매칭
                    로직에서 해결했습니다.
                </p>
            </div>
            {troubleshootingCases.map((item) => (
                <article
                    className={layout.problemPair + ' ' + theme.problemPair}
                    id={'case-' + caseIds[item.title]}
                    key={item.title}
                >
                    <div className={layout.problemCard + ' ' + theme.problemCard}>
                        <span className={layout.problemLabel}>PROBLEM</span>
                        <h3>{item.title}</h3>
                        <p>{item.symptom}</p>
                        <p>
                            <strong>원인</strong>
                            {item.cause}
                        </p>
                    </div>
                    <div className={layout.problemArrow + ' ' + theme.problemArrow}>
                        <ArrowRight aria-hidden="true" />
                    </div>
                    <div className={layout.solutionCard + ' ' + theme.solutionCard}>
                        <span className={layout.solutionLabel}>SOLUTION</span>
                        <h3>
                            {
                                contributionHeadlines[
                                    caseIds[item.title] === 'embedding'
                                        ? '임베딩 공간별 조회'
                                        : caseIds[item.title] === 'found'
                                          ? '발견 제보 매칭·알림'
                                          : '후보 집계와 순위 후처리'
                                ]
                            }
                        </h3>
                        <p>{item.action}</p>
                        <p>
                            <strong>확인</strong>관련 변경 코드에서 조회 조건과 후보 집계 방식을 확인할 수
                            있습니다.
                        </p>
                        <External href={forMate.repository + '/commit/' + item.evidence}>관련 수정 커밋</External>
                    </div>
                </article>
            ))}
        </div>
    )
}

// 07. 팀 평가 결과와 상세 근거
function Evaluation() {
    const limits = [
        ['데이터 범위', '원거리와 작은 크기, 시간에 따른 외형 변화 사례를 추가로 확인해야 합니다.'],
        [
            '고양이 검색',
            '발표 평가에서 고양이 Recall@1은 개보다 낮았습니다. 자세와 외형 차이에 따른 추가 검증이 필요합니다.',
        ],
        ['사용자 확인', '유사도는 후보 검색 신호이며 동일 개체 여부는 사진과 공고 정보를 대조해 확인해야 합니다.'],
    ]
    return (
        <div className={layout.evaluationContent}>
            <div className={layout.sectionLead}>
                <h3>
                    보호소 검색 조건에서
                    <br />
                    <em>후보 순위를 평가했습니다.</em>
                </h3>
                <p>
                    Recall@K는 정답 개체가 상위 K개 후보에 포함된 비율입니다. 실제 매칭 결과와 원시 검색 비교는
                    평가 단계를 구분해 읽어야 합니다.
                </p>
            </div>
            <div className={theme.metricGrid}>
                {matchMetrics.map((metric) => (
                    <article key={metric.label}>
                        <span>{metric.label}</span>
                        <h4>{metric.description}</h4>
                        {[
                            { name: '개', value: metric.dog },
                            { name: '고양이', value: metric.cat },
                        ].map(({ name, value }, index) => (
                            <div className={theme.metricBarBlock} key={name}>
                                <div>
                                    <b>{name}</b>
                                    <strong>{value.toFixed(1)}%</strong>
                                </div>
                                <div className={theme.metricTrack} aria-hidden="true">
                                    <span
                                        className={index ? theme.catBar : undefined}
                                        style={{ width: value + '%' }}
                                    />
                                </div>
                            </div>
                        ))}
                    </article>
                ))}
            </div>
            <p className={theme.scopeNote}>
                발표자료 25쪽의 실제 매칭 평가 · 정답 383개체와 방해 이미지 3,000장 · 팀 평가 결과입니다.
            </p>
            <section className={theme.galleryCard}>
                <div>
                    <span>Gallery Size · 원시 검색 비교</span>
                    <h4>후보 규모가 커질수록 검색 조건이 달라집니다.</h4>
                    <p>발표자료 19쪽의 원시 검색 비교입니다. 위 실제 매칭 결과와 평가 단계가 다릅니다.</p>
                </div>
                <div className={theme.galleryStats}>
                    <div>
                        <b>Recall@1</b>
                        <strong>
                            94.0% <ArrowRight size={18} aria-hidden="true" /> 83.5%
                        </strong>
                        <small>방해 이미지 0장 → 3,000장</small>
                    </div>
                    <div>
                        <b>Recall@10</b>
                        <strong>
                            99.5% <ArrowRight size={18} aria-hidden="true" /> 94.8%
                        </strong>
                        <small>방해 이미지 0장 → 3,000장</small>
                    </div>
                </div>
            </section>
            <details className={theme.evidenceDetails}>
                <summary>
                    상세 평가 결과 및 연구 한계 보기 <ChevronDown size={19} aria-hidden="true" />
                </summary>
                <div className={theme.evidenceBody}>
                    <section className={theme.innerBlock}>
                        <h4>Matching Results · 실제 매칭 결과</h4>
                        <DataTable
                            headings={['지표', '개', '고양이']}
                            rows={matchMetrics.map((metric) => [
                                metric.label,
                                metric.dog.toFixed(1) + '%',
                                metric.cat.toFixed(1) + '%',
                            ])}
                        />
                    </section>
                    <section className={theme.innerBlock}>
                        <h4>Gallery Size · 후보 규모 비교</h4>
                        <DataTable
                            headings={['원시 검색', '방해 이미지 0장', '3,000장']}
                            rows={[
                                ['Recall@1', '94.0%', '83.5%'],
                                ['Recall@10', '99.5%', '94.8%'],
                            ]}
                        />
                    </section>
                    <section className={theme.innerBlock}>
                        <h4>Limitations · 연구의 한계</h4>
                        <div className={theme.limitGrid}>
                            {limits.map(([title, description]) => (
                                <article key={title}>
                                    <h5>{title}</h5>
                                    <p>{description}</p>
                                </article>
                            ))}
                        </div>
                    </section>
                    <section className={theme.innerBlock}>
                        <h4>Future Work · 향후 발전 과제</h4>
                        <ul className={theme.bulletList}>
                            <li>원거리·소형·시간 경과에 따른 외형 변화 데이터를 추가 확보</li>
                            <li>고양이 자세 다양성과 실제 신고 사진에서 종별 검색 성능 재검증</li>
                            <li>후처리 적용 전후를 같은 후보 집합에서 비교하고 반복 평가</li>
                        </ul>
                    </section>
                    <section className={theme.innerBlock}>
                        <h4>연구 결론</h4>
                        <p>
                            개체 재식별 모델의 특징을 활용해 유사 후보를 검색하고, 여러 사진과 출처의 결과를 서비스
                            순위로 연결했습니다. 평가 조건과 종에 따라 결과가 달라져 실제 신고 환경의 추가 검증이
                            필요합니다.
                        </p>
                    </section>
                </div>
            </details>
        </div>
    )
}

const finalFeatures = [
    {
        tag: 'Lost & Found',
        screen: { src: forMate.screens[1].path, crop: 'registration' as const, alt: '여러 반려동물 사진을 첨부하는 실종 공고 등록 화면' },
        title: '실종·발견 공고를 한 흐름으로',
        text: '공고 등록과 목록·상세·필터를 연결해 사용자가 사진과 공고 정보를 입력하고 조회할 수 있도록 구현했습니다.',
    },
    {
        tag: 'Embedding Spaces',
        title: '모델과 종에 맞는 특징 공간',
        text: '모델 버전과 종별 벡터를 구분하고 활성 공간에서 후보를 조회하도록 연결했습니다.',
    },
    {
        tag: 'Candidate Ranking',
        screen: { src: forMate.screens[5].path, crop: 'ranking' as const, alt: '사진과 이미지 유사도로 표시되는 AI 매칭 후보 순위' },
        title: '개체 단위로 후보 순위를 구성',
        text: '사진별 결과를 출처와 ID로 집계하고 최고 유사도와 종별 가점을 구분해 후보 순위를 정리했습니다.',
    },
    {
        tag: 'Matching Notification',
        screen: { src: forMate.screens[6].path, crop: 'history' as const, alt: '마이페이지에서 다시 조회할 수 있는 AI 매칭 결과' },
        title: '발견 제보를 매칭·알림에 연결',
        text: '발견 제보의 임베딩, 후보 조회 및 알림에 출처를 반영해 결과 화면과 마이페이지에서 확인할 수 있도록 했습니다.',
    },
]

// 연구 결론과 최종 기능을 하나의 다크톤 영역에 연결
function ResearchFindings() {
    return (
        <section className={theme.researchFindings} aria-label="연구 결론">
            <div className={layout.sectionInner}>
                <div className={theme.findingsHeader}>
                    <span>RESEARCH FINDINGS</span>
                    <p>개체 재식별 모델 연구와 매칭 서비스 구현에서 확인한 결과입니다.</p>
                </div>
                <div className={theme.findingsGrid}>
                    <article>
                        <span>검색 성능</span>
                        <h4>후보 수와 평가 조건이 중요합니다.</h4>
                        <p>
                            원시 검색에서 방해 이미지 0장과 3,000장 조건의 Recall@1은 각각 94.0%, 83.5%로
                            나타났습니다. 실제 매칭 평가와는 평가 단계가 다릅니다.
                        </p>
                    </article>
                    <article>
                        <span>종별 차이</span>
                        <h4>개와 고양이의 검색 결과는 다릅니다.</h4>
                        <p>
                            실제 매칭 Recall@1은 개 84.1%, 고양이 76.8%였습니다. 자세와 외형 변화 등 실제 신고
                            조건의 추가 검증이 필요합니다.
                        </p>
                    </article>
                    <article>
                        <span>서비스 적용</span>
                        <h4>검색 점수만으로 동일 개체를 확정할 수 없습니다.</h4>
                        <p>
                            사진별 유사 후보를 개체 단위로 구성하고 사용자가 공고와 후보 사진을 대조해 확인하는
                            흐름을 구현했습니다.
                        </p>
                    </article>
                </div>
                <p className={theme.findingsCaveat}>
                    ※ 팀 모델 연구 및 평가 결과입니다. 실제 신고 환경에서의 식별 정확도나 동일 개체 여부를 보장하지
                    않습니다.
                </p>
                <div className={layout.conclusionBridge + ' ' + theme.conclusionBridge} aria-hidden="true">
                    <ChevronDown />
                    <ChevronDown />
                    <ChevronDown />
                </div>
                <div className={theme.findingsConclusion}>
                    <h3>
                        개체 재식별 연구를 넘어,
                        <br />
                        <em>실종동물의 유사 후보를 확인할 수 있는 서비스를 구현했습니다.</em>
                    </h3>
                </div>
                <div className={theme.finalGrid}>
                    <article className={theme.finalCard + ' ' + theme.finalMain}>
                        <figure className={theme.mainPreview}>
                            <ForMateScreenshot src={forMate.screens[0].path} crop="main" alt="For Mate 실제 서비스 메인 화면" />
                        </figure>
                        <div>
                            <span>Animal Re-ID · Matching</span>
                            <h4>동물의 시각적 특징을 이용한 후보 검색</h4>
                            <p>
                                동물 영역 추출과 특징 벡터 검색을 연결하고, 공고 사진과 후보 사진을 비교할 수
                                있도록 서비스 흐름을 구성했습니다.
                            </p>
                        </div>
                    </article>
                    {finalFeatures.map((feature) => (
                        <article key={feature.tag} className={theme.finalCard}>
                            {feature.screen ? (
                                <figure className={theme.featurePreview}>
                                    <ForMateScreenshot {...feature.screen} />
                                </figure>
                            ) : (
                                <figure className={theme.embeddingPreview} aria-label="특징 추출 및 벡터 저장 개념도">
                                    <div>
                                        <ScanLine aria-hidden="true" />
                                        <b>RT-DETR</b>
                                        <small>동물 영역</small>
                                    </div>
                                    <ArrowRight aria-hidden="true" />
                                    <div>
                                        <Camera aria-hidden="true" />
                                        <b>DINOv2</b>
                                        <small>특징 추출</small>
                                    </div>
                                    <ArrowRight aria-hidden="true" />
                                    <div>
                                        <Database aria-hidden="true" />
                                        <b>pgvector</b>
                                        <small>벡터 저장</small>
                                    </div>
                                    <figcaption>특징 추출·저장 구조 개념도</figcaption>
                                </figure>
                            )}
                            <div>
                                <span>{feature.tag}</span>
                                <h4>{feature.title}</h4>
                                <p>{feature.text}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

// 관련 자료
function Resources() {
    const items = [
        {
            title: 'GitHub Repository',
            description: '서비스 전체 소스코드와 개발 문서',
            icon: CodeXml,
            href: forMate.repository,
        },
        {
            title: '최종 발표자료',
            description: '모델 비교, 매칭 결과와 한계를 정리한 발표 PDF',
            icon: FileText,
            href: forMate.presentation,
        },
        {
            title: '모델 연구 문서',
            description: '팀 모델 실험과 최종 운영 파이프라인',
            icon: FileText,
            href: forMate.repository + '/blob/main/ML/README.md',
        },
        {
            title: '매칭 서버 코드',
            description: '후보 조회, 개체 집계 및 종별 후처리',
            icon: CodeXml,
            href: forMate.repository + '/tree/main/Server/src/modules/matches',
        },
    ]
    return (
        <div className={styles.resources}>
            {items.map(({ title, description, icon: Icon, href }) => (
                <article key={title}>
                    <Icon aria-hidden="true" />
                    <div>
                        <h4>{title}</h4>
                        <p>{description}</p>
                    </div>
                    {href ? (
                        <External href={href}>자료 보기</External>
                    ) : (
                        <span className={styles.resourcePending}>PDF 추가 예정</span>
                    )}
                </article>
            ))}
        </div>
    )
}

export default function ForMateMatchedDetail() {
    const [params] = useSearchParams()
    const requested = params.get('tab')
    const requestedCase = params.get('case')
    const panels = {
        intro: Introduction,
        overview: Overview,
        research: Research,
        architecture: Architecture,
        'my-contribution': MyContribution,
        troubleshooting: Troubleshooting,
        evaluation: Evaluation,
        resources: Resources,
    }
    useEffect(() => {
        if (requestedCase && Object.values(caseIds).includes(requestedCase)) {
            const frame = window.requestAnimationFrame(() => scrollToId('case-' + requestedCase))
            return () => window.cancelAnimationFrame(frame)
        }
        const section = sections.find((item) => item.id === requested)
        if (!section) return
        const frame = window.requestAnimationFrame(() => scrollToSection(section.id))
        return () => window.cancelAnimationFrame(frame)
    }, [requested, requestedCase])

    return (
        <article className={styles.page + ' ' + layout.detailPage + ' ' + theme.theme}>
            {/* 대표 프로젝트 헤더 */}
            <div className={styles.hero}>
                <div className={styles.heroInner + ' w1600'}>
                    <Link to="/" state={{ scrollTo: 'for-mate' }} className={styles.back}>
                        ← Projects
                    </Link>
                    <div className={styles.heroContent}>
                        <div>
                            <p className={styles.category}>COMPUTER VISION / ANIMAL RE-ID</p>
                            <h1>
                                For Mate<small>실종동물 매칭 플랫폼</small>
                            </h1>
                            <p>
                                실종 공고와 발견·구조동물 사진의 개체별 특징을 비교해 유사 후보를 제시하고, 공고와
                                매칭 결과를 연결한 컴퓨터 비전 프로젝트
                            </p>
                            <div className={styles.actions}>
                                <External href={forMate.repository}>GitHub</External>
                                <button type="button" onClick={() => scrollToSection('resources')}>
                                    발표자료 · 관련 문서 <ArrowUpRight aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                        {forMate.cover ? (
                            <ForMateScreenshot src={forMate.cover} crop="cover" className={theme.heroScreenshot} alt="For Mate AI 매칭 결과 화면" eager />
                        ) : (
                            <ServiceFlow compact />
                        )}
                    </div>
                    <div className={styles.meta}>
                        <div>
                            <small>Period</small>
                            <strong>2026.08 – 2026.09</strong>
                        </div>
                        <div>
                            <small>Team</small>
                            <strong>5인 팀 프로젝트</strong>
                        </div>
                        <div>
                            <small>Role</small>
                            <strong>프론트엔드 · 매칭 백엔드</strong>
                            <ul className={styles.heroContributions}>
                                <li>실종·발견 공고 및 매칭 화면 구현</li>
                                <li>발견 제보 매칭·알림 연동</li>
                                <li>후보 집계, 임베딩 공간별 조회 및 종별 후처리 개선</li>
                            </ul>
                        </div>
                    </div>
                    <div className={styles.heroResults}>
                        {[
                            ['개 Recall@1', '84.1%', '발표 매칭 평가'],
                            ['고양이 Recall@1', '76.8%', '발표 매칭 평가'],
                            ['후보 규모', '3,000장', '평가에 포함된 방해 이미지'],
                        ].map(([title, value, note]) => (
                            <article key={title}>
                                <h3>{title}</h3>
                                <strong>{value}</strong>
                                <p>{note}</p>
                            </article>
                        ))}
                    </div>
                    <p className={styles.heroResultNote}>※ 팀 발표자료의 평가 조건 기준입니다.</p>
                </div>
            </div>
            <nav className={theme.sectionNav + ' ' + layout.sectionNav} aria-label="상세 페이지 목차">
                {sections.map((section) => (
                    <button key={section.id} type="button" onClick={() => scrollToSection(section.id)}>
                        {section.label.split(' · ')[1]}
                    </button>
                ))}
            </nav>
            <div className={styles.document}>
                {sections.map((section, index) => {
                    const Content = panels[section.id]
                    return (
                        <section
                            key={section.id}
                            id={'detail-' + section.id}
                            className={
                                styles.documentSection +
                                ' ' +
                                layout.contentSection +
                                ' ' +
                                (sectionLayout[section.id] ?? '')
                            }
                            aria-labelledby={'heading-' + section.id}
                        >
                            <div className={'w1600 ' + layout.sectionInner} data-section={section.id}>
                                <h2 id={'heading-' + section.id} className={layout.sectionHeading}>
                                    {section.id !== 'resources' && (
                                        <span className={layout.sectionNumber + ' ' + theme.sectionNumber}>
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                    )}
                                    <span className={layout.sectionEnglish}>{section.label.split(' · ')[0]}</span>
                                    <span>{section.label.split(' · ')[1]}</span>
                                </h2>
                                <div className={theme.sectionContent}>
                                    <Content />
                                </div>
                            </div>
                            {section.id === 'evaluation' && <ResearchFindings />}
                        </section>
                    )
                })}
            </div>
        </article>
    )
}
