import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'
const gradient = `${import.meta.env.BASE_URL}main/grad-obj.png`
const plane = `${import.meta.env.BASE_URL}main/plane.png`
import styles from './LegacyPortfolioFrame.module.css'

const email = 'sdesign416@naver.com'
const phone = '010.2416.3790'

function Background() {
    return <div className={styles.background} aria-hidden="true">
        <img src={gradient} alt="" />
    </div>
}

function Ornaments() {
    return <div className={styles.ornaments} aria-hidden="true">
        <span /><span /><span />
    </div>
}

function ContactLinks() {
    return <div className={styles.contactLinks}>
        <a href="tel:01024163790"><span aria-hidden="true">☎</span>{phone}</a>
        <a href={'mailto:' + email}><span aria-hidden="true">✉</span>{email}</a>
    </div>
}

// 원본 커버의 글자별 등장 효과
function AnimatedCaption({ text }: { text: string }) {
    return <p className={styles.caption} aria-label={text}>
        {Array.from(text).map((char, index) => <span
            key={index}
            aria-hidden="true"
            style={{ animationDelay: String(index * 50) + 'ms' }}
        >{char}</span>)}
    </p>
}

export function PortfolioCover() {
    return <section id="hero" className={styles.cover}>
        <Background />
        <div className={`${styles.coverInner} w1600`}>
            <div className={styles.top}>
                <span>Portfolio</span>
                <Ornaments />
            </div>
            {/* 슬로건은 이 영역에서 수정 */}
            <div className={styles.slogan}>
                <AnimatedCaption text="COMPUTER VISION · AI DEVELOPER" />
                <h1>
                    <span>시각 데이터를 <b>탐구</b>하고,</span>
                    <span><b>실험</b>과 <b>검증</b>으로 발전하는</span>
                    <span>AI 개발자 오승아입니다.</span>
                </h1>
            </div>
            <div className={styles.bottom}>
                <Ornaments />
                <div className={styles.coverContact}>
                    <p>Contact</p>
                    <ContactLinks />
                </div>
            </div>
        </div>
        <Link className={styles.scroll} to="/" state={{ scrollTo: 'about' }} aria-label="프로필로 이동">
            <ArrowDown aria-hidden="true" />
        </Link>
    </section>
}

export function PortfolioContact() {
    const ref = useRef<HTMLElement>(null)
    const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined')

    useEffect(() => {
        const element = ref.current
        if (!element) return
        if (!('IntersectionObserver' in window)) return
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true)
                observer.disconnect()
            }
        })
        observer.observe(element)
        return () => observer.disconnect()
    }, [])

    return <section id="contact" ref={ref} className={styles.contact}>
        <Background />
        <div className={`${styles.contactInner} w1600${visible ? ' ' + styles.visible : ''}`}>
            <div className={styles.thanks}>
                <h2>Thank you</h2>
                <p><b>소통</b>을 중시하며, <b>더 나은 시스템</b>을 만드는<br />AI 개발자 오승아입니다.</p>
            </div>
            <div className={styles.finalContact}>
                <h3>Contact <img src={plane} alt="" /></h3>
                <ContactLinks />
                <small>© {new Date().getFullYear()} Oh Seung Ah. Portfolio.</small>
            </div>
        </div>
    </section>
}
