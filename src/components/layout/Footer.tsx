import { CodeXml } from 'lucide-react'
import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`${styles.inner} container`}>
                <Link className={styles.brand} to="/" aria-label="HiFive416 메인 페이지">
                    <img src={`${import.meta.env.BASE_URL}common/mylogo.png`} alt="" />
                </Link>
                <nav className={styles.links} aria-label="외부 링크">
                    <a href="https://github.com/HiFive416" target="_blank" rel="noreferrer">
                        <CodeXml aria-hidden="true" />
                        GitHub
                    </a>
                    <a href="https://sdesign416.tistory.com/" target="_blank" rel="noreferrer">
                        기술 블로그
                    </a>
                </nav>
                <p className={styles.copyright}>© {new Date().getFullYear()} HiFive416</p>
            </div>
        </footer>
    )
}

export default Footer
