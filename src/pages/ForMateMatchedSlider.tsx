import { useEffect, useRef, useState } from 'react'
import styles from '../styles/ProjectSliderShared.module.css'
import layout from '../styles/ProjectDetailLayout.module.css'
import ForMateScreenshot from './ForMateScreenshot'

type DemoSlide = {
    src: string
    caption: string
}

// 실제 구현 화면을 슬라이드로 표시
export default function ForMateMatchedSlider({ slides }: { slides: DemoSlide[] }) {
    const [position, setPosition] = useState(1)
    const [skipTransition, setSkipTransition] = useState(false)
    const touchStart = useRef<number | null>(null)
    const total = slides.length
    const [hovered, setHovered] = useState(false)
    const [focusWithin, setFocusWithin] = useState(false)
    const [autoPlay, setAutoPlay] = useState(true)
    const paused = hovered || focusWithin || !autoPlay

    // 자동 슬라이드: 마우스/키보드 조작 중에는 멈추고, 모션 감소 설정을 존중합니다.
    useEffect(() => {
        if (paused || total < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const timer = window.setInterval(() => {
            setSkipTransition(false)
            setPosition((previous) => (previous === 0 || previous === total + 1 ? previous : previous + 1))
        }, 4500)
        return () => window.clearInterval(timer)
    }, [paused, total])

    if (!total) return null

    // 양 끝에 복제 화면을 배치해 끊김 없이 순환
    const loopSlides = [slides[total - 1], ...slides, slides[0]]
    const activeIndex = (((position - 1) % total) + total) % total

    // 마지막과 처음을 연결하는 슬라이드 이동
    function moveSlide(direction: number) {
        if (total < 2) return

        setSkipTransition(false)
        setPosition((previous) => {
            if (previous === 0 || previous === total + 1) return previous

            const next = previous + direction

            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                return next === 0 ? total : next === total + 1 ? 1 : next
            }

            return next
        })
    }

    // 복제 화면에 도달하면 같은 원본 화면으로 즉시 이동
    function finishLoop() {
        if (position !== 0 && position !== total + 1) return

        setSkipTransition(true)
        setPosition(position === 0 ? total : 1)
    }

    // 페이지네이션으로 선택한 화면 이동
    function selectSlide(index: number) {
        setSkipTransition(false)
        setPosition(index + 1)
    }

    return (
        <figure
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocusWithin(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false)
            }}
            className={styles.demoSlider}
            aria-label="For Mate 구현 화면"
        >
            {/* 구현 화면 및 이동 버튼 */}
            <div
                className={`${styles.viewport} ${layout.demoViewport}`}
                onTouchStart={(event) => {
                    touchStart.current = event.touches[0].clientX
                }}
                onTouchEnd={(event) => {
                    if (touchStart.current === null) return

                    const distance = touchStart.current - event.changedTouches[0].clientX

                    if (Math.abs(distance) > 40) moveSlide(distance > 0 ? 1 : -1)

                    touchStart.current = null
                }}
                onTouchCancel={() => {
                    touchStart.current = null
                }}
            >
                <div
                    className={styles.track}
                    style={{
                        transform: `translateX(-${position * 100}%)`,
                        transition: skipTransition ? 'none' : undefined,
                    }}
                    onTransitionEnd={(event) => {
                        if (event.target === event.currentTarget && event.propertyName === 'transform')
                            finishLoop()
                    }}
                >
                    {loopSlides.map((slide, index) => (
                        <div className={styles.slide} key={index} aria-hidden={index !== activeIndex + 1}>
                            <ForMateScreenshot src={slide.src} alt={slide.caption} />
                        </div>
                    ))}
                </div>

                <button
                    type="button"
                    className={`${styles.arrow} ${styles.prev}`}
                    aria-label="이전 이미지"
                    disabled={total < 2}
                    onClick={() => moveSlide(-1)}
                >
                    <span aria-hidden="true">‹</span>
                </button>
                <button
                    type="button"
                    className={`${styles.arrow} ${styles.next}`}
                    aria-label="다음 이미지"
                    disabled={total < 2}
                    onClick={() => moveSlide(1)}
                >
                    <span aria-hidden="true">›</span>
                </button>
            </div>

            {/* 슬라이드 선택 및 화면 설명 */}
            <div className={styles.dots} aria-label="이미지 선택">
                {slides.map((_, index) => (
                    <button
                        type="button"
                        className={index === activeIndex ? styles.activeDot : styles.dot}
                        key={index}
                        aria-label={`${index + 1}번째 이미지`}
                        aria-current={index === activeIndex ? 'true' : undefined}
                        onClick={() => selectSlide(index)}
                    />
                ))}
            </div>
            <button
                type="button"
                className={layout.autoPlayControl}
                aria-pressed={!autoPlay}
                onClick={() => setAutoPlay((previous) => !previous)}
            >
                {autoPlay ? '자동 재생 정지' : '자동 재생 시작'}
            </button>
            <figcaption className={styles.caption} aria-live={paused ? 'polite' : 'off'}>
                {slides[activeIndex].caption}
                <span>
                    {activeIndex + 1} / {slides.length}
                </span>
            </figcaption>
        </figure>
    )
}
