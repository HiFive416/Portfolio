import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import styles from './Home.module.css'

const research = [
    ['개체 재식별', 'Animal Re-ID', '품종이 비슷한 동물 사이에서 동일 개체를 찾는 문제를 정의했습니다.'],
    ['후보 모델 비교', 'Model Comparison', '동물 재식별 모델과 DINOv2 특징을 평가 조건별로 비교했습니다.'],
    ['검색 조건 검증', 'Gallery Evaluation', '보호소 사진과 방해 이미지를 포함해 후보 규모에 따른 성능을 확인했습니다.'],
    ['후보 순위 구성', 'Candidate Ranking', '사진별 결과를 개체 단위로 합치고 반복 등장 정보를 순위에 반영했습니다.'],
    ['서비스 연결', 'Matching Platform', '실종·발견 공고와 후보 비교, 매칭 알림을 연결했습니다.'],
]

const results = [
    ['84.1%', '개 Recall@1', '발표 매칭 평가에서 첫 번째 후보에 정답 개체가 포함된 비율'],
    ['76.8%', '고양이 Recall@1', '같은 평가에서 첫 번째 후보에 정답 개체가 포함된 비율'],
    ['93.2%', '개 Recall@10', '상위 10개 후보에 정답 개체가 포함된 비율'],
    ['84.3%', '고양이 Recall@10', '상위 10개 후보에 정답 개체가 포함된 비율'],
]

// JJAIYA 홈 요약과 동일한 카드 및 상세보기 배치
export default function ForMateMatchedSummary() {
    const reduced = useReducedMotion()
    return <div className={`${styles.jjaiyaSummary} ${styles.jjaiyaMainSummary}`}>
        <motion.div
            className={styles.summaryInner}
            initial={reduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            <h3>Key Research <span className={styles.koreanHeading}>주요 연구 내용</span></h3>
            <div className={`${styles.featureGrid} ${styles.researchGrid}`}>
                {research.map(([name, title, text]) => <article key={name}>
                    <h4>{name}</h4><strong className={styles.featureKorean}>{title}</strong><p>{text}</p>
                </article>)}
            </div>
            <h3>Research Results <span className={styles.koreanHeading}>연구 성과</span></h3>
            <div className={`${styles.metricGrid} ${styles.researchResultGrid}`}>
                {results.map(([value, label, note]) => <article key={label}>
                    <strong>{value}</strong><h4>{label}</h4><p>{note}</p>
                </article>)}
            </div>
            <div className={styles.projectDetailCta}>
                <Link to="/projects/for-mate">프로젝트 상세보기 <ArrowUpRight aria-hidden="true" /></Link>
            </div>
        </motion.div>
    </div>
}
