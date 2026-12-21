import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import FloatingActions from './FloatingActions'
import Header from './Header'
import styles from './Layout.module.css'

function Layout() {
    return (
        <div className={styles.layout}>
            <a className={styles.skipLink} href="#main-content">
                본문으로 건너뛰기
            </a>
            <Header />
            <main id="main-content" className={styles.main}>
                <Outlet />
            </main>
            <Footer />
            <FloatingActions />
        </div>
    )
}

export default Layout
