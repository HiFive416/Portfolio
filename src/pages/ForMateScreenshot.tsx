import theme from './ForMateTheme.module.css'

// 원본 JPEG를 변경하지 않고 화면에 표시할 부분만 잘라냅니다.
const crops = {
    cover: { sourceWidth: 1918, x: 295, y: 260, width: 1320, height: 743 },
    main: { sourceWidth: 1915, x: 280, y: 147, width: 1350, height: 879 },
    registration: { sourceWidth: 1919, x: 470, y: 280, width: 966, height: 440 },
    ranking: { sourceWidth: 1918, x: 313, y: 508, width: 955, height: 460 },
    history: { sourceWidth: 1917, x: 313, y: 595, width: 632, height: 230 },
} as const

type ScreenshotCrop = keyof typeof crops

type ScreenshotProps = {
    src: string
    alt: string
    crop?: ScreenshotCrop
    className?: string
    eager?: boolean
}

// 기본은 브라우저 상단을 제외한 전체 화면, 카드에서는 기능 부분만 확대합니다.
export default function ForMateScreenshot({ src, alt, crop, className, eager = false }: ScreenshotProps) {
    const area = crop ? crops[crop] : undefined

    return (
        <div
            className={[theme.screenshot, className].filter(Boolean).join(' ')}
            style={area ? { aspectRatio: `${area.width} / ${area.height}` } : undefined}
        >
            <img
                src={src}
                alt={alt}
                draggable={false}
                loading={eager ? 'eager' : 'lazy'}
                decoding="async"
                style={area ? {
                    width: `${area.sourceWidth / area.width * 100}%`,
                    height: 'auto',
                    left: `${-area.x / area.width * 100}%`,
                    top: `${-area.y / area.height * 100}%`,
                } : undefined}
            />
        </div>
    )
}
