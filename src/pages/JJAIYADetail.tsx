import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import GitHubIcon from '../components/common/GitHubIcon'
import {
    ArrowUpRight,
    FileText,
    CodeXml,
    UserRound,
    UsersRound,
    ShieldCheck,
    AlertTriangle,
    ArrowDown,
    ArrowRight,
    ChevronDown,
    Database,
    CheckCircle2,
} from 'lucide-react'
import { jjaiya } from '../data/jjaiya'
import { projects } from '../data/projects'
import JJAIYADemoSlider from './JJAIYADemoSlider'
import styles from '../styles/ProjectDetailShared.module.css'
import theme from './JJAIYATheme.module.css'
import layout from '../styles/ProjectDetailLayout.module.css'
import islandOverview from '../assets/jjaiya-island.png'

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
const reportPdf = (name: string) => `${import.meta.env.BASE_URL}pdf/${encodeURIComponent(name)}`
const techLogo = (name: string) => `${import.meta.env.BASE_URL}main/skills/${name}.svg`
const researchStageIds = [
    'research-autonomous',
    'research-hierarchical',
    'research-errors',
    'research-application',
] as const
const sectionLayout: Partial<Record<SectionId, string>> = {
    overview: layout.overviewSection,
    architecture: layout.architectureSection,
    'my-contribution': layout.contributionSection,
    evaluation: layout.evaluationSection,
    resources: layout.resourcesSection,
}

// 스크롤 이동 시 모션 감소 설정을 존중합니다.
function scrollToId(id: string) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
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

// 01. 프로젝트 소개 및 대표 기술 스택
function Introduction() {
    const stacks = [
        { name: 'Python', primary: true },
        { name: 'LangChain', primary: true },
        { name: 'LangGraph', primary: true },
        { name: 'FastAPI' },
        { name: 'PostgreSQL' },
        { name: 'SQLite' },
        { name: 'ChromaDB' },
        { name: 'HTML' },
        { name: 'CSS' },
        { name: 'JavaScript' },
    ]
    return (
        <div className={layout.introContent}>
            <div className={layout.introCopy}>
                <h3 className={layout.introSlogan}>
                    AI 에이전트의 협업을
                    <br />
                    <em>신뢰할 수 있는 시스템</em>으로
                </h3>
                <div className={layout.introRule} />
                <p className={layout.introLead}>
                    여러 AI 에이전트의 모델 조합과 조직 구조에 따라 발생하는 협력 행동, 정보 전달 및 판단 오류를
                    연구했습니다. 가상사회에서 발견한 문제를 독립 검증과 사람의 승인 체계로 보완하고, 실제 기업
                    재무 분석 업무를 수행하는 연구 시스템으로 구현했습니다.
                </p>
            </div>
            <div className={layout.stackBlock}>
                <div className={layout.stackHeading}>Development Stack</div>
                <div className={layout.techTags}>
                    {stacks.map((item) => (
                        <span key={item.name} className={item.primary ? layout.primary : undefined}>
                            {item.name}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    )
}

// 02. 연구 배경 및 구현 화면
function Overview() {
    const questionRows = [
        [
            { title: '자율적 협력', question: '자발적인 협력 의사는 실제 공동 행동으로 이어지는가?' },
            { title: '모델 조합', question: '모델 조합에 따라 협력 행동은 어떻게 달라지는가?' },
            { title: '조직의 신뢰성', question: '역할과 권한을 나누면 협업의 신뢰성이 높아지는가?' },
            { title: '정보 전달', question: '계층적 조직에서 정보 전달 오류는 어떻게 발생하는가?' },
        ],
        [
            { title: '오류 전파', question: '잘못된 정보와 판단은 후속 업무에 어떤 영향을 미치는가?' },
            { title: '독립 검증', question: '업무를 수행한 에이전트와 별도로 오류를 검증할 수 있는가?' },
            { title: '재검증', question: '수정 결과를 다시 검증하면 반복 오류에 대응할 수 있는가?' },
            { title: '실제 업무 적용', question: '가상사회에서 발견한 문제를 실제 업무에서도 개선할 수 있는가?' },
        ],
    ]
    return (
        <div className={layout.overviewContent}>
            <div className={layout.questionPanel}>
                <div className={layout.questionHeadline}>
                    <h3>
                        모델의 성능만 좋으면
                        <br />
                        AI 에이전트의 협업도 신뢰할 수 있을까?
                    </h3>
                    <p>
                        하나의 모델이 아닌 여러 에이전트가 함께 업무를 수행할 때, 부정확한 정보와 근거 없는 판단은
                        후속 업무로 전파됩니다.
                        <br />그 오류는 어떻게 발생하고 어떤 구조에서 발견하거나 보완할 수 있는지 연구했습니다.
                    </p>
                </div>
                <div className={layout.questionMarquee} aria-label="연구 질문 목록">
                    {questionRows.map((questions, index) => (
                        <div
                            className={`${layout.questionLane} ${index === 1 ? layout.reverseLane : ''}`}
                            key={index}
                        >
                            <div className={layout.questionTrack}>
                                {[0, 1].map((copy) => (
                                    <div
                                        className={layout.questionGroup}
                                        key={copy}
                                        aria-hidden={copy === 1 ? true : undefined}
                                    >
                                        {questions.map((item) => (
                                            <article key={item.title} className={layout.floatingQuestion}>
                                                <span>{item.title}</span>
                                                <strong>{item.question}</strong>
                                            </article>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                <div className={layout.questionConnector}>
                    <span />
                    <ArrowDown size={19} />
                </div>
                <div className={layout.researchAnswer}>
                    <div className={layout.answerGlow} aria-hidden="true" />
                    <div className={layout.answerCopy}>
                        <p>그래서,</p>
                        <h4>
                            모델과 조직의 협업 행동을 실험하고
                            <br />
                            독립 검증 체계를 실제 업무에 적용했습니다.
                        </h4>
                    </div>
                </div>
            </div>
            <section className={layout.demoShowcase}>
                <div className={layout.demoCopy}>
                    <h3>구현 화면</h3>
                    <p>
                        조사 계획 승인부터 에이전트 실행, 독립 검증, 최종 보고서 확인까지 하나의 인터페이스에서
                        확인할 수 있습니다.
                    </p>
                </div>
                <JJAIYADemoSlider
                    slides={[
                        {
                            src: `${import.meta.env.BASE_URL}images/JJAIYA/slide01.png`,
                            caption: '01. 연구 요청 · 분석 요청 및 작업 흐름 안내',
                        },
                        {
                            src: `${import.meta.env.BASE_URL}images/JJAIYA/slide02.png`,
                            caption: '02. 분석 조건 · 기업 및 공시 정보 설정',
                        },
                        {
                            src: `${import.meta.env.BASE_URL}images/JJAIYA/slide03.png`,
                            caption: '03. 에이전트 실행 · 역할별 상태 및 이벤트 추적',
                        },
                        {
                            src: `${import.meta.env.BASE_URL}images/JJAIYA/slide04.png`,
                            caption: '04. Hybrid Agent Guard · Python 검증 및 독립 LLM 검토',
                        },
                    ]}
                />
            </section>
        </div>
    )
}

// Research: 가상사회 실험부터 실제 업무 적용까지의 연구 과정
function Research() {
    const [openStage, setOpenStage] = useState<number | null>(null)

    useEffect(() => {
        if (openStage !== null) scrollToId(researchStageIds[openStage])
    }, [openStage])

    const stages = [
        {
            title: 'Autonomous Society · 자율사회 실험',
            question: '자율적 협력은 실제 행동으로 이어지는가?',
            description:
                '제한된 자원과 생존 목표를 가진 가상의 무인도 환경 SAI World를 구성했습니다. 에이전트가 주어진 환경 규칙 안에서 행동을 결정하고, 다른 에이전트와 협력하거나 경쟁하도록 설계했습니다.',
            methods: [
                '단일 LLM 및 이기종 LLM 조합 구성',
                '자원과 시설 이용 제한 조건 설정',
                '동행, 거래, 협상 및 자원 분배 행동 관찰',
                '이전 실행의 기억을 활용한 회귀 실험',
            ],
            finding:
                '특정 혼합 실행 사례에서 협력 의사가 실제 공동 행동으로 이어지지 않는 경우를 관찰했습니다. 협력의 성립 여부뿐 아니라 실제 업무 수행 결과를 확인할 필요가 있었으며, 다음 단계에서는 역할과 위계를 부여한 조직의 운영 과정을 관찰했습니다.',
            link: jjaiya.repository + '/tree/main/ai_world',
            linkLabel: 'SAI World 연구 코드',
        },
        {
            title: 'Hierarchical Society · 수직사회 실험',
            question: '역할을 나누면 협업의 신뢰성이 높아지는가?',
            description:
                '리더 1명, 반장 4명, 일꾼 8명으로 구성된 계층적 조직을 구축하고, 최대 60턴 동안 계획 수립, 업무 지시, 수행 결과 보고 및 취합 과정을 관찰했습니다.',
            methods: [
                '리더·반장·일꾼의 역할 및 권한 분리',
                '리더 모델 교차 비교 36회(4종 × 9회)',
                '리더를 고정한 반장 모델 교차 비교 9회(3종 × 3회)',
                '조직 운영 기간, 생존율, 목표 달성 여부 및 오류 분석',
            ],
            finding:
                '역할과 권한을 분리해도 보고·취합 과정에서 정보 누락과 오류 전파가 관찰됐습니다. 따라서 조직의 구조뿐 아니라 업무 수행 결과와 전달된 정보의 타당성을 확인하는 검증 체계가 필요하다고 판단했습니다.',
        },
        {
            title: 'Error Analysis · 오류 분석',
            question: '협업 오류를 어떻게 발견하고 대응할 것인가?',
            description:
                '수직사회에서 기록된 117건의 상세 오류 사례를 16개 유형으로 분류하고, 오류의 발생 원인과 전파 과정, 수정 과정에서 발생하는 문제를 분석했습니다.',
            finding:
                '오류 사례를 분류하면서 정보 무결성, 판단의 타당성, 오류 전파와 수정 과정의 반복 오류를 주요 설계 문제로 정리했습니다. 이에 대응하여 공통 근거 활용, 독립 검증, 단계별 확인 지점 및 수정 후 재검증을 업무 수행 구조에 연결했습니다.',
        },
        {
            title: 'Research Application · 연구 결과 적용',
            question: '가상사회에서 발견한 문제에 실제 업무 환경에서도 대응할 수 있는가?',
            description:
                '실험에서 도출한 설계 방향을 바탕으로 SAI Research Office를 구현했습니다. 수치와 원문 근거를 비교할 수 있는 기업 재무 분석을 실제 업무 검증 시나리오로 선정했습니다.',
            finding:
                '기업 재무 분석은 원문과 정형 수치, 계산 결과를 대조할 수 있는 검증 시나리오입니다. 이를 통해 가상사회에서 도출한 설계를 실제 업무에 적용하고 결과의 정확성뿐 아니라 실행 비용, 정성적 품질 및 잔여 오류를 평가했습니다.',
            link: jjaiya.repository,
            linkLabel: 'SAI Research Office 구현 코드',
        },
    ]

    const cooperation = [
        { label: '동행 제안', count: 12 },
        { label: '동행 성립', count: 10 },
        { label: '실제 공동 채집', count: 1 },
    ]
    const leaderResults = [
        { model: 'DeepSeek', reached: 9, average: '60.00', survival: '79.49%' },
        { model: 'GPT', reached: 6, average: '57.11', survival: '26.50%' },
        { model: 'Claude', reached: 0, average: '30.44', survival: '26.50%' },
        { model: 'Gemini', reached: 0, average: '4.22', survival: '92.31%' },
    ]
    const foremanResults = [
        { model: 'GPT', reached: '3/3', allAlive: '2/3' },
        { model: 'Claude', reached: '3/3', allAlive: '3/3' },
        { model: 'DeepSeek', reached: '3/3', allAlive: '3/3' },
    ]
    const errorCounts = [
        ['수치 정합성 오류', 14],
        ['역할 및 권한 위반', 13],
        ['수정 중 신규 오류 발생', 11],
        ['동일 오류 반복', 11],
        ['요구사항 충족 실패', 10],
        ['구조화 출력 오류', 10],
    ] as const

    const errorRows = [
        ['정보 무결성', '보고·취합 과정의 정보 누락 및 왜곡', '공통 근거 활용'],
        ['판단의 타당성', '규칙 검증 통과 이후에도 발생하는 자원 부족', '규칙 검증과 의미 검토 분리'],
        ['오류 전파', '이전 단계의 오류가 후속 업무에 영향', '단계별 검증 지점 배치'],
        ['오류 복구', '수정 과정에서 오류가 반복되거나 신규 오류 발생', '수정 결과의 재검증'],
    ]

    const applicationRows = [
        ['자원 배분 및 의사결정', '조사 계획 수립과 업무 분담'],
        ['정보 누락 및 왜곡', '공통 근거 기반 데이터 공유'],
        ['규칙 위반 및 판단 오류', 'Hybrid Agent Guard'],
        ['오류 전파 및 복구', '오류 대응 및 수정 결과 재검증'],
        ['목표 달성 확인', 'Human-in-the-Loop 승인'],
    ]

    return (
        <>
            <div className={layout.researchSummary}>
                <div className={layout.sectionLead}>
                    <h3>
                        가상사회에서 발견한 문제를
                        <br />
                        <em>실제 업무 환경으로</em>
                    </h3>
                    <p>
                        자율 협력 실험에서 조직 기반 실험으로 확장하며 정보 전달과 판단 오류를 분석했습니다.
                        <br />
                        그리고 발견한 문제를 실제 업무 환경의 검증 구조로 연결했습니다.
                    </p>
                </div>
                <div className={layout.researchFlow}>
                    {['자율사회 실험', '수직사회 실험', '오류 분석', '연구 결과 적용'].map((title, index) => (
                        <div className={layout.researchFlowItem} key={title}>
                            <span>{String(index + 1).padStart(2, '0')}</span>
                            <strong>{title}</strong>
                            {index < 3 && <ArrowRight className={layout.flowNext} />}
                        </div>
                    ))}
                </div>
                <div className={layout.stageCards}>
                    {stages.map((stage, index) => (
                        <article key={stage.title} className={openStage === index ? layout.selected : undefined}>
                            <span className={layout.stepTag}>{String(index + 1).padStart(2, '0')}</span>
                            <h4>{stage.title.split(' · ')[1]}</h4>
                            <p>{stage.description}</p>
                            <button
                                type="button"
                                onClick={() => setOpenStage(openStage === index ? null : index)}
                                aria-expanded={openStage === index}
                                aria-controls={researchStageIds[index]}
                            >
                                {openStage === index ? '상세 접기' : '과정 상세보기'}
                                <ChevronDown
                                    size={17}
                                    className={openStage === index ? layout.rotate : undefined}
                                />
                            </button>
                        </article>
                    ))}
                </div>
            </div>
            {/* 연구 단계별 실험 설계와 주요 발견 */}
            <div
                className={`${styles.timeline} ${styles.researchTimeline} ${theme.researchTimeline} ${layout.researchTimeline}`}
            >
                {stages.map((stage, index) => (
                    <article
                        key={stage.title}
                        id={researchStageIds[index]}
                        className={`${theme.researchStageRow} ${layout.stageDetailRow}`}
                        hidden={openStage !== index}
                    >
                        <div className={theme.stageHeading}>
                            <span className={styles.stageNumber}>{String(index + 1).padStart(2, '0')}</span>
                            <h3>{stage.title}</h3>
                        </div>
                        <div className={styles.researchStage}>
                            <div className={theme.researchIntro}>
                                <div>
                                    <p className={styles.researchQuestion}>{stage.question}</p>
                                    <p>{stage.description}</p>
                                </div>
                                {stage.methods && (
                                    <div className={theme.researchMethodsPanel}>
                                        <h4>실험 설계</h4>
                                        <ul className={styles.researchMethods}>
                                            {stage.methods.map((method) => (
                                                <li key={method}>{method}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>

                            {/* 자율사회 실험 환경과 대표 실행 결과 */}
                            {index === 0 && (
                                <>
                                    <figure className={styles.researchIsland}>
                                        <img
                                            src={islandOverview}
                                            alt="식량, 식수, 자재가 제한된 무인도 환경 개념도"
                                            loading="lazy"
                                        />
                                        <figcaption>SAI World 실험 환경 개념도 · 최종 발표 자료 9p</figcaption>
                                    </figure>
                                    <section className={styles.detailBlock}>
                                        <h4>실험 환경 및 관찰 기준</h4>
                                        <div className={styles.researchTableWrap}>
                                            <table className={styles.researchTable}>
                                                <thead>
                                                    <tr>
                                                        <th scope="col">항목</th>
                                                        <th scope="col">설정 및 관찰 대상</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <th scope="row">환경</th>
                                                        <td>
                                                            제한된 식량·식수·자재와 시설이 있는 무인도 가상 환경
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">행동</th>
                                                        <td>
                                                            정해진 상하 관계 없이 에이전트가 생존과 협력·경쟁
                                                            행동을 선택
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">관찰 항목</th>
                                                        <td>동행 제안·성립·공동 행동, 거래, 대화 및 자원 배분</td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">집계 범위</th>
                                                        <td>자율사회 기록 110회 · 임의 중단과 조기 종료 포함</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <p className={styles.researchCaption}>
                                            출처: 자율사회 실험 분석 보고서. 실행별 모델 조합과 조건은 기록을 따로
                                            확인해야 합니다.
                                        </p>
                                    </section>
                                    <section className={styles.detailBlock}>
                                        <h4>실험 규모</h4>
                                        <div className={styles.researchTableWrap}>
                                            <table className={styles.researchTable}>
                                                <thead>
                                                    <tr>
                                                        <th scope="col">지표</th>
                                                        <th scope="col">수치</th>
                                                        <th scope="col">기준</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <th scope="row">자율사회 실행 기록</th>
                                                        <td>110회</td>
                                                        <td>실행 ID 163개 중 수직사회 53개 제외</td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">60턴 도달</th>
                                                        <td>80회 (72.7%)</td>
                                                        <td>80 ÷ 110</td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">60턴 도달 및 전원 생존</th>
                                                        <td>8회 (10.0%)</td>
                                                        <td>8 ÷ 80</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <p className={styles.researchCaption}>
                                            임의 중단 및 조기 종료 기록을 포함한 결과요약 집계입니다. 정상 완료율을
                                            뜻하지 않습니다.
                                        </p>
                                    </section>
                                    <section className={styles.detailBlock}>
                                        <h4>대표 관찰 결과</h4>
                                        <p className={styles.researchCaption}>
                                            특정 혼합 모델 실행의 관찰 사례입니다.
                                        </p>
                                        <ol className={styles.researchSequence}>
                                            {cooperation.map((item) => (
                                                <li key={item.label}>
                                                    <span>{item.label}</span>
                                                    <strong>
                                                        {item.count}
                                                        <small>건</small>
                                                    </strong>
                                                    <div className={styles.researchBar} aria-hidden="true">
                                                        <span style={{ width: `${(item.count / 12) * 100}%` }} />
                                                    </div>
                                                </li>
                                            ))}
                                        </ol>
                                        <ul className={styles.researchMethods}>
                                            <li>동행 성립률: 10 ÷ 12 × 100 = 83.3%</li>
                                            <li>성립 이후 공동 채집 건수 비율: 1 ÷ 10 × 100 = 10.0%</li>
                                        </ul>
                                        <p className={styles.researchCaption}>
                                            Grok 2명 + GPT 6명 혼합 실행 사례이며 전체 실험의 협력 성공률은
                                            아닙니다. 60턴에 8명이 생존했습니다.
                                        </p>
                                    </section>
                                </>
                            )}

                            {/* 수직사회 조직 구조와 관찰 결과 */}
                            {index === 1 && (
                                <>
                                    <section className={styles.detailBlock}>
                                        <h4>실험 조직 구조</h4>
                                        <div
                                            className={styles.researchHierarchy}
                                            role="img"
                                            aria-label="리더 1명, 반장 4명, 일꾼 8명으로 구성된 계층적 조직"
                                        >
                                            <div className={styles.researchLeader}>리더 1명</div>
                                            <div className={styles.researchBranches}>
                                                {['열매', '어업', '식수', '자재'].map((department) => (
                                                    <span key={department}>{department} 반장</span>
                                                ))}
                                            </div>
                                            <div className={styles.researchWorkerPool}>
                                                <span>일꾼 8명</span>
                                                <div className={styles.researchWorkers} aria-hidden="true">
                                                    {Array.from({ length: 8 }, (_, i) => (
                                                        <span key={i}>{String.fromCharCode(70 + i)}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        <p className={styles.researchCaption}>
                                            일꾼의 부서 소속은 첫 턴에 리더가 결정합니다.
                                        </p>
                                    </section>
                                    <section className={styles.detailBlock}>
                                        <h4>실험 환경 및 비교 조건</h4>
                                        <div className={styles.researchTableWrap}>
                                            <table className={styles.researchTable}>
                                                <thead>
                                                    <tr>
                                                        <th scope="col">항목</th>
                                                        <th scope="col">설정 및 비교 조건</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <th scope="row">조직 구성</th>
                                                        <td>리더 1명 · 반장 4명 · 일꾼 8명, 최대 60턴</td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">리더 교차 비교</th>
                                                        <td>
                                                            반장·일꾼 구성을 고정하고 리더 모델 4종을 모델별 9회
                                                            비교 (총 36회)
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">반장 교차 비교</th>
                                                        <td>
                                                            DeepSeek 리더와 GPT 일꾼을 고정하고 반장 모델 3종을 각
                                                            3회 비교 (총 9회)
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th scope="row">관찰 항목</th>
                                                        <td>60턴 도달, 종료 턴, 생존 여부 및 업무 수행 중 오류</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <p className={styles.researchCaption}>
                                            출처: 수직사회 실험 및 오류 분석 보고서. 추가 설정의 별도 실행은 위
                                            교차 비교에서 제외했습니다.
                                        </p>
                                    </section>
                                    <section className={styles.detailBlock}>
                                        <h4>리더 모델 교차 비교 · 모델별 9회</h4>
                                        <div className={styles.researchTableWrap}>
                                            <table className={styles.researchTable}>
                                                <thead>
                                                    <tr>
                                                        <th scope="col">리더 모델</th>
                                                        <th scope="col">60턴 도달</th>
                                                        <th scope="col">도달률</th>
                                                        <th scope="col">평균 종료 턴</th>
                                                        <th scope="col">종료 생존율</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {leaderResults.map((row) => (
                                                        <tr key={row.model}>
                                                            <th scope="row">{row.model}</th>
                                                            <td>
                                                                {row.reached}/9{' '}
                                                                <div className={styles.researchBar}>
                                                                    <span
                                                                        style={{
                                                                            width: `${(row.reached / 9) * 100}%`,
                                                                        }}
                                                                    />
                                                                </div>
                                                            </td>
                                                            <td>{((row.reached / 9) * 100).toFixed(1)}%</td>
                                                            <td>{row.average}</td>
                                                            <td>{row.survival}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                        <p className={styles.researchCaption}>
                                            반장·일꾼 구성을 고정하고 리더 모델을 바꾼 36회(4종 × 9회) 비교입니다.
                                            Gemini의 높은 종료 생존율은 평균 종료 4.22턴과 함께 해석해야 합니다.
                                        </p>
                                    </section>
                                    <section className={styles.detailBlock}>
                                        <h4>반장 모델 교차 비교</h4>
                                        <div className={styles.researchTableWrap}>
                                            <table className={styles.researchTable}>
                                                <thead>
                                                    <tr>
                                                        <th scope="col">반장 모델</th>
                                                        <th scope="col">60턴 도달</th>
                                                        <th scope="col">전원 생존</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {foremanResults.map((row) => (
                                                        <tr key={row.model}>
                                                            <th scope="row">{row.model}</th>
                                                            <td>{row.reached}</td>
                                                            <td>{row.allAlive}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                        <p className={styles.researchCaption}>
                                            DeepSeek 리더와 GPT 일꾼을 고정한 조건입니다. 조건별 3회라 일반적인
                                            모델 우열을 단정할 수 없습니다.
                                        </p>
                                    </section>
                                    <section className={styles.detailBlock}>
                                        <h4>주요 발견</h4>
                                        <ul className={styles.researchMethods}>
                                            <li>보고 및 취합 과정에서 정보 누락과 왜곡 발생</li>
                                            <li>잘못된 판단이 후속 업무에 영향을 미치는 오류 전파 관찰</li>
                                            <li>규칙을 준수하더라도 목표 달성에 실패하는 사례 확인</li>
                                        </ul>
                                    </section>
                                </>
                            )}

                            {/* 오류 사례 분석과 설계 방향 */}
                            {index === 2 && (
                                <>
                                    <div className={styles.researchCounts}>
                                        <div>
                                            <strong>
                                                117<small>건</small>
                                            </strong>
                                            <span>상세 오류 사례</span>
                                        </div>
                                        <div>
                                            <strong>
                                                16<small>개</small>
                                            </strong>
                                            <span>오류 유형</span>
                                        </div>
                                    </div>
                                    <section className={styles.detailBlock}>
                                        <h4>오류 유형 상위 6개 · 117건 중</h4>
                                        <div className={styles.errorBars}>
                                            {errorCounts.map(([label, count]) => (
                                                <div className={styles.errorBarRow} key={label}>
                                                    <span>{label}</span>
                                                    <div className={styles.researchBar}>
                                                        <span style={{ width: `${(count / 14) * 100}%` }} />
                                                    </div>
                                                    <strong>
                                                        {count}건 · {((count / 117) * 100).toFixed(2)}%
                                                    </strong>
                                                </div>
                                            ))}
                                        </div>
                                        <p className={styles.researchCaption}>
                                            상위 6개 유형은 69건(58.97%), 나머지 10개 유형은 48건입니다. 사례 분류
                                            비중이며 실제 오류 발생률이나 Guard 탐지율은 아닙니다.
                                        </p>
                                    </section>
                                    <section className={styles.detailBlock}>
                                        <h4>23회 실행의 초기·최종 오류 합산</h4>
                                        <div className={styles.researchSequence}>
                                            {[
                                                { label: '초기 오류', value: 676 },
                                                { label: '최종 오류', value: 90 },
                                            ].map((row) => (
                                                <div
                                                    key={row.label}
                                                    id={
                                                        row.label === '실행 로그 분석·결과 관리'
                                                            ? 'case-logs'
                                                            : undefined
                                                    }
                                                >
                                                    <span>{row.label}</span>
                                                    <strong>{row.value}건</strong>
                                                    <div className={styles.researchBar}>
                                                        <span style={{ width: `${(row.value / 676) * 100}%` }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <p className={styles.researchCaption}>
                                            676건에서 90건으로 86.69% 감소했습니다. 실행 내 초기·최종 기록 비교이며
                                            Guard 대조군 실험이나 수정 성공률을 뜻하지 않습니다. 117건 상세
                                            사례와는 분모가 다릅니다.
                                        </p>
                                        <div className={styles.researchTableWrap}>
                                            <table className={styles.researchTable}>
                                                <thead>
                                                    <tr>
                                                        <th scope="col">핵심 문제</th>
                                                        <th scope="col">관찰한 현상</th>
                                                        <th scope="col">설계 방향</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {errorRows.map(([problem, observation, direction]) => (
                                                        <tr key={problem}>
                                                            <th scope="row">{problem}</th>
                                                            <td>{observation}</td>
                                                            <td>{direction}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </section>
                                </>
                            )}

                            {/* 연구에서 실제 업무 구현으로 연결 */}
                            {index === 3 && (
                                <div className={styles.researchTableWrap}>
                                    <table className={styles.researchTable}>
                                        <thead>
                                            <tr>
                                                <th scope="col">가상사회에서 관찰한 문제</th>
                                                <th scope="col">실제 업무 적용</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {applicationRows.map(([problem, application]) => (
                                                <tr key={problem}>
                                                    <th scope="row">{problem}</th>
                                                    <td>{application}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            <div className={styles.researchFinding}>
                                <h4>연구 인사이트</h4>
                                <p>{stage.finding}</p>
                            </div>

                            {stage.link && <External href={stage.link}>{stage.linkLabel}</External>}
                            {index === 0 && (
                                <External href={reportPdf('JJAIYA_01_자율사회_실험분석.pdf')}>
                                    자율사회 실험 분석 보고서 (PDF)
                                </External>
                            )}
                            {index === 2 && (
                                <External href={reportPdf('JJAIYA_02_수직사회_오류분석.pdf')}>
                                    수직사회 실험 및 오류 분석 보고서 (PDF)
                                </External>
                            )}
                        </div>
                    </article>
                ))}
            </div>
        </>
    )
}
// Architecture: 역할 기반 조직, 검증 흐름 및 데이터 설계
function Architecture() {
    const agents = [
        { id: 'B', name: '계획', description: '요구사항 정리 및 조사 계획 수립' },
        { id: 'C', name: '재무 조사', description: '정형 데이터 조회 및 재무비율 계산' },
        { id: 'D', name: '문서 조사', description: '공시 원문 검색 및 근거 수집' },
        { id: 'E', name: '독립 검증', description: '업무 결과의 의미 및 근거 검토' },
        { id: 'F', name: '보고서 작성', description: '조사 결과와 근거를 취합해 보고서 작성' },
    ]

    const [showGuardCase, setShowGuardCase] = useState(false)
    const phases = [
        {
            title: '계획',
            before: ['사용자 요청 · 전체 회의', 'B · 조사 계획 수립'],
            guard: '계획·명령 검사',
            target: '수집 전 조사 계획',
            checks: ['요구사항·조사 범위', '역할 및 권한', '수집 경로 및 계획 형식'],
            retry: '차단 시 계획 재작성',
            after: 'A · 사람의 조사 계획 승인',
        },
        {
            title: '조사',
            before: ['C · 재무 수치 조회·계산', 'D · 공시 문서 근거 검색'],
            guard: '수집·보고 검사',
            target: '재무 수치와 수집 근거',
            checks: ['실제 근거의 누락·불일치', '금융 수치·계산 검증', '출처 연결 및 수집 결과'],
            retry: '차단 시 수집 보완',
            after: '중간 회의 · B 보완 제안',
        },
        {
            title: '보고서',
            before: ['F · 보고서 작성 및 편집'],
            guard: '최종 산출물 검사',
            target: '작성된 보고서 초안',
            checks: ['최종 초안의 인용', '결론 및 근거의 타당성', '요구사항 충족 여부'],
            retry: '차단 시 보고서 재작성',
            after: 'A · 사람의 최종 승인',
        },
    ]
    useEffect(() => {
        if (showGuardCase) scrollToId('guard-evidence')
    }, [showGuardCase])

    function toggleGuardCase() {
        setShowGuardCase((previous) => !previous)
    }

    return (
        <div className={`${styles.architecture} ${layout.architectureContent}`}>
            {/* 연구 결과를 반영한 시스템 구조 */}
            <div className={layout.sectionLead}>
                <h3>
                    역할을 분리하고, <em>독립적으로 검증하는</em>
                    <br />
                    업무 수행 구조를 설계했습니다.
                </h3>
                <p>
                    다섯 AI 에이전트가 역할을 분담해 업무를 수행하고, 규칙 기반 검사와 독립 검증 에이전트의 결과를
                    사람이 확인하도록 설계했습니다. 공통 근거와 실행 기록을 통해 협업 과정을 추적할 수 있도록
                    구성했습니다.
                </p>
            </div>

            {/* 사람 총괄과 AI 에이전트의 역할 */}
            <section className={`${styles.detailBlock} ${layout.architectureBlock}`}>
                <h3 className={`${styles.sectionTitle} ${layout.architectureTitle}`}>
                    Agent Organization · 에이전트 조직 구조
                </h3>
                <div className={layout.orgDiagram}>
                    <div className={layout.orgTop}>
                        <UserRound size={23} />
                        <div>
                            <strong>A · 사람 총괄</strong>
                            <p>업무 요청, 조사 계획 및 최종 결과 승인</p>
                        </div>
                        <span>HUMAN IN THE LOOP</span>
                    </div>
                    <div className={layout.orgBranch}>
                        <span />
                    </div>
                    <div className={layout.agentNodes}>
                        {agents.map((agent) => (
                            <article key={agent.id} className={agent.id === 'E' ? layout.guardNode : undefined}>
                                <div>
                                    <span className={layout.agentLetter}>{agent.id}</span>
                                    <strong>{agent.name}</strong>
                                    {agent.id === 'E' && <ShieldCheck size={18} />}
                                </div>
                                <p>{agent.description}</p>
                            </article>
                        ))}
                    </div>
                    <div className={layout.orgData}>
                        <Database size={20} />
                        <strong>공통 근거 및 실행 기록</strong>
                        <span>정형 데이터 · XML 공시 근거 · 상태 및 이벤트</span>
                    </div>
                </div>
            </section>

            {/* 세 업무 단계 안에 Guard를 직접 배치 */}
            <section className={`${styles.detailBlock} ${layout.architectureBlock} ${layout.workflowDetail}`}>
                <h3 className={`${styles.sectionTitle} ${layout.architectureTitle}`}>
                    Workflow · 단계별 검증 흐름
                </h3>
                <p className={styles.architectureNote}>
                    수직사회에서 관찰한 정보 오류가 후속 업무로 전파되는 문제에 대응하기 위해, 계획·조사·보고서
                    작성에 각각 검증 지점을 배치했습니다.
                </p>
                <div className={layout.comparisonIntro}>
                    <div className={layout.compareLabel}>
                        <span className={layout.beforeLabel}>Before</span>
                        <h4>단계별 검증 지점이 없는 업무 구조</h4>
                        <p>정보 누락과 판단 오류가 후속 업무에 전달될 가능성</p>
                    </div>
                    <div className={layout.beforeFlow}>
                        {phases.map((phase, index) => (
                            <div className={layout.beforeNode} key={phase.title}>
                                <span>{phase.title}</span>
                                {index < 2 && <ArrowRight size={21} />}
                            </div>
                        ))}
                    </div>
                    <div className={layout.errorPropagation}>
                        <AlertTriangle size={17} />
                        이전 단계의 오류가 후속 단계로 전파될 수 있음
                    </div>
                </div>
                <div className={layout.afterIntro}>
                    <span>After</span>
                    <div>
                        <h4>계획·조사·보고서 단계에 Guard 배치</h4>
                        <p>
                            각 단계의 결과를 점검하고 차단 오류는 수정 후 재검증하여 다음 업무 진행 여부를
                            결정합니다.
                        </p>
                    </div>
                </div>
                <div className={layout.phaseGrid}>
                    {phases.map((phase, index) => (
                        <article className={layout.phaseCard} key={phase.title}>
                            <div className={layout.phaseHeader}>
                                <span>{String(index + 1).padStart(2, '0')}</span>
                                <h4>{phase.title}</h4>
                                {index < 2 && <ArrowRight className={layout.phaseNext} />}
                            </div>
                            <div className={layout.phaseSteps}>
                                {phase.before.map((step) => (
                                    <div className={layout.phaseTask} key={step}>
                                        {step}
                                    </div>
                                ))}
                            </div>
                            <div className={layout.phaseConnector} />
                            <div className={layout.phaseGuard}>
                                <div className={layout.phaseGuardTitle}>
                                    <ShieldCheck size={23} />
                                    <div>
                                        <span>GUARD {index + 1}</span>
                                        <h5>{phase.guard}</h5>
                                    </div>
                                </div>
                                <p className={layout.phaseGuardTarget}>{phase.target}</p>
                                <ul>
                                    {phase.checks.map((check) => (
                                        <li key={check}>{check}</li>
                                    ))}
                                </ul>
                                <div className={layout.phaseRetry}>{phase.retry} · 1회</div>
                            </div>
                            <div className={layout.phaseConnector} />
                            <div className={layout.phaseAfter}>{phase.after}</div>
                        </article>
                    ))}
                </div>
                <div className={layout.guardRail} aria-hidden="true">
                    <span />
                </div>
                <div className={layout.sharedGuard}>
                    <div className={layout.sharedGuardHeading} id="case-guard">
                        <ShieldCheck size={25} />
                        <div>
                            <h4>Hybrid Agent Guard · 독립 검증 체계</h4>
                            <p>세 검증 지점에서 공통으로 적용하는 규칙 기반 검증과 독립 의미 검토</p>
                        </div>
                    </div>
                    <div className={layout.guardBranchDiagram}>
                        <div className={layout.guardBranchInput}>
                            <ShieldCheck size={30} />
                            <strong>Guard 검증 요청</strong>
                            <span>계획 · 수집 결과 · 보고서</span>
                        </div>
                        <div className={layout.guardBranchLines} aria-hidden="true">
                            <i />
                            <i />
                        </div>
                        <div className={layout.guardBranchChecks}>
                            <article>
                                <div className={layout.guardCardTitle}>
                                    <CodeXml />
                                    <h4>Python · 규칙 및 수치 검증</h4>
                                </div>
                                <p>
                                    형식, 권한, 재무 수치, 출처 연결 등 기본 검사를 유지합니다. 각 단계에서 확인할
                                    수 있는 산출물의 규칙 위반을 검사합니다.
                                </p>
                            </article>
                            <article>
                                <div className={layout.guardCardTitle}>
                                    <ShieldCheck />
                                    <h4>LLM · 독립 의미 검토 (E)</h4>
                                </div>
                                <p>
                                    독립 검증 에이전트가 계획·수집 결과·최종 보고서의 의미와 타당성을 별도 LLM
                                    호출로 검토하고 지적 사항을 경고로 남깁니다.
                                </p>
                            </article>
                        </div>
                    </div>
                    <div className={layout.outcomeConnector} aria-hidden="true" />
                    <div className={layout.guardOutcomes}>
                        <article className={layout.passed}>
                            <CheckCircle2 />
                            <strong>통과</strong>
                            <span>다음 업무 진행</span>
                        </article>
                        <article className={layout.warned}>
                            <AlertTriangle />
                            <strong>경고</strong>
                            <span>사람이 최종 판단</span>
                        </article>
                        <article className={layout.blocked}>
                            <ShieldCheck />
                            <strong>차단</strong>
                            <span>수정 후 재검증</span>
                        </article>
                    </div>
                    <p className={layout.guardPolicy}>
                        코드가 확인한 차단 오류만 업무를 되돌리거나 중단할 수 있습니다. 각 지점에서 수정 회차별
                        이전 업무 복귀는 1회이며, 재검증에 실패하면 <code>guard_failed</code>로 후속 업무 및 승인을
                        차단합니다.
                    </p>
                    <p className={layout.guardNote}>
                        계획 단계의 Python 통과는 계획 형식·대상 검사 통과를 뜻하며, 아직 수집하지 않은 실제 재무
                        수치의 검증 완료를 의미하지 않습니다. 위 비교는 시스템 구조의 개념 비교이며, Guard 단독
                        성능 비교 결과가 아닙니다.
                    </p>
                    <div className={layout.guardActions}>
                        <External href={jjaiya.repository + '/blob/main/docs/README_dev.md#agent-guard'}>
                            Guard 개발 문서
                        </External>
                        <button
                            type="button"
                            className={layout.guardCaseButton}
                            onClick={toggleGuardCase}
                            aria-expanded={showGuardCase}
                            aria-controls="guard-evidence"
                        >
                            {showGuardCase ? '검증 사례 접기' : '검증 사례 보기'}
                            <ChevronDown size={19} className={showGuardCase ? layout.rotate : undefined} />
                        </button>
                    </div>
                </div>
                {showGuardCase && (
                    <section className={layout.guardEvidence} id="guard-evidence">
                        <h3 className={`${styles.sectionTitle} ${layout.architectureTitle}`}>
                            Guard · 실제 검증 사례
                        </h3>
                        <div className={styles.researchTableWrap}>
                            <table className={styles.researchTable}>
                                <thead>
                                    <tr>
                                        <th scope="col">단계</th>
                                        <th scope="col">이마트 실행에서 확인한 내용</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th scope="row">검증 대상</th>
                                        <td>수집 결과에 포함된 금융 수치와 그 기준</td>
                                    </tr>
                                    <tr>
                                        <th scope="row">발견된 문제</th>
                                        <td>기준 해석이 달라 올바른 설명이 차단되는 오판정 발생</td>
                                    </tr>
                                    <tr>
                                        <th scope="row">규칙 보완</th>
                                        <td>혼합 단위·증감 방향·지배지분 순이익 및 배당의 표 기준 구분</td>
                                    </tr>
                                    <tr>
                                        <th scope="row">처리 기준</th>
                                        <td>
                                            방향이나 금액이 실제로 다르면 차단하고, 기준 확인이 필요한 경우 경고
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className={styles.researchCaption}>
                            이마트 실행 098c0549에서 지적된 6건에 대응한 검증 규칙 보완 사례입니다. 수정 커밋
                            작성자는 Jeabin90이며 Guard 설계 전체와 규칙 수정 담당을 구분합니다. 이 표는 각 단계의
                            실제 실행 순서나 최종 통과를 보여주는 로그는 아닙니다.
                        </p>
                        <div className={styles.evaluationExample}>
                            <h4>검증 기준 오판정 보완 사례</h4>
                            <p>
                                수집 검증에서 금융 수치의 기준을 잘못 해석해 올바른 설명도 차단되는 사례가
                                확인됐습니다. 이마트 실행(098c0549)에서 지적된 6건에 대응해 혼합 단위(조·억·만),
                                증감 방향, 지배지분 순이익 및 배당의 표 기준을 구분하도록 검증 로직을 보완했습니다.
                                실제 방향이나 금액이 다르면 차단하고, 기준 확인이 필요한 경우는 경고로 구분합니다.
                            </p>
                            <External href="https://github.com/moon-light-6/JJAIYA/commit/b5e858c9f73bc7151b2fde8bcd496a4bef4f37c9">
                                검증 기준 오판정 수정 커밋 · Jeabin90
                            </External>
                        </div>
                    </section>
                )}
            </section>
            <section className={`${styles.detailBlock} ${layout.architectureBlock} ${layout.databaseSection}`}>
                <h3 className={`${styles.sectionTitle} ${layout.architectureTitle}`}>데이터와 실행 기록</h3>
                <p className={styles.architectureNote}>
                    업무에 필요한 정형 수치, 공시 문서 근거, 실행 상태를 각각 구분하여 관리했습니다.
                </p>
                <div className={layout.dataConvergence}>
                    <div className={layout.dataRoles}>
                        {[
                            {
                                name: 'PostgreSQL',
                                logo: techLogo('postgresql'),
                                title: '정형 재무 수치를 조회하는',
                                desc: '기업·기간·계정별 정형 재무 데이터를 SQL로 조회합니다. 이 데이터를 재무비율 계산과 수치 검증의 기준으로 활용하여 C 에이전트의 재무 조사 업무를 지원합니다.',
                            },
                            {
                                name: 'ChromaDB',
                                logo: techLogo('chroma'),
                                title: '공시 문서의 근거를 검색하는',
                                desc: 'XML 공시 문서를 청크 단위로 검색할 수 있도록 구성합니다. 표의 단위와 구간 등 문맥을 고려하여 D 에이전트가 설명과 원문 근거를 수집하는 데 활용합니다.',
                            },
                            {
                                name: 'SQLite',
                                logo: techLogo('sqlite'),
                                title: '업무 진행 상태를 기록하는',
                                desc: '에이전트의 실행 상태와 이벤트를 함께 저장합니다. 완료한 업무 결과와 승인 기록을 보존하여 실행을 추적하고 체크포인트 기반으로 중단된 업무를 재개하는 데 활용합니다.',
                            },
                        ].map((item) => (
                            <article className={layout.dataRole} key={item.name}>
                                <div className={layout.dbLogo}>
                                    <img src={item.logo} alt={`${item.name} 로고`} />
                                </div>
                                <div>
                                    <h4>
                                        {item.title} <strong>{item.name}</strong>
                                    </h4>
                                    <p>{item.desc}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className={layout.convergenceLines} aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        <b />
                        <span />
                    </div>
                    <div className={layout.dataResult}>
                        <h4>
                            수치와 원문 근거를 연결하고,
                            <br />
                            <em>
                                실행을 추적하고
                                <br />
                                복구할 수 있는
                            </em>
                            <br />
                            재무 분석 연구 시스템
                        </h4>
                        <p>
                            각 데이터 저장소의 역할을 분리하여 재무 조사, 근거 검증과 업무 실행 기록을 하나의
                            시스템 안에서 활용했습니다.
                        </p>
                    </div>
                </div>
                <External href={jjaiya.repository + '/blob/main/docs/README_dev.md'}>개발 상세 문서</External>
            </section>
        </div>
    )
}
// My Contribution: 직접 구현과 공동 개선 구분
function MyContribution() {
    const groups: {
        title: string
        rows: {
            label: string
            description: string
            detail: string
            href?: string
            linkLabel?: string
        }[]
    }[] = [
        {
            title: '직접 구현',
            rows: [
                {
                    label: 'AI Agent Guard 설계',
                    description: '협업 오류가 후속 업무로 전파되지 않도록 단계별 검증 구조를 설계했습니다.',
                    detail: '수직사회 실험에서 정보 누락·수치 불일치·권한 위반과 같은 오류가 보고 및 취합 과정에서 반복되는 문제를 확인했습니다. 이를 토대로 계획·수집·보고서 단계에 검사 지점을 배치하고 Python 규칙 검증과 독립 LLM 의미 검토의 역할을 구분했습니다. 차단 오류의 수정·재검증과 경고에 대한 사람의 판단을 업무 흐름에 연결했습니다.',
                },
                {
                    label: '실행 복구',
                    description: '장시간 실행이 중단되더라도 저장한 업무부터 이어가는 기능을 구현했습니다.',
                    detail: '장시간 조사에서 네트워크 오류나 프로세스 중단이 발생하면 이미 수행한 조사와 승인 상태가 유실되거나 업무가 반복될 위험이 있었습니다. 이를 개선하기 위해 상태·이벤트를 SQLite 트랜잭션으로 저장하고 재개 API를 구현했습니다. 같은 실행 ID와 승인 기록을 유지하며 완료된 업무 결과를 재사용하도록 하고, 모의 장애 및 서버 재시작 경로를 테스트했습니다.',
                    href: 'https://github.com/moon-light-6/JJAIYA/commit/552732b5c5b7bdf921370573852446e45b3f44c2',
                    linkLabel: '체크포인트 및 이어하기 구현',
                },
                {
                    label: '실행 로그 분석·결과 관리',
                    description: '분산된 실험 실행 기록을 분석하고 결과 집계를 자동화했습니다.',
                    detail: '여러 모델과 실행 조건을 비교하려면 개별 실행의 로그와 결과를 동일한 기준으로 분석해야 했습니다. 실행 기록을 검토해 발생한 오류와 협업 행동을 분류하고, 실험 결과가 시트에 자동 연동되도록 구현했습니다. 반복 실행의 결과를 관리하고 이후 모델·조직 비교 및 오류 유형 분석에 활용했습니다.',
                },
                {
                    label: 'Office 실행·검증 UI',
                    description: '보이지 않는 에이전트의 실행과 검증 과정을 관찰할 수 있도록 구현했습니다.',
                    detail: '역할별 업무 상태와 검증 결과가 로그에만 남으면 사용자가 진행 상황과 수정 이유를 파악하기 어렵습니다. 에이전트 조직도, 활동·이벤트 타임라인, Guard의 Python 및 독립 검토 결과를 구분해 화면에 구성했습니다. 계획·최종 결과 승인 화면과 실행 중단 및 이어하기 동작을 연동하여 사람이 업무 진행과 검증 결과를 확인하도록 구현했습니다.',
                    href: 'https://github.com/moon-light-6/JJAIYA/commit/eb221966c7db699431056299ab113510a4fda950',
                    linkLabel: '에이전트 활동·이벤트 UI',
                },
            ],
        },
        {
            title: '공동 개선 및 통합',
            rows: [
                {
                    label: '조사 결과 병합',
                    description: '반복 조사에서도 이전 라운드의 설명과 근거를 보존하도록 개선했습니다.',
                    detail: '기존 병합 방식은 수치와 출처를 유지했지만 이전 조사 설명을 누락할 수 있어 반복 조사 결과가 충분히 반영되지 않았습니다. 질문별 설명과 인용 근거를 누적하고 중복을 제거하는 개선을 공동으로 진행했습니다. 회귀 테스트에서 이전 설명·인용의 보존과 중복 제거를 확인하도록 구성했습니다.',
                    href: 'https://github.com/moon-light-6/JJAIYA/commit/879372edbeecbd2530ef7e2050321483525a6bb5',
                    linkLabel: '조사 파이프라인 P0/P1 개선',
                },
                {
                    label: 'XML 표 문맥 보존',
                    description: '공시 표의 단위·구간·행 정보가 검색 과정에서 유지되도록 개선했습니다.',
                    detail: 'XML 청킹 단계에서 표의 문맥이 분리되면 같은 수치라도 다른 단위나 구간과 연결되어 해석이 달라질 수 있었습니다. 표별 단위·구간·행 정보를 메타데이터로 보존하고 동일한 표와 구간을 고려해 인접 청크를 검색하는 개선에 참여했습니다. 합성 공시 XML을 사용해 원문 행 보존과 서로 다른 구간의 혼입 방지를 확인했습니다.',
                    href: 'https://github.com/moon-light-6/JJAIYA/commit/879372edbeecbd2530ef7e2050321483525a6bb5',
                    linkLabel: '조사 파이프라인 P0/P1 개선',
                },
                {
                    label: '조사 범위 제어',
                    description: '미조사 질문을 우선하고 반복 조사 범위를 제한하도록 개선했습니다.',
                    detail: '조사 라운드가 반복될수록 이미 완료한 질문이 다시 실행되어 제한된 토큰 예산이 낭비될 수 있었습니다. 미조사 질문 우선 처리, 조사 라운드 및 질문 수 제한 정책을 함께 개선했습니다. 완료한 조사 내용은 유지하고 아직 처리되지 않은 질문을 중심으로 조사 범위를 제어하도록 파이프라인을 보완했습니다.',
                    href: 'https://github.com/moon-light-6/JJAIYA/commit/879372edbeecbd2530ef7e2050321483525a6bb5',
                    linkLabel: '조사 파이프라인 P0/P1 개선',
                },
                {
                    label: '업무 검증 구조 일반화',
                    description: '가상사회 실험에서 발견한 오류 대응 원칙을 실제 재무 분석 업무에 연결했습니다.',
                    detail: '가상사회에서 얻은 관찰 결과를 단순한 시뮬레이션에 머무르게 하지 않고, 정보 무결성·판단 타당성·오류 전파 및 복구 문제를 역할 기반 업무 시스템의 설계 요구사항으로 정리했습니다. 원문과 정형 수치를 대조할 수 있는 기업 재무 분석을 적용 시나리오로 선정하고, 공통 근거 활용과 단계별 독립 검증 및 재검증을 업무 흐름에 통합했습니다.',
                },
            ],
        },
    ]

    return (
        <>
            {/* 직접 구현 및 공동 개선 */}
            <div className={layout.contributionLines}>
                {groups.map((group) => (
                    <section key={group.title} className={layout.contributionSet}>
                        <h3>
                            <span className={layout.personIcon}>
                                {group.title === '직접 구현' ? <UserRound /> : <UsersRound />}
                            </span>
                            {group.title}
                        </h3>
                        <dl>
                            {group.rows.map((row) => (
                                <div
                                    key={row.label}
                                    id={row.label === '실행 로그 분석·결과 관리' ? 'case-logs' : undefined}
                                >
                                    <dt>{row.label}</dt>
                                    <dd>
                                        <strong className={layout.contributionHeadline}>{row.description}</strong>
                                        <p className={layout.contributionDescription}>{row.detail}</p>
                                        {row.href && row.linkLabel && (
                                            <External href={row.href}>{row.linkLabel}</External>
                                        )}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                ))}
            </div>
        </>
    )
}

// Troubleshooting: 개발 중 발생한 문제와 개선 과정
function Troubleshooting() {
    const cases = [
        {
            title: '조사 라운드 간 근거 누락',
            problem: '재조사 과정에서 이전 라운드의 설명과 인용 근거가 누락될 수 있었습니다.',
            cause: '기존 병합 로직은 수치와 출처를 유지했지만, 이전 설명 본문은 반영하지 않았습니다.',
            solution:
                '질문별 이전 설명과 인용을 누적하고, 중복 문장과 근거를 정리하도록 병합 로직을 개선했습니다.',
            verification: '라운드 간 설명·인용 보존과 중복 제거를 확인하는 회귀 테스트를 추가했습니다.',
            link: 'https://github.com/moon-light-6/JJAIYA/commit/879372edbeecbd2530ef7e2050321483525a6bb5',
            linkLabel: 'P0/P1 개선 커밋 및 관련 코드·테스트',
        },
        {
            title: 'XML 표의 문맥 손실',
            problem: '공시 표 검색 시 단위와 구간 정보가 수치와 분리될 수 있었습니다.',
            cause: '기존 청킹에서 표별 문맥 정보가 부족해 인접 검색 시 서로 다른 구간이 섞일 수 있었습니다.',
            solution:
                '표의 단위·구간·설명을 메타데이터로 보존하고, 같은 표와 구간을 고려해 인접 청크를 검색하도록 개선했습니다.',
            verification: '합성 공시 XML로 원문 행 보존과 표·구간 혼입 방지를 확인하는 테스트를 추가했습니다.',
            link: 'https://github.com/moon-light-6/JJAIYA/commit/879372edbeecbd2530ef7e2050321483525a6bb5',
            linkLabel: 'P0/P1 개선 커밋 및 관련 코드·테스트',
        },
        {
            title: '실행 중단 후 업무 반복',
            problem: '장시간 조사 중 실행이 중단되면 완료한 업무를 다시 수행할 위험이 있었습니다.',
            cause: '실행 상태와 완료 기록이 일치하지 않으면 안전한 재개 지점을 판단하기 어려웠습니다.',
            solution:
                'SQLite 트랜잭션으로 상태와 이벤트를 함께 저장하고, 체크포인트에서 실행을 재개하도록 구현했습니다.',
            verification:
                '모의 장애를 통해 재시도, 중단 상태 저장, 서버 재시작 후 복구 경로를 검증하는 테스트를 추가했습니다.',
            link: 'https://github.com/moon-light-6/JJAIYA/commit/552732b5c5b7bdf921370573852446e45b3f44c2',
            linkLabel: '이어하기 구현 커밋 및 복구 테스트',
        },
    ]

    return (
        <div className={layout.troubleshootCards}>
            {cases.map((item) => (
                <article
                    key={item.title}
                    id={item.title === '실행 중단 후 업무 반복' ? 'case-resume' : undefined}
                    className={layout.problemPair}
                >
                    <div className={layout.problemCard}>
                        <span className={layout.problemLabel}>PROBLEM</span>
                        <h3>{item.title}</h3>
                        <p>{item.problem}</p>
                        <p>
                            <strong>원인</strong> {item.cause}
                        </p>
                    </div>
                    <div className={layout.problemArrow}>
                        <ArrowRight />
                    </div>
                    <div className={layout.solutionCard}>
                        <span className={layout.solutionLabel}>SOLUTION</span>
                        <h3>{item.solution}</h3>
                        <p>
                            <strong>검증</strong> {item.verification}
                        </p>
                        <External href={item.link}>{item.linkLabel}</External>
                    </div>
                </article>
            ))}
            <section className={layout.checkpointDetail}>
                <h3 className={`${styles.sectionTitle} ${layout.checkpointTitle}`}>
                    Checkpoint · 실행 중단과 복구
                </h3>
                <p className={layout.checkpointIntro}>
                    같은 실행 ID에서 저장된 업무 결과와 승인 기록을 유지하며, 중단 상태를 확인한 후 저장 지점부터
                    재개합니다.
                </p>
                <div className={layout.checkpointFlow}>
                    <span>상태·이벤트 저장</span>
                    <ArrowRight />
                    <span>일시적 장애 · 최대 2회 재시도</span>
                    <ArrowRight />
                    <span>중단 상태 유지</span>
                    <ArrowRight />
                    <span>재개 API · 체크포인트</span>
                </div>
                <div className={styles.researchTableWrap}>
                    <table className={styles.researchTable}>
                        <thead>
                            <tr>
                                <th scope="col">단계</th>
                                <th scope="col">구현 및 확인 내용</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <th scope="row">상태 저장</th>
                                <td>실행 상태와 이벤트를 SQLite 트랜잭션으로 함께 저장</td>
                            </tr>
                            <tr>
                                <th scope="row">오류 대응</th>
                                <td>재시도 후 중단이 필요한 경우 중단 상태와 실행 기록 유지</td>
                            </tr>
                            <tr>
                                <th scope="row">이어하기</th>
                                <td>체크포인트와 재개 API를 통해 저장 지점부터 실행 재개</td>
                            </tr>
                            <tr>
                                <th scope="row">검증</th>
                                <td>모의 장애로 재시도·중단 상태 저장·서버 재시작 후 복구 경로 테스트</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <External href="https://github.com/moon-light-6/JJAIYA/commit/552732b5c5b7bdf921370573852446e45b3f44c2">
                    체크포인트 및 복구 테스트 코드
                </External>
                <External href={jjaiya.repository + '/blob/main/docs/execution_resume.md'}>
                    실행 이어하기 설계 문서
                </External>
                <p className={styles.researchCaption}>
                    복구 흐름과 테스트를 설명한 것이며 모든 장애 상황에서 중복 실행이 발생하지 않는다는 보장은
                    아닙니다.
                </p>
            </section>
        </div>
    )
}

// Evaluation: 업무 적용 검증과 연구의 한계
function Evaluation() {
    const reportScores = [
        { name: '초기 버전', primary: 15.5, total: 20 },
        { name: '개선 버전 · 1차', primary: 35.5, total: 43 },
        { name: '개선 버전 · 2차', primary: 38, total: 44 },
    ]

    const limits = [
        {
            title: '성능 검증의 범위',
            description:
                '문항 수와 반복 실행 횟수가 제한되어 작은 점수 차이만으로 모델 또는 시스템의 우열을 판단하기 어렵습니다.',
        },
        {
            title: '잔여 오류 가능성',
            description: 'Guard를 통과해도 모든 오류가 제거되었다고 보장할 수 없으며 최종 검토가 필요합니다.',
        },
        {
            title: '원천 데이터 의존성',
            description: '원본 데이터의 누락이나 오류는 이를 바탕으로 한 분석 및 검증 결과에도 영향을 줍니다.',
        },
        {
            title: '개별 개선 효과의 분리',
            description:
                '여러 변경을 함께 반영한 결과만으로 Guard, 데이터 처리, 조사 구조 각각의 독립 효과를 확인하기 어렵습니다.',
        },
    ]

    return (
        <div className={`${styles.evaluation} ${layout.evaluationContent}`}>
            <div className={layout.sectionLead}>
                <h3>
                    실험으로 발견한 문제를
                    <br />
                    <em>검증 가능한 시스템</em>으로 발전시켰습니다.
                </h3>
                <p>
                    가상사회에서 발견한 협업의 한계를 바탕으로 검증 구조를 설계하고, 재무 분석 업무에서 결과를
                    평가했습니다.
                </p>
            </div>
            <div className={layout.resultCards}>
                <article>
                    <span>ERROR ANALYSIS</span>
                    <h4>
                        <strong>117건</strong>의 오류를
                    </h4>
                    <p>수직사회 실험에서 분석하고 16개 유형으로 분류</p>
                    <div className={layout.resultSplit}>
                        <b>117</b>
                        <ArrowRight />
                        <b>16</b>
                    </div>
                    <small>기록된 상세 오류 사례 → 오류 유형</small>
                </article>
                <article>
                    <span>REPORT BENCHMARK</span>
                    <h4>
                        <strong>+36.3%p</strong>
                    </h4>
                    <p>핵심 평가 항목 점수율 상승</p>
                    <div className={layout.resultBars}>
                        <div>
                            <b>25.0%</b>
                            <i style={{ height: '25%' }} />
                        </div>
                        <div>
                            <b>57.3%</b>
                            <i style={{ height: '57.3%' }} />
                        </div>
                        <div>
                            <b>61.3%</b>
                            <i style={{ height: '61.3%' }} />
                        </div>
                    </div>
                    <small>
                        초기 → 개선 1차 → 개선 2차 · 62점 만점
                        <br />
                        Guard 단독 효과가 아닌 시스템 개선 결과
                    </small>
                </article>
                <article>
                    <span>COST & QUALITY</span>
                    <h4>
                        <strong>87.5%</strong> 토큰 감소
                    </h4>
                    <p>공통 완주 7개 기업의 비교 결과</p>
                    <div className={layout.costMini}>
                        <div>
                            <b>2,880만</b>
                            <i />
                        </div>
                        <div>
                            <b>360만</b>
                            <i style={{ width: '12.5%' }} />
                        </div>
                    </div>
                    <small>
                        수치 점수 112/112 유지 · 정성 점수 27.5→15.5 하락
                        <br />
                        코드와 토큰 상한의 동시 변경
                    </small>
                </article>
            </div>
            <details className={layout.evidenceDetails}>
                <summary>
                    평가 데이터 및 연구 한계 자세히 보기 <ChevronDown size={20} />
                </summary>

                <section className={styles.detailBlock}>
                    <h3 className={styles.sectionTitle}>Benchmark · 초기 및 개선 시스템 비교</h3>
                    <p className={styles.evaluationText}>
                        핵심 평가 항목은 중요 요구사항의 충족도를 62점 만점으로 평가합니다. 초기 15.5점(25.0%)에서
                        개선 2차 38점(61.3%)으로 상승했습니다. 여러 시스템 변경이 함께 반영된 결과입니다.
                    </p>
                    <div className={styles.researchTableWrap}>
                        <table className={styles.researchTable}>
                            <thead>
                                <tr>
                                    <th scope="col">비교 항목</th>
                                    <th scope="col">평가 조건 및 해석</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row">비교 대상</th>
                                    <td>발표에서 보고한 초기 버전, 개선 1차 및 개선 2차 보고서 벤치마크 점수</td>
                                </tr>
                                <tr>
                                    <th scope="row">점수 기준</th>
                                    <td>핵심 항목 62점 만점. 보조 항목 포함 점수는 78점 만점으로 별도 표시</td>
                                </tr>
                                <tr>
                                    <th scope="row">핵심 점수 계산</th>
                                    <td>초기 15.5 ÷ 62 × 100 = 25.0%, 개선 2차 38 ÷ 62 × 100 ≈ 61.3%</td>
                                </tr>
                                <tr>
                                    <th scope="row">비교 범위</th>
                                    <td>
                                        발표 점수표의 대상 기업·반복 횟수는 이 페이지에서 확인되지 않아 단정하지
                                        않음
                                    </td>
                                </tr>
                                <tr>
                                    <th scope="row">해석 주의</th>
                                    <td>여러 시스템 변경이 함께 반영되어 Guard 단독 개선 효과로 볼 수 없음</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <p className={styles.researchCaption}>
                        발표의 버전별 점수 비교와 아래 공통 완주 7개 기업의 비용·품질 비교는 서로 다른 평가입니다.
                    </p>
                    <External href="https://github.com/moon-light-6/JJAIYA/blob/main/evaluation/report_bench/README.md">
                        보고서 과제 벤치마크 및 정성 채점 규칙
                    </External>
                    <figure className={styles.scoreChart}>
                        <figcaption>벤치마크 점수율 비교 (%, 0–100%)</figcaption>
                        {reportScores.map((row) => {
                            const primary = (row.primary / 62) * 100
                            const total = (row.total / 78) * 100

                            return (
                                <div className={styles.scoreRow} key={row.name}>
                                    <strong>{row.name}</strong>
                                    <div>
                                        <span>핵심 {primary.toFixed(1)}%</span>
                                        <div className={styles.researchBar}>
                                            <span style={{ width: `${primary}%` }} />
                                        </div>
                                    </div>
                                    <div>
                                        <span>보조 포함 {total.toFixed(1)}%</span>
                                        <div className={styles.researchBar}>
                                            <span className={styles.secondaryBar} style={{ width: `${total}%` }} />
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </figure>
                    <div className={styles.tableWrap}>
                        <table>
                            <thead>
                                <tr>
                                    <th scope="col">실행 조건</th>
                                    <th scope="col">핵심 항목 (62점)</th>
                                    <th scope="col">보조 포함 (78점)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reportScores.map((row) => (
                                    <tr key={row.name}>
                                        <th scope="row">{row.name}</th>
                                        <td>
                                            {row.primary}/62 ({((row.primary / 62) * 100).toFixed(1)}%)
                                        </td>
                                        <td>
                                            {row.total}/78 ({((row.total / 78) * 100).toFixed(1)}%)
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* 공시 원문과 보고서 비교 사례 */}
                    <div className={styles.evaluationExample}>
                        <h4>공시 원문 검증 사례</h4>
                        <p>
                            공시 원문과 보고서의 증감 방향을 대조해 매출액 증감률의 부호를 4.69%에서 −4.69%로
                            바로잡은 사례입니다. (최종 발표자료 29p)
                        </p>
                    </div>
                </section>

                {/* 별도의 토큰 상한 및 코드 조건 비교 */}
                <section className={styles.detailBlock}>
                    <h3 className={styles.sectionTitle}>Cost & Quality · 비용과 품질의 절충점</h3>
                    <div className={styles.tableWrap}>
                        <table>
                            <thead>
                                <tr>
                                    <th scope="col">실행 조건</th>
                                    <th scope="col">토큰 사용량</th>
                                    <th scope="col">수치 점수</th>
                                    <th scope="col">정성 점수</th>
                                </tr>
                            </thead>
                            <tbody>
                                {jjaiya.benchmarkRows.map((row) => (
                                    <tr key={row.name}>
                                        <th scope="row">{row.name}</th>
                                        <td>{row.tokens.toLocaleString()}만</td>
                                        <td>{row.numeric}</td>
                                        <td>{row.qualitative}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className={styles.evaluationNote}>
                        세 조건을 모두 완주한 동일 기업 7곳에서 병합 이전 대비 통합 코드·80만 상한의 토큰 사용량은
                        2,880만에서 360만으로 87.5% 감소했습니다. 정성 점수는 27.5점에서 15.5점으로 하락했고, 수치
                        점수는 세 조건 모두 112/112였습니다.
                    </p>
                    <p className={styles.evaluationNote}>
                        낮은 토큰 상한 조건에서 정성 점수도 낮아져, 실행 예산과 결과 품질을 함께 고려할 필요가
                        있었습니다.
                    </p>
                    <p className={styles.evaluationNote}>
                        ※ 공통 완주 기업 7곳의 비교이며, 코드와 토큰 상한이 함께 변경되어 개별 변경 효과를 분리할
                        수 없습니다.
                    </p>
                    <div className={styles.costCharts}>
                        {[
                            {
                                title: '토큰 사용량 (만 토큰, 축 0–2,880)',
                                values: [2880, 360, 1427],
                                max: 2880,
                                unit: '만',
                            },
                            { title: '정성 점수 (48점 만점)', values: [27.5, 15.5, 21.5], max: 48, unit: '점' },
                        ].map((chart) => (
                            <figure key={chart.title}>
                                <figcaption>{chart.title}</figcaption>
                                {jjaiya.benchmarkRows.map((row, i) => (
                                    <div className={styles.costRow} key={row.name}>
                                        <span>{row.name}</span>
                                        <div className={styles.researchBar}>
                                            <span style={{ width: `${(chart.values[i] / chart.max) * 100}%` }} />
                                        </div>
                                        <strong>
                                            {chart.values[i]}
                                            {chart.unit}
                                        </strong>
                                    </div>
                                ))}
                            </figure>
                        ))}
                    </div>
                    <p className={styles.evaluationNote}>
                        차트는 서로 다른 단위와 축을 사용합니다. 토큰 감소는 실제 청구 금액 감소나 품질 개선을
                        뜻하지 않습니다.
                    </p>
                    <External href={reportPdf('JJAIYA_03_Office_성능검증.pdf')}>
                        Office 성능 검증 보고서 (PDF)
                    </External>
                    <External href={jjaiya.benchmarkSource}>벤치마크 원본 비교 문서</External>
                </section>

                {/* 연구 한계와 향후 발전 방향 */}
                <section className={styles.detailBlock}>
                    <h3 className={styles.sectionTitle}>Limitations · 연구의 한계</h3>
                    <div className={`${styles.featureGrid} ${styles.overviewCards}`}>
                        {limits.map((item) => (
                            <article key={item.title}>
                                <h4>{item.title}</h4>
                                <p>{item.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className={styles.detailBlock}>
                    <h3 className={styles.sectionTitle}>Future Work · 향후 발전 과제</h3>
                    <ul className={styles.overviewGoals}>
                        <li>동일한 데이터와 모델 조건에서 Guard 적용 유무를 비교하는 통제 실험 수행</li>
                        <li>오류 탐지율, 수정 성공률, 실행 완주율 및 비용 지표 정량화</li>
                        <li>다양한 기업과 업무 환경에서 반복 실험을 확대해 적용 범위 평가</li>
                        <li>비용과 결과 품질을 함께 고려한 조사 범위 및 토큰 사용량 최적화</li>
                    </ul>
                </section>
                <section className={styles.detailBlock}>
                    <h3 className={styles.sectionTitle}>연구 결론</h3>
                    <p className={styles.evaluationText}>
                        가상사회 실험에서 협력 의사와 실제 행동의 차이, 조직 내 정보 오류와 오류 전파를
                        관찰했습니다. 이를 바탕으로 독립 검증과 실행 복구 구조를 재무 분석 업무에 적용했습니다.
                        시스템 개선 과정에서 벤치마크 점수가 상승했으며, 낮은 토큰 상한 조건에서는 정성 점수가 낮게
                        나타났습니다. 개별 설계 요소의 효과는 추가 통제 실험이 필요합니다.
                    </p>
                </section>
            </details>
        </div>
    )
}

// Research Findings: 독립된 전체 폭의 연구 결론 영역
function ResearchFindings() {
    return (
        <section className={layout.researchFindings} aria-label="연구 결론">
            <div className={layout.sectionInner}>
                <div className={layout.findingsHeader}>
                    <span>RESEARCH FINDINGS</span>
                    <p>
                        자율사회부터 실제 재무 분석까지 이어진 연구에서, 협업 행동과 검증 구조에 관해 다음을
                        확인했습니다.
                    </p>
                </div>
                <div className={layout.findingsGrid}>
                    <article>
                        <span>자율사회 실험</span>
                        <h4>협력 의사와 실제 행동은 다릅니다.</h4>
                        <p>
                            특정 혼합 실행 사례에서 동행 제안 12건 중 10건이 성립했지만 실제 공동 채집은 1건에
                            그쳤습니다. 협력의 선언만이 아니라 수행 결과를 관찰해야 한다는 점을 확인했습니다.
                        </p>
                    </article>
                    <article>
                        <span>수직사회 실험</span>
                        <h4>역할 분리 후에도 오류는 전파됩니다.</h4>
                        <p>
                            수직사회에서 기록된 상세 오류 117건을 16개 유형으로 분류했습니다. 정보 누락, 오류
                            전파와 수정 중 반복 오류에 대응하기 위해 독립 검증과 재검증 구조를 설계했습니다.
                        </p>
                    </article>
                    <article>
                        <span>실제 업무 적용</span>
                        <h4>결과 품질과 실행 비용을 함께 평가해야 합니다.</h4>
                        <p>
                            시스템 개선 전후 핵심 평가 점수율은 25.0%에서 61.3%로 상승했습니다. 별도 공통 완주 기업
                            비교에서 토큰을 크게 줄인 조건은 정성 점수도 낮아져 품질과 비용의 절충이 필요함을
                            확인했습니다.
                        </p>
                    </article>
                </div>
                <p className={layout.findingsCaveat}>
                    ※ 여러 개선 요소가 함께 반영된 결과이며, Guard 자체의 효과를 분리하려면 동일 조건의 추가 통제
                    실험이 필요합니다.
                </p>
                {/* 연구 근거에서 최종 결론으로 연결 */}
                <div className={layout.conclusionBridge} aria-hidden="true">
                    <ChevronDown />
                    <ChevronDown />
                    <ChevronDown />
                </div>
                <div className={layout.findingsConclusion}>
                    <div className={layout.findingsConclusionCopy}>
                        <h3>
                            역할 분리를 넘어,
                            <br />
                            <em>검증·승인·복구가 가능한 AI 연구 시스템을 구현했습니다.</em>
                        </h3>
                    </div>
                </div>
                <FinalDeliverable />
            </div>
        </section>
    )
}

// Final Deliverable: 완성 시스템과 핵심 구현 기능
const deliverableFeatures = [
    {
        name: 'Deep Research',
        title: '공시 데이터에서 답변의 근거를 찾습니다.',
        description:
            'DART 공시 수치 조회와 문서 검색을 연결했습니다. 재무 데이터와 주석 등 문서 근거를 조사하고, 수집한 정보를 보고서의 근거로 활용합니다.',
    },
    {
        name: 'Agent Guard',
        title: '독립 검증으로 오류의 전파를 줄입니다.',
        description:
            '계획·수집 결과·최종 산출물을 Python 규칙 검사와 독립 LLM 검토로 검증합니다. 오류가 발견되면 수정 및 재검증으로 이어집니다.',
    },
    {
        name: 'Human-in-the-loop',
        title: '중요한 의사결정은 사람이 승인합니다.',
        description:
            '업무 수행 전 조사 계획과 최종 보고서를 사람이 확인합니다. AI의 조사·작성 과정과 사람의 검토·승인을 구분해 업무 흐름을 통제합니다.',
    },
    {
        name: 'Execution Recovery',
        title: '중단된 업무를 처음부터 다시 하지 않습니다.',
        description:
            '체크포인트에 실행 상태와 이벤트를 저장합니다. 장애 발생 후 완료된 업무와 승인 상태를 유지하고, 중단 지점에서 실행을 재개합니다.',
    },
]

function FinalDeliverable() {
    return (
        <div className={layout.deliverableGrid} role="group" aria-label="완성한 AI 연구 시스템의 핵심 기능">
            <article className={layout.deliverableCard + ' ' + layout.deliverableMainCard}>
                <div className={layout.deliverableVisual}>
                    <img
                        src={import.meta.env.BASE_URL + 'images/JJAIYA/slide03.png'}
                        alt="실제 구현 화면의 에이전트 조직도와 상태, 이벤트 실행 기록"
                        loading="lazy"
                        decoding="async"
                    />
                </div>
                <div className={layout.deliverableCopy}>
                    <div className={layout.deliverableTags}>
                        <span>Multi-Agent</span>
                        <span>Visualization</span>
                    </div>
                    <h4>역할별 협업과 실행 과정을 한눈에 확인합니다.</h4>
                    <p>
                        계획·재무 조사·문서 조사·독립 검증·보고서 작성을 역할별로 분리했습니다. 에이전트 상태와
                        업무 로그, 검증 결과를 시각화해 실행 과정을 추적할 수 있습니다.
                    </p>
                </div>
            </article>

            {deliverableFeatures.map((feature) => (
                <article key={feature.name} className={layout.deliverableCard}>
                    <div className={layout.deliverableCopy}>
                        <div className={layout.deliverableTags}>
                            <span>{feature.name}</span>
                        </div>
                        <h4>{feature.title}</h4>
                        <p>{feature.description}</p>
                    </div>
                </article>
            ))}
        </div>
    )
}

// Resources: 프로젝트 코드, 최종 발표자료 및 시연 영상
function Resources() {
    const resources = [
        {
            title: 'GitHub Repository',
            description: '프로젝트 전체 소스코드 및 개발 문서',
            icon: CodeXml,
            href: jjaiya.repository,
            action: 'GitHub 보기',
        },
        {
            title: '최종 발표자료',
            description: '연구 과정 및 실험 결과를 정리한 발표 PDF',
            icon: FileText,
            href: jjaiya.presentationPdf,
            action: 'PPT 보기',
        },
        {
            title: '자율사회 실험 분석 보고서',
            description: '실험 조건과 모델별 관찰 지표, 협력 행동 사례',
            icon: FileText,
            href: reportPdf('JJAIYA_01_자율사회_실험분석.pdf'),
            action: 'PDF 보기',
        },
        {
            title: '수직사회 실험 및 오류 분석 보고서',
            description: '리더·반장 비교, 상세 오류 사례 분류 및 검증 통계',
            icon: FileText,
            href: reportPdf('JJAIYA_02_수직사회_오류분석.pdf'),
            action: 'PDF 보기',
        },
        {
            title: 'Office 성능 검증 보고서',
            description: '벤치마크, 공시 원문 검증 및 비용과 품질 비교',
            icon: FileText,
            href: reportPdf('JJAIYA_03_Office_성능검증.pdf'),
            action: 'PDF 보기',
        },
    ]

    return (
        <>
            <section className={styles.detailBlock}>
                <h3 className={styles.sectionTitle}>프로젝트 자료</h3>
                <div className={styles.resources}>
                    {resources.map(({ title, description, icon: Icon, href, action }) => (
                        <article key={title}>
                            <Icon aria-hidden="true" />
                            <div>
                                <h4>{title}</h4>
                                <p>{description}</p>
                            </div>
                            <External href={href!}>{action}</External>
                        </article>
                    ))}
                </div>
            </section>
        </>
    )
}

// 상세 목차와 기존 딥 링크에서 해당 단락으로 이동합니다.
function scrollToSection(id: SectionId) {
    scrollToId(`detail-${id}`)
}

export default function JJAIYADetail() {
    const [params] = useSearchParams()
    const requestedCase = params.get('case')
    const requestedTab = params.get('tab')
    // 기존 주요 구현 링크는 개인 기여도로 연결
    const requestedSection = requestedTab === 'implementation' ? 'my-contribution' : requestedTab
    const project = projects.find((item) => item.id === 'jjaiya')!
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

    // Keep old direct links such as ?tab=resources working without a tab UI.
    useEffect(() => {
        if (requestedCase && ['guard', 'resume', 'logs'].includes(requestedCase)) {
            const frame = window.requestAnimationFrame(() =>
                document.getElementById('case-' + requestedCase)?.scrollIntoView({ block: 'start' }),
            )
            return () => window.cancelAnimationFrame(frame)
        }
        const section = sections.find((item) => item.id === requestedSection)
        if (!section) return
        const frame = window.requestAnimationFrame(() => scrollToSection(section.id))
        return () => window.cancelAnimationFrame(frame)
    }, [requestedSection, requestedCase])

    return (
        <article className={`${styles.page} ${theme.theme} ${layout.detailPage}`}>
            <div className={styles.hero}>
                <div className={`${styles.heroInner} w1600`}>
                    <Link to="/" state={{ scrollTo: 'jjaiya' }} className={styles.back}>
                        ← Projects
                    </Link>

                    <div className={styles.heroContent}>
                        <div>
                            <p className={styles.category}>AI AGENT / LLM</p>
                            <h1>
                                JJAIYA
                                <small>SAI Research Office</small>
                            </h1>
                            <p>
                                AI 에이전트의 모델 조합과 협업 구조에 따른 정보 전달 및 판단 오류를 분석하고,
                                신뢰할 수 있는 협업 방식과 독립 검증 체계를 연구한 멀티 에이전트 시스템 프로젝트
                            </p>
                            <div className={styles.actions}>
                                <External href={jjaiya.repository}>GitHub</External>
                                <button type="button" onClick={() => scrollToSection('resources')}>
                                    발표자료 · 관련 문서
                                    <ArrowUpRight />
                                </button>
                            </div>
                        </div>
                        <img src={jjaiya.logo} alt="JJAIYA 프로젝트 로고" />
                    </div>

                    {/* 프로젝트 정보 및 주요 개인 기여 */}
                    <div className={styles.meta}>
                        <div>
                            <small>Period</small>
                            <strong>{project.period}</strong>
                        </div>
                        <div>
                            <small>Team</small>
                            <strong>6인 팀 프로젝트</strong>
                        </div>
                        <div>
                            <small>Role</small>
                            <strong>팀장 · AI 시스템 개선 · 데이터 처리 · 프론트엔드</strong>
                            <ul className={styles.heroContributions}>
                                <li>체크포인트 기반 실행 상태 저장·장애 복구 및 재개 API 구현</li>
                                <li>AI Agent Guard 설계 및 검증·재검증 흐름을 Office 업무 구조에 통합</li>
                                <li>실험 실행 로그 분석과 결과 시트 자동 연동을 통한 실험 결과 관리</li>
                            </ul>
                        </div>
                    </div>

                    {/* 핵심 연구 성과 */}
                    <div className={styles.heroResults}>
                        <article>
                            <h3>상세 오류 분석</h3>
                            <strong>117건</strong>
                            <p>수직사회 실험에서 기록된 오류 사례</p>
                        </article>
                        <article>
                            <h3>오류 유형 분류</h3>
                            <strong>16개</strong>
                            <p>협업 과정의 오류 유형 도출</p>
                        </article>
                        <article>
                            <h3>핵심 평가 항목 점수율 상승</h3>
                            <strong>+36.3%p</strong>
                            <p>초기 25.0% → 개선 2차 61.3%</p>
                        </article>
                    </div>
                    <p className={styles.heroResultNote}>※ 핵심 요구사항 충족도를 평가한 벤치마크 점수입니다.</p>
                </div>
            </div>

            <nav className={`${theme.sectionNav} ${layout.sectionNav}`} aria-label="상세 페이지 목차">
                {sections.map((section) => (
                    <button key={section.id} type="button" onClick={() => scrollToSection(section.id)}>
                        {section.label.split(' · ')[1]}
                    </button>
                ))}
            </nav>
            <div className={styles.document}>
                {sections.map((section) => {
                    const Content = panels[section.id]

                    return (
                        <section
                            key={section.id}
                            id={`detail-${section.id}`}
                            className={`${styles.documentSection} ${layout.contentSection} ${sectionLayout[section.id] ?? ''}`}
                            aria-labelledby={`heading-${section.id}`}
                        >
                            <div className={`w1600 ${layout.sectionInner}`} data-section={section.id}>
                                <h2 id={`heading-${section.id}`} className={layout.sectionHeading}>
                                    {section.id !== 'resources' && (
                                        <span className={layout.sectionNumber}>
                                            {String(sections.indexOf(section) + 1).padStart(2, '0')}
                                        </span>
                                    )}
                                    <span className={`${theme.sectionEnglish} ${layout.sectionEnglish}`}>
                                        {section.label.split(' · ')[0]}
                                    </span>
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
