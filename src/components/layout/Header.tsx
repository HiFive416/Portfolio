import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Header.module.css'

const menuItems = [
    { label: 'About', target: 'about' },
    { label: 'JJAIYA', target: 'jjaiya' },
    { label: 'For Mate', target: 'for-mate' },
    { label: 'Smart Face Camera', target: 'smart-face-camera' },    { label: 'Contact', target: 'contact' },
]

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuToggleRef = useRef<HTMLButtonElement>(null)
    const [activeSection, setActiveSection] = useState('')

    useEffect(() => {
        let frame = 0
        const update = () => {
            if (frame) return
            frame = window.requestAnimationFrame(() => {
                frame = 0
                const header = document.querySelector('header')
                const line = (header?.getBoundingClientRect().bottom ?? 80) + 36
                let current = ''
                for (const item of menuItems) {
                    const section = document.getElementById(item.target)
                    if (section && section.getBoundingClientRect().top <= line) current = item.target
                }
                const contact = document.getElementById('contact')
                if (contact && contact.getBoundingClientRect().top < window.innerHeight &&
                    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) current = 'contact'
                setActiveSection(current)
            })
        }
        update()
        window.addEventListener('scroll', update, { passive: true })
        window.addEventListener('resize', update)
        return () => {
            window.cancelAnimationFrame(frame)
            window.removeEventListener('scroll', update)
            window.removeEventListener('resize', update)
        }
    }, [])

    function closeMenu() {
        setIsMenuOpen(false)
    }

    return (
        <header className={styles.header}>
            <div className={`${styles.inner} container`}>
                <Link className={styles.brand} to="/" state={{ scrollTo: 'hero' }} onClick={closeMenu}>
                    <img src={`${import.meta.env.BASE_URL}common/mylogo.png`} alt="HiFive416" />
                </Link>
                <button
                    ref={menuToggleRef}
                    className={styles.menuToggle}
                    type="button"
                    aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
                    aria-expanded={isMenuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
                </button>
                <nav
                    id="primary-navigation"
                    className={`${styles.navigation} ${isMenuOpen ? styles.navigationOpen : ''}`}
                    aria-label="주요 메뉴"
                    onKeyDown={(event) => {
                        if (event.key !== 'Escape') return
                        closeMenu()
                        menuToggleRef.current?.focus()
                    }}
                >
                    {menuItems.map((item) => (
                        <Link
                            key={item.target}
                            className={activeSection === item.target ? styles.active : undefined}
                            aria-current={activeSection === item.target ? 'location' : undefined}
                            to="/"
                            state={{ scrollTo: item.target }}
                            onClick={closeMenu}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    )
}

export default Header
