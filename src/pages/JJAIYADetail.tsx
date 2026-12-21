import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, FileText, CodeXml, Play } from 'lucide-react'
import { jjaiya } from '../data/jjaiya'
import { projects } from '../data/projects'
import styles from './JJAIYADetail.module.css'

const sections = [
    { id: 'overview', label: 'Overview · 연구 개요' },
    { id: 'research', label: 'Research' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'implementation', label: 'Implementation' },
    { id: 'evaluation', label: 'Evaluation' },
    { id: 'resources', label: 'Resources' },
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
                    <h3>자율적인 협업</h3>
                    <p>자발적인 협력 의사와 실제 공동 행동은 일치하는가?</p>
                </article>
                <article>
                    <h3>정보 전달과 의사결정</h3>
                    <p>역할과 위계가 있는 조직에서 정보 누락, 왜곡, 판단 오류는 어떻게 발생하는가?</p>
                </article>
                <article>
                    <h3>독립 검증과 오류 대응</h3>
                    <p>업무 수행과 검증을 분리하고 수정 결과를 다시 확인하면 오류에 효과적으로 대응할 수 있는가?</p>
                </article>
            </div>

            {/* 프로젝트의 기술 스택 */}
            <h3 className={styles.sectionTitle}>Tech Stack · 개발 환경</h3>
            <div className={styles.overviewStack}>
                {stack.map(tech => <span key={tech}>{tech}</span>)}
            </div>

            {/* 연구 결과를 적용해 구현한 Office 초기 화면 */}
            <figure className={styles.overviewFigure}>
                <img className={styles.screenshot} src={jjaiya.screenshot} alt="JJAIYA Office 실제 첫 화면" />
                <figcaption>연구를 바탕으로 구현한 SAI Research Office</figcaption>
            </figure>
        </>
    )
}
function Research() {
    return <>
        <div className={styles.lead}><h3>세 단계의 연구를 하나의 시스템으로</h3><p>재무 정보 검색에서 시작해 에이전트의 행동을 관찰하고, 협업 구조와 검증 체계를 실제 재무 분석 업무에 연결했습니다.</p></div>
        <div className={styles.timeline}>{jjaiya.stages.map((stage, index) => <article key={stage.name}><span className={styles.stageNumber}>0{index + 1}</span><div><h3>{stage.name}</h3><p>{stage.text}</p><External href={stage.link}>연구 코드</External></div></article>)}</div>
    </>
}
function Architecture() {
    const agents = [['B', '계획'], ['C', '재무 조사'], ['D', '문서 조사'], ['E', '독립 검증'], ['F', '보고서 작성']]
    const workflow = ['사용자 요청', '조사 계획', 'Guard: 계획 검사', '사람 승인', '재무 수치·문서 조사', 'Guard: 수집 결과 검사', '보고서 작성', 'Guard: 최종 산출물 검사', '사람 최종 승인']
    return <>
        <div className={styles.lead}><h3>사람의 승인과 역할 기반 독립 검증</h3><p>AI 조직이 조사 업무를 분담하되, E의 독립 검토와 Python의 구조화 검증을 통해 검사 결과를 사람이 확인할 수 있도록 구성했습니다.</p></div>
        <div className={styles.org}><div className={styles.orgLeader}>A · 사람 총괄</div><div className={styles.orgAgents}>{agents.map(([id, role]) => <div key={id}><b>{id}</b><span>{role}</span></div>)}</div></div>
        <h3 className={styles.sectionTitle}>업무 흐름</h3><div className={styles.workflow}>{workflow.map((item, index) => <div className={item.startsWith('Guard') ? styles.guardStep : ''} key={item}><small>{index + 1}</small>{item}</div>)}</div>
        <div className={styles.twoCol}><article><h3>Data & Retrieval</h3><p>DART 공시 원문·재무제표를 PostgreSQL에서 조회하고 ChromaDB의 문서 검색 결과를 근거로 활용합니다.</p></article><article><h3>Guard & History</h3><p>계획·수집·최종 산출물 검사, 상태 및 이벤트 기록, 체크포인트 기반 실행 재개를 적용합니다.</p></article></div>
        <External href={jjaiya.repository + '/blob/main/docs/README_dev.md'}>개발 상세 문서</External>
    </>
}
function Implementation() {
    return <>
        <div className={styles.lead}><h3>개인 담당 구현과 개선 과정</h3><p>아래 링크는 작성자 계정의 실제 커밋을 근거로 정리했습니다. 팀 전체 구현과 개인 기여를 구분합니다.</p></div>
        <div className={styles.contributionList}>{jjaiya.contributions.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p><div>{item.links.map(link => <External key={link.href} href={link.href}>{link.label}</External>)}</div></article>)}</div>
        <h3 className={styles.sectionTitle}>프로젝트 코드</h3><div className={styles.linkList}>{jjaiya.codeLinks.map(link => <External key={link.href} href={link.href}>{link.label}</External>)}</div>
    </>
}
function Evaluation() {
    return <>
        <div className={styles.lead}><h3>토큰 절감과 품질 사이의 절충점</h3><p>동일한 7개 기업의 완주 결과에서 수치 문항은 유지됐지만 정성 문항 점수가 하락했습니다. 토큰 절감만으로 전체 품질이 향상됐다고 판단할 수 없습니다.</p></div>
        <div className={styles.metrics}>{jjaiya.metrics.map(item => <article key={item.label}><strong>{item.value}</strong><h3>{item.label}</h3><p>{item.note}</p></article>)}</div>
        <h3 className={styles.sectionTitle}>세 가지 실행 조건 비교</h3>
        <div className={styles.chart}>{jjaiya.benchmarkRows.map(row => <div key={row.name}><p>{row.name}<strong>{row.tokens.toLocaleString()}만</strong></p><div className={styles.barTrack}><span style={{ width: (row.tokens / 2880 * 100) + '%' }} /></div></div>)}</div>
        <div className={styles.tableWrap}><table><thead><tr><th>실행 조건</th><th>토큰 사용량</th><th>수치 점수</th><th>정성 점수</th></tr></thead><tbody>{jjaiya.benchmarkRows.map(row => <tr key={row.name}><th scope="row">{row.name}</th><td>{row.tokens.toLocaleString()}만</td><td>{row.numeric}</td><td>{row.qualitative}</td></tr>)}</tbody></table></div>
        <p className={styles.note}>토큰 절감률 = (2,880만 − 360만) ÷ 2,880만 × 100 = 87.5%. {jjaiya.benchQualification}</p>
        <p className={styles.note}>전체 80만 조건에서는 비교 대상 17개 기업 중 13개가 완주하고 4개가 중단됐습니다. 정성 점수는 AI 평가 결과로 평가 오차가 있습니다.</p>
        <External href={jjaiya.benchmarkSource}>벤치마크 원본 비교 문서</External>
        <h3 className={styles.sectionTitle}>한계 및 개선 방향</h3><div className={styles.twoCol}><article><h3>비용과 품질</h3><p>예산 축소로 추가 조사와 설명이 제한될 수 있으므로 정성 점수와 완주율을 함께 비교해야 합니다.</p></article><article><h3>검증의 범위</h3><p>의미 및 인과 해석의 자동 검증에는 한계가 있어 사람이 근거와 최종 결과를 확인해야 합니다.</p></article></div>
    </>
}
function Resources() {
    return <>
        <div className={styles.lead}><h3>관련 자료 및 코드</h3><p>프로젝트의 구현과 연구 근거를 직접 확인할 수 있습니다.</p></div>
        <div className={styles.resources}>
            <article><CodeXml /><div><h3>GitHub Repository</h3><p>전체 소스코드와 개발 문서</p></div><External href={jjaiya.repository}>GitHub 열기</External></article>
            <article><FileText /><div><h3>서비스 기획안 v5</h3><p>저장소에 공개된 프로젝트 기획 PDF</p></div><External href={jjaiya.planningPdf}>PDF 열기</External></article>
            <article><FileText /><div><h3>최종 발표자료</h3><p>{jjaiya.presentationPdf ? '최종 발표 PDF' : '최종 발표 PDF 연결 예정'}</p></div>{jjaiya.presentationPdf && <External href={jjaiya.presentationPdf}>PDF 열기</External>}</article>
            <article><Play /><div><h3>시연 영상</h3><p>{jjaiya.demoVideo ? '프로젝트 시연 영상' : '시연 영상 연결 예정'}</p></div>{jjaiya.demoVideo && <External href={jjaiya.demoVideo}>영상 보기</External>}</article>
            <article><FileText /><div><h3>벤치마크 자료</h3><p>보고서 점수 및 토큰 비교</p></div><External href={jjaiya.benchmarkSource}>원본 보기</External></article>
        </div>
        {jjaiya.presentationPdf && <iframe className={styles.pdfPreview} src={jjaiya.presentationPdf} title="JJAIYA 최종 발표자료" />}
    </>
}

function scrollToSection(id: SectionId) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('detail-' + id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

export default function JJAIYADetail() {
    const [params] = useSearchParams()
    const requestedSection = params.get('tab')
    const project = projects.find(item => item.id === 'jjaiya')!
    const panels = { overview: Overview, research: Research, architecture: Architecture, implementation: Implementation, evaluation: Evaluation, resources: Resources }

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
