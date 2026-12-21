import { ArrowUp, House } from 'lucide-react'
import { Link } from 'react-router-dom'
import styles from './FloatingActions.module.css'

export default function FloatingActions() {
    function scrollToTop() {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    }

    return (
        <nav className={styles.actions} aria-label="빠른 이동">
            <Link to="/" state={{ scrollTo: 'hero' }} className={`${styles.button} ${styles.home}`} aria-label="메인 페이지로 이동">
                <span className={styles.icon}><House aria-hidden="true" /></span>
                <span className={styles.label} aria-hidden="true">메인으로 이동</span>
            </Link>
            <button type="button" className={`${styles.button} ${styles.top}`} onClick={scrollToTop} aria-label="페이지 상단으로 이동">
                <span className={styles.icon}><ArrowUp aria-hidden="true" /></span>
                <span className={styles.label} aria-hidden="true">페이지 상단으로</span>
            </button>
        </nav>
    )
}
