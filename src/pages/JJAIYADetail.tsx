import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, FileText, CodeXml, Play } from 'lucide-react'
import { jjaiya } from '../data/jjaiya'
import { projects } from '../data/projects'
import JJAIYADemoSlider from './JJAIYADemoSlider'
import styles from './JJAIYADetail.module.css'

const sections = [
    { id: 'overview', label: 'Overview · 연구 개요' },
    { id: 'research', label: 'Research · 연구 과정' },
    { id: 'architecture', label: 'Architecture · 시스템 설계' },
    { id: 'my-contribution', label: 'My Contribution · 개인 기여도' },
    { id: 'troubleshooting', label: 'Troubleshooting · 문제 해결' },
    { id: 'evaluation', label: 'Evaluation · 연구 결과 및 한계' },
    { id: 'resources', label: 'Resources · 관련 자료' },
] as const
type SectionId = (typeof sections)[number]['id']

function External({ href, children }: { href: string; children: React.ReactNode }) {
    return <a className={styles.external} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight aria-hidden="true" /></a>
}

// 상세 Overview: 연구 배경, 목적, 핵심 질문 및 개발 환경
function Overview() {
    const stack = projects.find(item => item.id === 'jjaiya')?.stack ?? []

    return (
        <>
            {/* 연구를 시작한 배경과 핵심 주제 */}
            <div className={styles.lead}>
                <h3>개별 AI의 성능이 곧 협업 시스템의 신뢰성을 보장할까?</h3>
                <p>여러 AI 에이전트가 역할을 나누고 정보를 교환하더라도, 개별 에이전트의 높은 성능이 조직 전체의 정확성과 안정성을 보장하는 것은 아닙니다. JJAIYA는 이러한 협업 과정에서 발생하는 문제를 관찰하고, 신뢰할 수 있는 결과를 만들기 위한 시스템 구조를 연구한 프로젝트입니다.</p>
            </div>

            {/* 연구 배경과 목적 */}
            <div className={`${styles.twoCol} ${styles.overviewCards}`}>
                <article>
                    <h3>연구 배경</h3>
                    <p>멀티 에이전트는 복잡한 업무를 역할별로 나누어 수행할 수 있지만, 에이전트 간 정보 전달과 의사결정 과정에서 오류가 발생하거나 다음 단계로 전파될 수 있습니다. 이러한 문제를 확인하기 위해 제한된 자원과 공동 목표를 가진 가상사회를 실험 환경으로 구성했습니다.</p>
                </article>
                <article>
                    <h3>연구 목적</h3>
                    <p>자율사회와 수직사회에서 나타나는 협업의 특성과 오류를 분석하고, 이를 바탕으로 독립 검증, 오류 대응, 사람의 승인 절차를 포함한 시스템을 설계했습니다. 이후 실제 업무 시나리오에 적용해 신뢰성 개선 가능성과 한계를 평가하는 것을 목표로 했습니다.</p>
                </article>
            </div>

            {/* 연구에서 확인하고자 한 세 가지 질문 */}
            <h3 className={styles.sectionTitle}>Research Questions · 핵심 연구 질문</h3>
            <div className={`${styles.featureGrid} ${styles.overviewCards}`}>
                <article>
                    <h3>자율적 협력</h3>
                    <p>AI 에이전트의 자발적인 협력 의사는 실제 공동 행동으로 이어지는가?</p>
                </article>
                <article>
                    <h3>조직의 신뢰성</h3>
                    <p>계층적 조직에서 정보 전달과 의사결정 과정의 오류는 어떻게 발생하고 전파되는가?</p>
                </article>
                <article>
                    <h3>검증 및 오류 대응</h3>
                    <p>독립적인 검증과 재검증을 통해 협업 과정에서 발생한 오류를 발견하고 개선할 수 있는가?</p>
                </article>
            </div>

            {/* 프로젝트의 기술 스택 */}
            <h3 className={styles.sectionTitle}>Tech Stack · 개발 환경</h3>
            <div className={styles.overviewStack}>
                {stack.map(tech => <span key={tech}>{tech}</span>)}
            </div>

            {/* Office 구현 화면 슬라이드: 실제 이미지로 순차 교체 예정 */}
            <JJAIYADemoSlider slides={[
                { src: jjaiya.screenshot, caption: 'SAI Research Office · 구현 화면 1' },
                { src: jjaiya.screenshot, caption: 'SAI Research Office · 구현 화면 2' },
                { src: jjaiya.screenshot, caption: 'SAI Research Office · 구현 화면 3' },
                { src: jjaiya.screenshot, caption: 'SAI Research Office · 구현 화면 4' },
                { src: jjaiya.screenshot, caption: 'SAI Research Office · 구현 화면 5' },
                { src: jjaiya.screenshot, caption: 'SAI Research Office · 구현 화면 6' },
            ]} />
        </>
    )
}
// Research: 가상사회 실험부터 실제 업무 적용까지의 연구 과정
function Research() {
    const stages = [
        {
            title: 'Autonomous Society · 자율사회 실험',
            question: '자발적인 협력은 실제 공동 행동으로 이어지는가?',
            description: '제한된 자원과 생존 목표를 가진 가상의 무인도 환경인 SAI World를 구성했습니다. 에이전트가 환경 규칙 내에서 스스로 행동을 결정하고 다른 에이전트와 협력하거나 경쟁하도록 설계했습니다.',
            methodLabel: '실험 설계',
            methods: [
                '단일 LLM 및 이기종 LLM 조합 구성',
                '자원 및 시설 이용 제한 조건 설정',
                '협력, 거래, 협상 및 자원 분배 행동 관찰',
                '이전 실행의 기억을 활용한 회귀 실험',
            ],
            finding: '특정 혼합 모델 실행에서 동행 제안 12건 중 10건이 성립했지만 실제 공동 채집은 1건이었습니다. 협력 의사와 집단 형성이 공동 행동을 보장하지는 않는다는 점을 관찰했습니다.',
            link: jjaiya.repository + '/tree/main/ai_world',
            linkLabel: 'SAI World 연구 코드',
        },
        {
            title: 'Hierarchical Society · 수직사회 실험',
            question: '역할과 위계를 부여하면 조직의 협업은 안정적으로 이루어지는가?',
            description: '리더 1명, 반장 4명, 일꾼 8명으로 구성된 계층적 조직을 구축하고 최대 60턴 동안 계획, 업무 지시, 보고 및 취합 과정을 관찰했습니다.',
            methodLabel: '실험 설계',
            methods: [
                '리더·반장·일꾼의 역할 및 권한 분리',
                '리더 모델 교차 비교 36회(4종 × 9회)',
                '리더를 고정한 반장 모델 교차 비교 9회(3종 × 3회)',
                '조직 운영 기간, 생존율, 목표 달성 및 오류 분석',
            ],
            finding: '역할을 분리해도 보고 과정에서 정보 누락과 왜곡, 잘못된 판단, 오류 전파가 발생했습니다. 조직 구조만으로 협업의 신뢰성을 보장하기는 어려웠습니다.',
        },
        {
            title: 'Error Analysis · 오류 분석',
            question: '협업 과정에서 발생한 오류는 어떻게 발견하고 대응할 수 있는가?',
            description: '수직사회에서 기록된 117건의 상세 오류 사례를 16개 유형으로 분류하고, 발생 원인과 전파 및 수정 과정의 문제를 분석했습니다.',
            methodLabel: '핵심 문제',
            methods: [
                '정보 무결성 — 보고 및 취합 과정에서 정보 누락·왜곡 발생',
                '판단의 타당성 — 규칙 검증을 통과했음에도 자원 부족 발생',
                '오류 전파 — 이전 단계의 잘못된 정보가 후속 업무에 영향',
                '오류 복구 — 수정 과정에서 신규 오류가 발생하거나 오류가 반복됨',
            ],
            finding: '업무 수행과 검증의 분리, 공통 근거 활용, 수정 결과의 재검증이 필요하다는 설계 방향을 도출했습니다.',
        },
        {
            title: 'Research Application · 연구 결과 적용',
            question: '가상사회에서 발견한 문제에 실제 업무 환경에서도 대응할 수 있는가?',
            description: '가상사회 실험에서 발견한 문제를 실제 업무 구조에 연결하고 SAI Research Office를 구현했습니다. 수치와 원문 근거를 대조할 수 있는 재무 분석을 검증 시나리오로 선정했습니다.',
            methodLabel: '시스템 적용',
            methods: [
                '자원 배분 및 의사결정 → 조사 계획과 업무 분담',
                '정보 누락 및 왜곡 → 공통 근거 기반 데이터 공유',
                '규칙 위반 및 판단 오류 → Hybrid Agent Guard',
                '오류 전파 및 복구 → 오류 대응과 재검증',
                '목표 달성 확인 → Human-in-the-Loop 승인',
            ],
            finding: '연구에서 도출한 검증 체계를 실제 업무에 적용하고, 정확성·근거·실행 비용 및 남아 있는 오류를 평가하는 구조를 마련했습니다.',
            link: jjaiya.repository,
            linkLabel: 'SAI Research Office 구현 코드',
        },
    ]

    return (
        <>
            {/* 연구 과정 소개 */}
            <div className={styles.lead}>
                <h3>가상사회에서 발견한 문제를 실제 업무 환경으로</h3>
                <p>초기 기업 공시 검색 연구에서 출발해 AI 에이전트의 협업 과정과 정보 전달 문제를 관찰했습니다. 실험 결과를 바탕으로 검증 체계를 설계하고 실제 업무 환경에 적용해 신뢰성 개선 가능성을 연구했습니다.</p>
                {/* <External href="https://github.com/moon-light-6/JaemuJepyoEYA">초기 Deep Research 연구 코드</External> */}
            </div>

            {/* 연구 단계별 실험 설계와 주요 발견 */}
            <div className={`${styles.timeline} ${styles.researchTimeline}`}>
                {stages.map((stage, index) => (
                    <article key={stage.title}>
                        <span className={styles.stageNumber}>{String(index + 1).padStart(2, '0')}</span>
                        <div className={styles.researchStage}>
                            <h3>{stage.title}</h3>
                            <p className={styles.researchQuestion}>{stage.question}</p>
                            <p>{stage.description}</p>

                            <h4>{stage.methodLabel}</h4>
                            <ul className={styles.researchMethods}>
                                {stage.methods.map(method => <li key={method}>{method}</li>)}
                            </ul>

                            <div className={styles.researchFinding}>
                                <h4>주요 발견 및 인사이트</h4>
                                <p>{stage.finding}</p>
                            </div>

                            {stage.link && (
                                <External href={stage.link}>{stage.linkLabel}</External>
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

    const phases = [
        {
            title: '계획',
            steps: [
                { label: '사용자 요청', type: 'task' },
                { label: '조사 계획 수립', type: 'task' },
                { label: 'Guard 1', type: 'guard' },
                { label: '계획 승인', type: 'approval' },
            ],
        },
        {
            title: '조사',
            steps: [
                { label: '재무·문서 조사', type: 'task' },
                { label: 'Guard 2', type: 'guard' },
                { label: '중간 회의·보완 판단', type: 'task' },
            ],
        },
        {
            title: '보고서',
            steps: [
                { label: '보고서 작성', type: 'task' },
                { label: 'Guard 3', type: 'guard' },
                { label: '최종 승인', type: 'approval' },
            ],
        },
    ]

    return (
        <div className={styles.architecture}>
            {/* 연구 결과를 반영한 시스템 구조 */}
            <div className={styles.lead}>
                <h3>사람의 승인과 역할 기반 독립 검증</h3>
                <p>다섯 AI 에이전트가 역할을 나누어 업무를 수행하고, Python과 독립 검증 에이전트의 검사 결과를 사람이 확인할 수 있도록 구성했습니다. 공통 근거와 실행 기록을 통해 협업 과정의 추적 가능성을 확보하는 구조입니다.</p>
            </div>

            {/* 사람 총괄과 AI 에이전트의 역할 */}
            <h3 className={styles.sectionTitle}>Agent Organization · 에이전트 조직 구조</h3>
            <div className={styles.org}>
                <div className={styles.orgLeader}>A · 사람 총괄</div>
                <p className={styles.architectureApproval}>업무 요청, 조사 계획 및 최종 결과 승인</p>
                <div className={styles.orgAgents}>
                    {agents.map(agent => (
                        <div key={agent.id}>
                            <b>{agent.id} · {agent.name}</b>
                            <p>{agent.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* 업무 순서에 따른 Guard 개입 지점 */}
            <h3 className={styles.sectionTitle}>Workflow · 단계별 검증 흐름</h3>
            <p className={styles.architectureNote}>수직사회에서 관찰한 정보 오류가 후속 업무로 전파되는 문제에 대응하기 위해 계획, 조사, 보고서 작성 단계에 각각 검증 지점을 배치했습니다.</p>
            <ol className={styles.architectureFlow}>
                {phases.map(phase => (
                    <li key={phase.title}>
                        <h4>{phase.title}</h4>
                        <ol className={styles.architectureSteps} aria-label={`${phase.title} 단계별 업무 순서`}>
                            {phase.steps.map(step => (
                                <li
                                    key={step.label}
                                    className={step.type === 'guard' ? styles.flowGuard : step.type === 'approval' ? styles.flowApproval : undefined}
                                >
                                    {step.label}
                                </li>
                            ))}
                        </ol>
                    </li>
                ))}
            </ol>
            <p className={styles.architectureNote}>Guard에서 차단 오류가 확인되면 수정과 재검증을 거치며, 해결되지 않은 경우 다음 단계로 진행하지 않습니다.</p>

            {/* Guard의 두 가지 검증 방식 */}
            <h3 className={styles.sectionTitle}>Hybrid Agent Guard · 독립 검증 체계</h3>
            <div className={styles.twoCol}>
                <article>
                    <h3>Python · 규칙 및 수치 검증</h3>
                    <p>형식과 권한, 수치 계산 및 출처 연결 등 명확한 기준에 따라 검사합니다. 차단 오류가 확인되면 다음 업무로 진행하기 전에 수정 및 재검증을 수행합니다.</p>
                </article>
                <article>
                    <h3>LLM · 의미 및 맥락 검토</h3>
                    <p>독립 검증 에이전트가 요구사항 충족 여부와 근거의 일관성 등 의미적 문제를 검토합니다. LLM의 지적은 경고로 남겨 사람이 판단하도록 구성했습니다.</p>
                </article>
            </div>
            <p className={styles.architectureNote}>차단 이슈와 비차단 경고를 구분하며, 보고서 보완 요청 후 수정 결과를 다시 검증합니다. 차단 오류가 해결되지 않으면 실행을 중단하고 기록을 남깁니다.</p>

            <External href={jjaiya.repository + '/blob/main/docs/README_dev.md'}>개발 상세 문서</External>
        </div>
    )
}
// My Contribution: 직접 구현과 공동 개선 구분
function MyContribution() {
    const groups = [
        {
            title: '직접 구현',
            rows: [
                { label: '실행 상태 저장', description: 'SQLite 트랜잭션으로 실행 상태와 이벤트를 함께 저장' },
                { label: '실행 복구', description: '장애 재시도, 중단 지점 재개 API 및 웹 연동' },
                { label: 'Office UI', description: '실행 상태, Guard 결과 및 승인 과정 시각화' },
                { label: '보고서 PDF', description: '보고서 PDF 변환 API 및 다운로드 기능 구현' },
            ],
        },
        {
            title: '공동 개선 및 통합',
            rows: [
                { label: '조사 결과 병합', description: '질문별 조사 라운드의 이전 설명과 인용 근거 보존' },
                { label: '조사 범위 제어', description: '주제별 질문 수 및 마지막 라운드 조사 상한 설정' },
                { label: 'XML 청킹', description: '표의 행·열 구조, 헤더 및 단위 정보 보존' },
                { label: '검색 및 통합', description: '인접 청크 검색과 근거 공유 개선 및 통합 브랜치 반영' },
            ],
        },
    ]

    return (
        <>
            {/* 직접 구현 및 공동 개선 */}
            <div className={styles.contributionGrid}>
                {groups.map(group => (
                    <section key={group.title} className={styles.contributionGroup}>
                        <h3>{group.title}</h3>
                        <dl>
                            {group.rows.map(row => (
                                <div key={row.label}>
                                    <dt>{row.label}</dt>
                                    <dd>{row.description}</dd>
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
            problem: '추가 조사 결과를 병합하는 과정에서 이전 라운드의 설명과 인용이 누락될 수 있었습니다.',
            solution: '질문별 결과를 병합하고 기존 설명과 출처를 유지하도록 개선했습니다.',
            verification: '라운드 간 설명·인용 보존 및 재조사 질문 선택 테스트를 추가했습니다.',
        },
        {
            title: 'XML 표의 문맥 손실',
            problem: '문서 청킹 시 표의 헤더·단위·구간 정보와 수치의 연결이 끊길 수 있었습니다.',
            solution: '표 구조를 보존하는 행 단위 청킹과 같은 표 내 인접 청크 검색을 적용했습니다.',
            verification: '합성 공시로 표 헤더·단위·원문 행 보존을 검증하는 테스트를 추가했습니다.',
        },
        {
            title: '실행 중단 후 업무 반복',
            problem: '장시간 조사 중 서버 장애가 발생하면 완료된 업무를 다시 수행할 위험이 있었습니다.',
            solution: '실행 상태와 이벤트를 SQLite에 함께 저장하고 체크포인트에서 재개하도록 구현했습니다.',
            verification: '상태·이벤트의 원자적 저장과 서버 재시작 후 복구를 모의 테스트로 검증하도록 구성했습니다.',
        },
    ]

    return (
        <div className={styles.troubleshootingList}>
            {/* 왼쪽 문제 제목과 오른쪽 해결 과정 */}
            {cases.map(item => (
                <article key={item.title} className={styles.troubleshootingCase}>
                    <h3>{item.title}</h3>
                    <dl>
                        <div>
                            <dt>문제</dt>
                            <dd>{item.problem}</dd>
                        </div>
                        <div>
                            <dt>해결</dt>
                            <dd>{item.solution}</dd>
                        </div>
                        <div className={styles.troubleshootingResult}>
                            <dt>검증</dt>
                            <dd>{item.verification}</dd>
                        </div>
                    </dl>
                </article>
            ))}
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
        { title: '성능 검증의 범위', description: '문항 수와 반복 실행 횟수가 제한되어 작은 점수 차이만으로 모델의 우열을 판단하기 어렵습니다.' },
        { title: '잔여 오류 가능성', description: 'Guard를 통과해도 모든 오류가 제거되었다고 보장할 수 없으며 최종 검토가 필요합니다.' },
        { title: '원천 데이터 의존성', description: '원본 데이터의 누락이나 오류는 이를 바탕으로 한 분석 및 검증 결과에도 영향을 줍니다.' },
    ]

    return (
        <div className={styles.evaluation}>
            {/* 초기 버전과 개선 버전의 산출물 비교 */}
            <div className={styles.lead}>
                <h3>개별 AI의 성능뿐 아니라 협업과 검증 구조가 중요합니다.</h3>
                <p>가상사회에서 발견한 협업의 한계를 실제 업무에 적용하고, 보고서 비교와 벤치마크를 통해 개선 가능성과 남아 있는 한계를 확인했습니다.</p>
            </div>

            <h3 className={styles.sectionTitle}>Benchmark · 초기 및 개선 시스템 비교</h3>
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
                        {reportScores.map(row => (
                            <tr key={row.name}>
                                <th scope="row">{row.name}</th>
                                <td>{row.primary}/62 ({(row.primary / 62 * 100).toFixed(1)}%)</td>
                                <td>{row.total}/78 ({(row.total / 78 * 100).toFixed(1)}%)</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className={styles.evaluationNote}>개선 버전 2차에서 핵심 항목은 25.0%에서 61.3%로, 보조 포함 항목은 25.6%에서 56.4%로 상승했습니다. 시스템 전체 개선 전후의 비교이며 Guard 단독 효과를 의미하지 않습니다. (최종 발표자료 30p)</p>

            {/* 공시 원문과 보고서 비교 사례 */}
            <div className={styles.evaluationExample}>
                <h3>공시 원문 검증 사례</h3>
                <p><strong>매출액 증감률 4.69% → −4.69%</strong></p>
                <p>전기 대비 매출 감소를 나타내는 음수 부호를 원문 수치와 비교하여 바로잡은 사례를 확인했습니다. (최종 발표자료 29p)</p>
            </div>

            {/* 별도의 토큰 상한 및 코드 조건 비교 */}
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
                        {jjaiya.benchmarkRows.map(row => (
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
            <p className={styles.evaluationNote}>세 조건을 모두 완주한 동일 기업 7곳의 비교입니다. 병합 이전 대비 80만 상한 조건에서 토큰 사용량은 87.5% 감소했지만, 정성 점수는 27.5점에서 15.5점으로 하락했습니다. 코드와 토큰 상한이 함께 달라진 비교입니다.</p>
            <p className={styles.evaluationNote}>토큰 절감률: (2,880만 − 360만) ÷ 2,880만 × 100 = 87.5%. 전체 17개 기업의 80만 상한 조건에서는 13개 기업이 완주하고 4개 기업이 중단됐으며, 정성 점수는 AI 채점에 따른 오차가 있습니다.</p>
            <External href={jjaiya.benchmarkSource}>벤치마크 원본 비교 문서</External>

            {/* 연구 한계와 향후 발전 방향 */}
            <h3 className={styles.sectionTitle}>Limitations · 연구의 한계</h3>
            <div className={`${styles.featureGrid} ${styles.overviewCards}`}>
                {limits.map(item => (
                    <article key={item.title}>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                    </article>
                ))}
            </div>

            <h3 className={styles.sectionTitle}>Future Work · 향후 발전 과제</h3>
            <p className={styles.evaluationText}>다양한 데이터와 업무 환경에서 반복 실험을 확대하고, 동일 조건에서 Guard 적용 유무를 비교하여 오류 탐지율, 수정 성공률, 완주율 및 실행 비용을 정량적으로 평가할 필요가 있습니다.</p>
        </div>
    )
}

// Resources: 프로젝트 코드, 최종 발표자료 및 시연 영상
function Resources() {
    const resources = [
        { title: 'GitHub Repository', description: '프로젝트 전체 소스코드 및 개발 문서', icon: CodeXml, href: jjaiya.repository, action: 'GitHub 보기' },
        { title: '최종 발표자료', description: '연구 과정 및 실험 결과를 정리한 발표 PDF', icon: FileText, href: jjaiya.presentationPdf, action: 'PDF 보기' },
        { title: '시연 영상', description: 'SAI Research Office 실제 업무 수행 화면', icon: Play, href: jjaiya.demoVideo, action: '영상 보기' },
    ]

    return (
        <div className={styles.resources}>
            {/* 자료 링크가 준비된 경우에만 이동 버튼 표시 */}
            {resources.map(({ title, description, icon: Icon, href, action }) => (
                <article key={title}>
                    <Icon aria-hidden="true" />
                    <div>
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </div>
                    {href ? (
                        <External href={href}>{action}</External>
                    ) : (
                        <span className={styles.resourcePending}>연결 예정</span>
                    )}
                </article>
            ))}
        </div>
    )
}

function scrollToSection(id: SectionId) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('detail-' + id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

export default function JJAIYADetail() {
    const [params] = useSearchParams()
    const requestedTab = params.get('tab')
    // 기존 주요 구현 링크는 개인 기여도로 연결
    const requestedSection = requestedTab === 'implementation' ? 'my-contribution' : requestedTab
    const project = projects.find(item => item.id === 'jjaiya')!
    const panels = { overview: Overview, research: Research, architecture: Architecture, 'my-contribution': MyContribution, troubleshooting: Troubleshooting, evaluation: Evaluation, resources: Resources }

    // Keep old direct links such as ?tab=resources working without a tab UI.
    useEffect(() => {
        const section = sections.find(item => item.id === requestedSection)
        if (!section) return
        const frame = window.requestAnimationFrame(() => scrollToSection(section.id))
        return () => window.cancelAnimationFrame(frame)
    }, [requestedSection])

    return <article className={styles.page}>
        <div className={styles.hero}>
            <div className={styles.heroInner}>
                <Link to="/" state={{ scrollTo: 'jjaiya' }} className={styles.back}>← Projects</Link>
                <div className={styles.heroContent}><div><p className={styles.category}>AI AGENT / LLM</p><h1>JJAIYA<small>SAI Research Office</small></h1><p>{project.subtitle}</p><div className={styles.actions}><External href={jjaiya.repository}>GitHub</External><button type="button" onClick={() => scrollToSection('resources')}>발표자료 · 관련 문서 <ArrowUpRight /></button></div></div><img src={jjaiya.logo} alt="JJAIYA 프로젝트 로고" /></div>
                <div className={styles.meta}><div><small>Period</small><strong>{project.period}</strong></div><div><small>Team</small><strong>6인 팀 프로젝트</strong></div><div><small>Role</small><strong>{project.role}</strong></div></div>
            </div>
        </div>
        <div className={styles.document}>
            {sections.map(section => {
                const Content = panels[section.id]
                return <section key={section.id} id={'detail-' + section.id} className={styles.documentSection} aria-labelledby={'heading-' + section.id}>
                    <h2 id={'heading-' + section.id} className={styles.detailTitle}>{section.label}</h2>
                    <Content />
                </section>
            })}
        </div>
    </article>
}
