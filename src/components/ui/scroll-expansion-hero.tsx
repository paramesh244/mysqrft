import {
    useEffect,
    useRef,
    useState,
    type ReactNode,
    type TouchEvent,
    type WheelEvent,
} from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

// Adapted for Vite + React Router (no Next.js): next/image -> <img>, 'use client' removed.
// Themed to the mysqrft "Dusk" palette.

interface ScrollExpandMediaProps {
    mediaType?: 'video' | 'image'
    mediaSrc: string
    posterSrc?: string
    bgImageSrc: string
    title?: string
    date?: string
    scrollToExpand?: string
    textBlend?: boolean
    children?: ReactNode
    /** Render children pinned over the revealed media (bottom of the hero)
     *  instead of as a section below it. Fades in once fully expanded. */
    overlayContent?: boolean
}

const ScrollExpandMedia = ({
    mediaType = 'video',
    mediaSrc,
    posterSrc,
    bgImageSrc,
    title,
    date,
    scrollToExpand,
    textBlend,
    children,
    overlayContent,
}: ScrollExpandMediaProps) => {
    const [scrollProgress, setScrollProgress] = useState<number>(0)
    const [showContent, setShowContent] = useState<boolean>(false)
    const [mediaFullyExpanded, setMediaFullyExpanded] = useState<boolean>(false)
    const [touchStartY, setTouchStartY] = useState<number>(0)
    const [isMobileState, setIsMobileState] = useState<boolean>(false)
    const [viewport, setViewport] = useState<{ w: number; h: number }>({ w: 1920, h: 1080 })

    const sectionRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        setScrollProgress(0)
        setShowContent(false)
        setMediaFullyExpanded(false)
    }, [mediaType])

    // Reset when the page requests it (e.g. on route mount)
    useEffect(() => {
        const reset = () => {
            setScrollProgress(0)
            setShowContent(false)
            setMediaFullyExpanded(false)
        }
        window.addEventListener('resetSection', reset)
        return () => window.removeEventListener('resetSection', reset)
    }, [])

    // Allow the rest of the app (e.g. the navbar "AI" link) to skip the hero
    // reveal and release the scroll lock so it can jump to a lower section.
    useEffect(() => {
        const expand = () => {
            setScrollProgress(1)
            setShowContent(true)
            setMediaFullyExpanded(true)
        }
        window.addEventListener('expandHero', expand)
        return () => window.removeEventListener('expandHero', expand)
    }, [])

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            if (mediaFullyExpanded && e.deltaY < 0 && window.scrollY <= 5) {
                setMediaFullyExpanded(false)
                e.preventDefault()
            } else if (!mediaFullyExpanded) {
                e.preventDefault()
                const scrollDelta = e.deltaY * 0.0009
                const newProgress = Math.min(Math.max(scrollProgress + scrollDelta, 0), 1)
                setScrollProgress(newProgress)

                if (newProgress >= 1) {
                    setMediaFullyExpanded(true)
                    setShowContent(true)
                } else if (newProgress < 0.75) {
                    setShowContent(false)
                }
            }
        }

        const handleTouchStart = (e: TouchEvent) => {
            setTouchStartY(e.touches[0].clientY)
        }

        const handleTouchMove = (e: TouchEvent) => {
            if (!touchStartY) return

            const touchY = e.touches[0].clientY
            const deltaY = touchStartY - touchY

            if (mediaFullyExpanded && deltaY < -20 && window.scrollY <= 5) {
                setMediaFullyExpanded(false)
                e.preventDefault()
            } else if (!mediaFullyExpanded) {
                e.preventDefault()
                const scrollFactor = deltaY < 0 ? 0.008 : 0.005
                const scrollDelta = deltaY * scrollFactor
                const newProgress = Math.min(Math.max(scrollProgress + scrollDelta, 0), 1)
                setScrollProgress(newProgress)

                if (newProgress >= 1) {
                    setMediaFullyExpanded(true)
                    setShowContent(true)
                } else if (newProgress < 0.75) {
                    setShowContent(false)
                }

                setTouchStartY(touchY)
            }
        }

        const handleTouchEnd = (): void => {
            setTouchStartY(0)
        }

        const handleScroll = (): void => {
            if (!mediaFullyExpanded) {
                window.scrollTo(0, 0)
            }
        }

        window.addEventListener('wheel', handleWheel as unknown as EventListener, { passive: false })
        window.addEventListener('scroll', handleScroll as EventListener)
        window.addEventListener('touchstart', handleTouchStart as unknown as EventListener, { passive: false })
        window.addEventListener('touchmove', handleTouchMove as unknown as EventListener, { passive: false })
        window.addEventListener('touchend', handleTouchEnd as EventListener)

        return () => {
            window.removeEventListener('wheel', handleWheel as unknown as EventListener)
            window.removeEventListener('scroll', handleScroll as EventListener)
            window.removeEventListener('touchstart', handleTouchStart as unknown as EventListener)
            window.removeEventListener('touchmove', handleTouchMove as unknown as EventListener)
            window.removeEventListener('touchend', handleTouchEnd as EventListener)
        }
    }, [scrollProgress, mediaFullyExpanded, touchStartY])

    useEffect(() => {
        const checkIfMobile = (): void => {
            setIsMobileState(window.innerWidth < 768)
            setViewport({ w: window.innerWidth, h: window.innerHeight })
        }

        checkIfMobile()
        window.addEventListener('resize', checkIfMobile)

        return () => window.removeEventListener('resize', checkIfMobile)
    }, [])

    // Grow from a small card to a full-bleed, edge-to-edge fill of the viewport.
    const mediaWidth = 300 + scrollProgress * (viewport.w - 300)
    const mediaHeight = 400 + scrollProgress * (viewport.h - 400)
    const textTranslateX = scrollProgress * (isMobileState ? 180 : 150)

    // Intro (subtitle + scroll cue) fades out early; overlay content eases in over the last stretch.
    const introOpacity = Math.max(0, 1 - scrollProgress * 3)
    const contentReveal = Math.min(Math.max((scrollProgress - 0.6) / 0.4, 0), 1)

    const firstWord = title ? title.split(' ')[0] : ''
    const restOfTitle = title ? title.split(' ').slice(1).join(' ') : ''

    return (
        <div ref={sectionRef} className="overflow-x-hidden transition-colors duration-700 ease-in-out">
            <section className="relative flex min-h-[100dvh] flex-col items-center justify-start">
                <div className="relative flex min-h-[100dvh] w-full flex-col items-center">
                    <motion.div
                        className="absolute inset-0 z-0 h-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 - scrollProgress }}
                        transition={{ duration: 0.1 }}
                    >
                        <img
                            src={bgImageSrc}
                            alt="Background"
                            className="h-screen w-screen object-cover object-center"
                        />
                        {/* Dusk grade over the background for mood + header legibility */}
                        <div className="absolute inset-0 bg-linear-to-b from-ink/60 via-ink/25 to-ink/70" />
                    </motion.div>

                    <div className="container relative z-10 mx-auto flex flex-col items-center justify-start">
                        <div className="relative flex h-[100dvh] w-full flex-col items-center justify-center">
                            <div
                                className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 overflow-hidden transition-none"
                                style={{
                                    width: `${mediaWidth}px`,
                                    height: `${mediaHeight}px`,
                                    maxWidth: '100vw',
                                    maxHeight: '100vh',
                                    borderRadius: `${24 * (1 - scrollProgress)}px`,
                                    boxShadow: `0px 0px ${60 * (1 - scrollProgress)}px rgba(0, 0, 0, 0.5)`,
                                }}
                            >
                                {mediaType === 'video' ? (
                                    mediaSrc.includes('youtube.com') ? (
                                        <div className="relative h-full w-full pointer-events-none">
                                            <iframe
                                                width="100%"
                                                height="100%"
                                                src={
                                                    mediaSrc.includes('embed')
                                                        ? mediaSrc +
                                                          (mediaSrc.includes('?') ? '&' : '?') +
                                                          'autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1'
                                                        : mediaSrc.replace('watch?v=', 'embed/') +
                                                          '?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1&playlist=' +
                                                          mediaSrc.split('v=')[1]
                                                }
                                                className="h-full w-full rounded-xl"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            />
                                            <div className="absolute inset-0 z-10" style={{ pointerEvents: 'none' }} />
                                            <motion.div
                                                className="absolute inset-0 rounded-xl bg-ink/40"
                                                initial={{ opacity: 0.7 }}
                                                animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
                                                transition={{ duration: 0.2 }}
                                            />
                                        </div>
                                    ) : (
                                        <div className="relative h-full w-full pointer-events-none">
                                            <video
                                                src={mediaSrc}
                                                poster={posterSrc}
                                                autoPlay
                                                muted
                                                loop
                                                playsInline
                                                preload="auto"
                                                className="h-full w-full rounded-xl object-cover"
                                                controls={false}
                                                disablePictureInPicture
                                                disableRemotePlayback
                                            />
                                            <div className="absolute inset-0 z-10" style={{ pointerEvents: 'none' }} />
                                            <motion.div
                                                className="absolute inset-0 rounded-xl bg-ink/40"
                                                initial={{ opacity: 0.7 }}
                                                animate={{ opacity: 0.5 - scrollProgress * 0.3 }}
                                                transition={{ duration: 0.2 }}
                                            />
                                        </div>
                                    )
                                ) : (
                                    <div className="relative h-full w-full">
                                        <img
                                            src={mediaSrc}
                                            alt={title || 'Media content'}
                                            className="h-full w-full object-cover"
                                        />
                                        {/* Persistent dusk grade so the reveal always reads twilight */}
                                        <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/25 to-ink/45" />
                                        {/* Warm amber glow as the home reveals — "the lights come on" */}
                                        <motion.div
                                            className="absolute inset-0 bg-linear-to-t from-amber/30 via-transparent to-transparent"
                                            initial={{ opacity: 0.15 }}
                                            animate={{ opacity: 0.15 + scrollProgress * 0.3 }}
                                            transition={{ duration: 0.2 }}
                                        />
                                        <motion.div
                                            className="absolute inset-0 bg-ink"
                                            initial={{ opacity: 0.7 }}
                                            animate={{ opacity: 0.7 - scrollProgress * 0.35 }}
                                            transition={{ duration: 0.2 }}
                                        />
                                    </div>
                                )}
                            </div>

                            <div
                                className={`relative z-10 flex w-full flex-col items-center justify-center gap-4 text-center transition-none ${
                                    textBlend ? 'mix-blend-difference' : 'mix-blend-normal'
                                }`}
                            >
                                <motion.h2
                                    className="font-display text-5xl font-light text-linen transition-none md:text-6xl lg:text-7xl"
                                    style={{ transform: `translateX(-${textTranslateX}vw)` }}
                                >
                                    {firstWord}
                                </motion.h2>
                                <motion.h2
                                    className="text-center font-display text-5xl font-light italic text-linen transition-none md:text-6xl lg:text-7xl"
                                    style={{ transform: `translateX(${textTranslateX}vw)` }}
                                >
                                    {restOfTitle}
                                </motion.h2>
                            </div>

                            {/* Intro + scroll cue — grouped at the bottom, clear of the title; fades on scroll */}
                            {(date || scrollToExpand) && (
                                <div
                                    className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex flex-col items-center gap-7 px-6 transition-none md:bottom-12"
                                    style={{ opacity: introOpacity }}
                                >
                                    {date && (
                                        <p className="max-w-xl text-center font-display text-lg italic leading-relaxed text-linen/80 md:text-xl">
                                            {date}
                                        </p>
                                    )}
                                    {scrollToExpand && (
                                        <div className="flex flex-col items-center gap-1.5 text-linen/55">
                                            <span className="text-xs font-medium uppercase tracking-[0.24em]">
                                                {scrollToExpand}
                                            </span>
                                            <ChevronDown className="h-5 w-5 animate-scrollcue" />
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Overlay mode — content pinned over the revealed media, eases in with scroll */}
                            {overlayContent && (
                                <motion.div
                                    className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center px-6 pb-10 md:pb-14"
                                    animate={{
                                        opacity: contentReveal,
                                        y: (1 - contentReveal) * 48,
                                        scale: 0.96 + contentReveal * 0.04,
                                    }}
                                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                    style={{ pointerEvents: contentReveal > 0.9 ? 'auto' : 'none' }}
                                >
                                    <div className="pointer-events-auto w-full">{children}</div>
                                </motion.div>
                            )}
                        </div>

                        {!overlayContent && (
                            <motion.section
                                className="flex w-full flex-col px-8 py-10 md:px-16 lg:py-20"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: showContent ? 1 : 0 }}
                                transition={{ duration: 0.7 }}
                            >
                                {children}
                            </motion.section>
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ScrollExpandMedia
