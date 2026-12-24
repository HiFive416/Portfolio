import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, CodeXml, FileText } from 'lucide-react'
import { forMate } from '../data/forMate'
import {
    researchStages,
    modelComparisons,
    contributionDetails,
    troubleshootingCases,
} from '../data/forMateMatchedContent'
import ForMateMatchedSlider from './ForMateMatchedSlider'
import styles from '../styles/ProjectDetailShared.module.css'
import theme from './ForMateTheme.module.css'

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

function External({ href, children }: { href: string, children: React.ReactNode }) {
    return <a className={styles.external} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight aria-hidden="true" /></a>
}

function scrollToSection(id: SectionId) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('detail-' + id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

function DataTable({ headings, rows }: { headings: string[], rows: string[][] }) {
    return (
        <div className={styles.researchTableWrap}>
            <table className={styles.researchTable}>
                <thead><tr>{headings.map(heading => <th scope="col" key={heading}>{heading}</th>)}</tr></thead>
                <tbody>{rows.map(row => (
                    <tr key={row[0]}><th scope="row">{row[0]}</th>{row.slice(1).map((cell, i) => <td key={i}>{cell}</td>)}</tr>
                ))}</tbody>
            </table>
        </div>
    )
}

function Overview() {
    const goals = [
        '동일 품종 안에서 개체별 시각 특징을 구분하는 방법 검토',
        '보호소 사진과 방해 후보를 포함한 검색 성능 평가',
        '여러 사진과 데이터 출처를 고려한 후보 순위 구성',
        '실종·발견 공고, 후보 비교와 알림을 연결하는 서비스 구현',
    ]
    const questions = [
        ['개체 구분', '품종과 외형이 비슷한 동물 중 같은 개체를 찾을 수 있는가?'],
        ['평가 조건', '후보 규모와 촬영 환경이 달라져도 검색 성능을 유지하는가?'],
        ['후보 제공', '사진별 검색 결과와 중복 후보를 어떻게 정리할 것인가?'],
    ]
    return (
        <>
            <div className={`${styles.lead} ${styles.overviewIntro}`}>
                <h3>사진이 달라져도 같은 동물을 찾을 수 있을까?</h3>
                <p>실종동물 검색에서는 품종과 색상이 비슷한 후보가 많고, 같은 동물도 촬영 각도와 털 상태에 따라 다르게 보입니다. 공고의 텍스트 정보와 함께 이미지 특징을 활용할 방법을 연구했습니다.</p>
                <p>For Mate는 실종 공고와 발견·구조동물 사진을 비교해 동일 개체일 가능성이 있는 후보를 제시합니다. 팀은 개체 재식별 모델과 평가 조건을 비교했고, 저는 공고·매칭 화면과 발견 제보 매칭 및 후보 후처리 서버 로직을 구현했습니다.</p>
            </div>
            <div className={`${styles.featureGrid} ${styles.overviewCards}`}>
                {[
                    ['01. 개체 재식별', '사진 속 동물의 개체별 특징을 추출해 유사 후보를 검색', 'Animal Re-ID'],
                    ['02. 모델·평가 실험', '후보 모델과 보호소 검색 조건을 비교해 운영 구조 검토', 'Team Research'],
                    ['03. 서비스 연결', '공고 등록부터 매칭 후보 비교와 알림까지 연결', 'For Mate'],
                ].map(([title, text, tag]) => (
                    <article key={title}>
                        <h3>{title}</h3>
                        <p>{text}</p>
                        <small className={styles.overviewCardSubLabel}>{tag}</small>
                    </article>
                ))}
            </div>
            <section className={styles.detailBlock}>
                <h3 className={styles.sectionTitle}>연구 목표</h3>
                <ul className={styles.overviewGoals}>{goals.map(goal => <li key={goal}>{goal}</li>)}</ul>
            </section>
            <section className={styles.detailBlock}>
                <h3 className={styles.sectionTitle}>Research Questions · 핵심 연구 질문</h3>
                <div className={`${styles.featureGrid} ${styles.overviewCards}`}>
                    {questions.map(([title, text]) => <article key={title}>
                        <h4>{title}</h4>
                        <p>{text}</p>
                    </article>)}
                </div>
            </section>
            <section className={styles.detailBlock}>
                <h3 className={styles.sectionTitle}>Tech Stack · 개발 환경</h3>
                <div className={styles.overviewStackGroups}>
                    {[
                        ['Frontend', ['React', 'Vite', 'React Router']],
                        ['Backend & API', ['Node.js', 'Express', 'FastAPI']],
                        ['Database & Storage', ['PostgreSQL', 'pgvector', 'Cloudflare R2']],
                        ['Computer Vision', ['Python', 'PyTorch', 'DINOv2', 'RT-DETR']],
                    ].map(([title, techs]) => <div key={String(title)}>
                        <h4>{title}</h4>
                        <div className={styles.overviewStack}>{(techs as string[]).map(tech => <span key={tech}>{tech}</span>)}</div>
                    </div>)}
                </div>
            </section>
            <section className={styles.detailBlock}>
                <h3 className={styles.sectionTitle}>구현 화면</h3>
                <div className={styles.overviewDemoIntro}>
                    <h4>For Mate</h4>
                    <p>실종·발견 공고와 매칭 후보 비교, 매칭 알림을 사용자가 확인할 수 있도록 연결했습니다.</p>
                </div>
                <div className={styles.contributionSummary}>
                    <h4>핵심 개인 기여</h4>
                    <p>공고 등록·조회와 매칭 화면을 구현하고, 발견 제보의 임베딩·매칭·알림을 연결했습니다. 여러 사진의 후보를 집계하고 모델 공간별 조회와 종별 후처리 로직을 보완했습니다.</p>
                    <button className={styles.contributionSummaryButton} type="button" onClick={() => scrollToSection('my-contribution')}>개인 기여 상세 보기</button>
                </div>
                <ForMateMatchedSlider slides={forMate.screens.map(screen => ({ src: screen.path, caption: screen.title + ' · ' + screen.description }))} />
            </section>
        </>
    )
}

function Research() {
    return (
        <>
            <div className={styles.lead}>
                <h3>모델 비교에서 실제 후보 검색까지</h3>
                <p>개체 재식별 모델의 특징과 평가 조건을 검토하고, 보호소 사진과 방해 후보를 포함한 검색 결과를 서비스 순위로 연결했습니다. 모델 학습과 선정은 팀 연구 범위입니다.</p>
            </div>
            <div className={`${styles.timeline} ${styles.researchTimeline}`}>
                {researchStages.map((stage, index) => (
                    <article key={stage.title}>
                        <span className={styles.stageNumber}>{String(index + 1).padStart(2, '0')}</span>
                        <div className={styles.researchStage}>
                            <h3>{stage.title}</h3>
                            <p className={styles.researchQuestion}>{stage.question}</p>
                            <p>{stage.text}</p>
                            <h4>실험 및 구현 방향</h4>
                            <ul className={styles.researchMethods}>{stage.methods.map(method => <li key={method}>{method}</li>)}</ul>
                            {index === 1 && (
                                <>
                                    <section className={styles.detailBlock}>
                                        <h4>모델 후보 비교</h4>
                                        <DataTable headings={['모델', '특징', '검토 관점']} rows={modelComparisons} />
                                    </section>
                                </>
                            )}
                            {index === 2 && (
                                <>
                                    <section className={styles.detailBlock}>
                                        <h4>최종 운영 구조</h4>
                                        <DataTable headings={['구성', '역할']} rows={[
                                            ['RT-DETR', '동물 영역 추출과 입력 크기 정규화'],
                                            ['DINOv2 + 투영층', '개·고양이별 이미지 특징 벡터 생성'],
                                            ['pgvector', '동일 종·모델 공간의 후보 벡터 검색'],
                                        ]} />
                                    </section>
                                </>
                            )}
                            <div className={styles.researchFinding}>
                                <h4>연구 인사이트</h4>
                                <p>{stage.finding}</p>
                            </div>
                            <External href={forMate.repository + '/blob/main/ML/README.md'}>모델 연구·운영 문서</External>
                        </div>
                    </article>
                ))}
            </div>
        </>
    )
}

function Architecture() {
    const parts = [
        ['Client', '공고 등록·조회와 후보 사진 비교'],
        ['Server', '공고·매칭·알림 API 및 후보 집계'],
        ['AI Server', '동물 영역 추출 및 임베딩 생성'],
        ['Database', '공고·이미지·벡터와 매칭 이력 저장'],
    ]
    const phases = [
        { title: '사진 등록', steps: ['공고 입력', '이미지 저장', '임베딩 요청'] },
        { title: '후보 검색', steps: ['종·공간 확인', 'pgvector 검색', '후보 집계'] },
        { title: '결과 확인', steps: ['종별 후처리', '순위 표시', '후보 비교'] },
    ]
    return (
        <div className={styles.architecture}>
            <div className={styles.lead}>
                <h3>이미지 특징과 공고 정보를 연결하는 매칭 구조</h3>
                <p>웹 화면과 서버, AI 서버를 분리했습니다. 이미지 임베딩은 모델 버전과 종별 공간을 구분해 저장하고, 매칭 서버에서 같은 공간의 후보를 조회합니다.</p>
            </div>
            <section className={styles.detailBlock}>
                <h3 className={styles.sectionTitle}>System Architecture · 시스템 구성</h3>
                <div className={styles.org}>
                    <div className={styles.orgLeader}>For Mate · 실종동물 매칭</div>
                    <div className={styles.orgAgents}>{parts.map(([title, text]) => <div key={title}>
                        <b>{title}</b>
                        <p>{text}</p>
                    </div>)}</div>
                </div>
            </section>
            <section className={styles.detailBlock}>
                <h3 className={styles.sectionTitle}>Workflow · 매칭 흐름</h3>
                <p className={styles.architectureNote}>사진별 임베딩을 같은 종과 활성 모델 공간에서 검색한 뒤, 출처와 ID를 기준으로 후보를 합칩니다.</p>
                <ol className={styles.architectureFlow}>
                    {phases.map(phase => <li key={phase.title}><h4>{phase.title}</h4><ol className={styles.architectureSteps}>
                        {phase.steps.map(step => <li key={step}>{step}</li>)}
                    </ol></li>)}
                </ol>
            </section>
            <section className={styles.detailBlock}>
                <h3 className={styles.sectionTitle}>후보 집계와 후처리</h3>
                <div className={styles.twoCol}>
                    <article>
                        <h4>개체별 최고 유사도</h4>
                        <p>한 입력 사진에서 같은 출처·ID의 후보가 반복되면 가장 가까운 벡터를 남깁니다. 여러 입력 사진에서도 최고 유사도를 유지합니다.</p>
                    </article>
                    <article>
                        <h4>반복 등장 가점</h4>
                        <p>사진별 상위 20개 후보의 등장 횟수를 집계합니다. 개는 추가 등장당 0.03을 정렬 점수에 반영하고 고양이는 0을 적용합니다.</p>
                    </article>
                </div>
                <div className={styles.evaluationExample}>
                    <h4>표시 유사도와 정렬 점수</h4>
                    <p>정렬 점수 = 최고 유사도 + max(등장 횟수 − 1, 0) × 종별 가점</p>
                    <p>가점은 순위에 사용하고 화면과 DB에는 원래 유사도를 유지합니다.</p>
                </div>
            </section>
            <section className={styles.detailBlock}>
                <h3 className={styles.sectionTitle}>데이터와 조회 설계</h3>
                <DataTable headings={['구성', '용도', '기술']} rows={[
                    ['공고·제보', '실종, 발견, 구조동물 출처 구분', 'PostgreSQL'],
                    ['이미지 파일', '공고 사진 저장 및 조회', 'Cloudflare R2'],
                    ['임베딩 공간', '모델 버전·종별 벡터 구분 및 유사도 검색', 'pgvector'],
                    ['매칭·알림', '후보 결과와 사용자 알림 연결', 'Node.js · Express'],
                ]} />
                <External href={forMate.repository + '/blob/main/Server/src/modules/matches/matches.service.js'}>매칭 서비스 코드</External>
            </section>
        </div>
    )
}

function MyContribution() {
    const groups = [
        { title: '프론트엔드', items: contributionDetails.filter(item => item.scope === '프론트엔드') },
        { title: '매칭 백엔드', items: contributionDetails.filter(item => item.scope === '백엔드') },
    ]
    return (
        <div className={styles.contributionGrid}>
            {groups.map(group => <section key={group.title} className={styles.contributionGroup}>
                <h3>{group.title}</h3>
                <dl>{group.items.map(item => <div key={item.title}>
                    <dt>{item.title}</dt>
                    <dd>{item.action}{item.links.map(([label, hash]) => <External key={hash} href={forMate.repository + '/commit/' + hash}>{label}</External>)}</dd>
                </div>)}</dl>
            </section>)}
        </div>
    )
}

function Troubleshooting() {
    return <div className={styles.troubleshootingList}>
        {troubleshootingCases.map(item => <article key={item.title} id={({ '모델 교체 후 서로 다른 벡터가 섞이는 문제': 'case-embedding', '여러 장의 사진에서 후보 순위가 달라지는 문제': 'case-ranking', '발견 제보가 검색과 알림에서 누락되는 문제': 'case-found' } as Record<string, string>)[item.title]} style={{ scrollMarginTop: '100px' }} className={styles.troubleshootingCase}>
            <h3>{item.title}</h3>
            <dl>
                <div>
                    <dt>문제</dt>
                    <dd>{item.symptom}</dd>
                </div>
                <div>
                    <dt>원인</dt>
                    <dd>{item.cause}</dd>
                </div>
                <div>
                    <dt>해결</dt>
                    <dd>{item.action}</dd>
                </div>
                <div className={styles.troubleshootingResult}>
                    <dt>확인</dt>
                    <dd>관련 변경 코드에서 조회 조건과 후보 집계 방식을 확인할 수 있습니다.</dd>
                </div>
                <div>
                    <dt>근거</dt>
                    <dd><External href={forMate.repository + '/commit/' + item.evidence}>관련 수정 커밋</External></dd>
                </div>
            </dl>
        </article>)}
    </div>
}

function Evaluation() {
    const limits = [
        ['데이터 범위', '원거리와 작은 크기, 시간에 따른 외형 변화 사례를 추가로 확인해야 합니다.'],
        ['고양이 검색', '발표 평가에서 고양이 Recall@1은 개보다 낮았습니다. 자세와 외형 차이에 따른 추가 검증이 필요합니다.'],
        ['사용자 확인', '유사도는 후보 검색 신호이며 동일 개체 여부는 사진과 공고 정보를 대조해 확인해야 합니다.'],
    ]
    return <div className={styles.evaluation}>
        <div className={styles.lead}>
            <h3>보호소 검색 조건에서 후보 순위를 평가했습니다.</h3>
            <p>Recall@K는 정답 개체가 상위 K개 후보에 포함된 비율입니다. 발표 자료의 실제 매칭 결과와 원시 검색 비교는 평가 단계를 구분해 읽어야 합니다.</p>
        </div>
        <section className={styles.detailBlock}>
            <h3 className={styles.sectionTitle}>Matching Results · 실제 매칭 결과</h3>
            <DataTable headings={['지표', '개', '고양이']} rows={[
                ['Recall@1', '84.1%', '76.8%'], ['Recall@5', '91.6%', '82.8%'], ['Recall@10', '93.2%', '84.3%'],
            ]} />
            <figure className={styles.scoreChart}>
                <figcaption>실제 매칭 Recall@K 비교 (%, 0–100)</figcaption>
                {[
                    ['Recall@1', 84.1, 76.8], ['Recall@5', 91.6, 82.8], ['Recall@10', 93.2, 84.3],
                ].map(([label, dog, cat]) => <div className={styles.scoreRow} key={label}>
                    <strong>{label}</strong>
                    {[['개', Number(dog)], ['고양이', Number(cat)]].map(([species, value], i) => <div key={species}>
                        <span>{species} {value}%</span>
                        <div className={styles.researchBar}><span className={i ? styles.secondaryBar : undefined} style={{ width: value + '%' }} /></div>
                    </div>)}
                </div>)}
            </figure>
            <p className={styles.evaluationNote}>발표자료 25쪽 기준입니다. 정답 383개체와 방해 이미지 3,000장을 포함한 평가 조건을 사용했습니다. 팀의 평가 결과입니다.</p>
        </section>
        <section className={styles.detailBlock}>
            <h3 className={styles.sectionTitle}>Gallery Size · 후보 규모 비교</h3>
            <DataTable headings={['원시 검색', '방해 이미지 0장', '3,000장']} rows={[
                ['Recall@1', '94.0%', '83.5%'], ['Recall@10', '99.5%', '94.8%'],
            ]} />
            <p className={styles.evaluationNote}>발표자료 19쪽의 원시 검색 비교입니다. 위 실제 매칭 결과와 평가 단계가 다릅니다.</p>
        </section>
        <section className={styles.detailBlock}>
            <h3 className={styles.sectionTitle}>Limitations · 연구의 한계</h3>
            <div className={`${styles.featureGrid} ${styles.overviewCards}`}>{limits.map(([title, text]) => <article key={title}>
                <h4>{title}</h4>
                <p>{text}</p>
            </article>)}</div>
        </section>
        <section className={styles.detailBlock}>
            <h3 className={styles.sectionTitle}>Future Work · 향후 발전 과제</h3>
            <ul className={styles.overviewGoals}>
                <li>원거리·소형·시간 경과에 따른 외형 변화 데이터를 추가 확보</li>
                <li>고양이 자세 다양성과 실제 신고 사진에서 종별 검색 성능 재검증</li>
                <li>후처리 적용 전후를 같은 후보 집합에서 비교하고 반복 평가</li>
            </ul>
        </section>
        <section className={styles.detailBlock}>
            <h3 className={styles.sectionTitle}>연구 결론</h3>
            <p className={styles.evaluationText}>개체 재식별 모델의 특징을 활용해 유사 후보를 검색하고, 여러 사진과 출처의 결과를 서비스 순위로 연결했습니다. 평가 조건과 종에 따라 결과가 달라져 실제 신고 환경의 추가 검증이 필요합니다.</p>
        </section>
    </div>
}

function Resources() {
    const items = [
        { title: 'GitHub Repository', description: '서비스 전체 소스코드와 개발 문서', icon: CodeXml, href: forMate.repository },
        { title: '최종 발표자료', description: '모델 비교, 매칭 결과와 한계를 정리한 발표 PDF', icon: FileText, href: forMate.presentation },
        { title: '모델 연구 문서', description: '팀 모델 실험과 최종 운영 파이프라인', icon: FileText, href: forMate.repository + '/blob/main/ML/README.md' },
        { title: '매칭 서버 코드', description: '후보 조회, 개체 집계 및 종별 후처리', icon: CodeXml, href: forMate.repository + '/tree/main/Server/src/modules/matches' },
    ]
    return <>
        <section className={styles.detailBlock}>
            <h3 className={styles.sectionTitle}>프로젝트 자료</h3>
            <div className={styles.resources}>{items.map(({ title, description, icon: Icon, href }) => <article key={title}>
                <Icon aria-hidden="true" /><div>
                    <h4>{title}</h4>
                    <p>{description}</p>
                </div>
                {href ? <External href={href}>자료 보기</External> : <span className={styles.resourcePending}>PDF 추가 예정</span>}
            </article>)}</div>
        </section>
    </>
}

export default function ForMateMatchedDetail() {
    const [params] = useSearchParams()
    const requested = params.get('tab')
    const requestedCase = params.get('case')
    const panels = { overview: Overview, research: Research, architecture: Architecture, 'my-contribution': MyContribution, troubleshooting: Troubleshooting, evaluation: Evaluation, resources: Resources }
    useEffect(() => {
        if (requestedCase && ['embedding', 'ranking', 'found'].includes(requestedCase)) {
            const frame = window.requestAnimationFrame(() => document.getElementById('case-' + requestedCase)?.scrollIntoView({ block: 'start' }))
            return () => window.cancelAnimationFrame(frame)
        }
        const section = sections.find(item => item.id === requested)
        if (!section) return
        const frame = window.requestAnimationFrame(() => scrollToSection(section.id))
        return () => window.cancelAnimationFrame(frame)
    }, [requested, requestedCase])

    return <article className={`${styles.page} ${theme.theme}`}>
        <div className={styles.hero}><div className={`${styles.heroInner} w1600`}>
            <Link to="/" state={{ scrollTo: 'for-mate' }} className={styles.back}>← Projects</Link>
            <div className={styles.heroContent}>
                <div>
                    <p className={styles.category}>COMPUTER VISION / ANIMAL RE-ID</p>
                    <h1>For Mate<small>실종동물 매칭 플랫폼</small></h1>
                    <p>실종 공고와 발견·구조동물 사진의 개체별 특징을 비교해 유사 후보를 제시하고, 공고와 매칭 결과를 연결한 컴퓨터 비전 프로젝트</p>
                    <div className={styles.actions}>
                        <External href={forMate.repository}>GitHub</External>
                        <button type="button" onClick={() => scrollToSection('resources')}>발표자료 · 관련 문서 <ArrowUpRight /></button>
                    </div>
                </div>
                {forMate.cover ? <img src={forMate.cover} alt="For Mate 대표 화면" /> : <div className={styles.heroPlaceholder}>대표 이미지 추가 예정</div>}
            </div>
            <div className={styles.meta}>
                <div>
                    <small>Period</small>
                    <strong>2026</strong>
                </div>
                <div>
                    <small>Team</small>
                    <strong>5인 팀 프로젝트</strong>
                </div>
                <div><small>Role</small><strong>프론트엔드 · 매칭 백엔드</strong>
                    <ul className={styles.heroContributions}>
                        <li>실종·발견 공고 및 매칭 화면 구현</li>
                        <li>발견 제보 매칭·알림 연동</li>
                        <li>후보 집계, 임베딩 공간별 조회 및 종별 후처리 개선</li>
                    </ul>
                </div>
            </div>
            <div className={styles.heroResults}>
                {[['개 Recall@1', '84.1%', '발표 매칭 평가'], ['고양이 Recall@1', '76.8%', '발표 매칭 평가'], ['후보 규모', '3,000장', '평가에 포함된 방해 이미지']].map(([title, value, note]) =>
                    <article key={title}>
                        <h3>{title}</h3>
                        <strong>{value}</strong>
                        <p>{note}</p>
                    </article>)}
            </div>
            <p className={styles.heroResultNote}>※ 팀 발표자료의 평가 조건 기준입니다.</p>
        </div></div>
        <div className={styles.document}>{sections.map(section => {
            const Content = panels[section.id]
            return <section key={section.id} id={'detail-' + section.id} className={styles.documentSection} aria-labelledby={'heading-' + section.id}>
                <div className="w1600">
                    <h2 id={'heading-' + section.id} className={styles.detailTitle}>{section.label}</h2>
                    <Content />
                </div>
            </section>
        })}</div>
    </article>
}
