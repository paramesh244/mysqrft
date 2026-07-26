import { useRef, useState } from 'react'
import {
    motion,
    useAnimationFrame,
    useMotionValue,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
    useReducedMotion,
} from 'framer-motion'
import { Eyebrow } from '../design-system/Eyebrow'
import { Reveal } from '../design-system/Reveal'

const builders = [
    'Prestige Group',
    'Sobha',
    'Godrej Properties',
    'Brigade Group',
    'DLF',
    'Puravankara',
    'Embassy',
    'Total Environment',
]

const wrap = (min: number, max: number, v: number) => {
    const range = max - min
    return ((((v - min) % range) + range) % range) + min
}

export const PremiumBuilders = () => {
    const reduce = useReducedMotion()
    const hovering = useRef(false)
    const [dim, setDim] = useState(false)

    // Base drift, accelerated by scroll velocity — the row responds to the reader.
    const baseX = useMotionValue(0)
    const { scrollY } = useScroll()
    const scrollVelocity = useVelocity(scrollY)
    const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
    const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)

    useAnimationFrame((_, delta) => {
        if (reduce) return
        let moveBy = -1.1 * (delta / 1000) // percent/sec, drifting left
        moveBy += moveBy * Math.abs(velocityFactor.get())
        if (hovering.current) moveBy *= 0.3 // slow, don't stop, near the cursor
        baseX.set(baseX.get() + moveBy)
    })

    return (
        <section className="relative border-y border-hairline py-10">
            <Reveal>
                <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
                    <div className="flex flex-col gap-8 md:flex-row md:items-center">
                        <Eyebrow className="shrink-0">Trusted developers</Eyebrow>

                        {/* Fading marquee of builder names */}
                        <div
                            className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
                            onMouseEnter={() => { hovering.current = true; setDim(true) }}
                            onMouseLeave={() => { hovering.current = false; setDim(false) }}
                        >
                            <motion.div
                                className="flex w-max items-center gap-12"
                                style={reduce ? undefined : { x }}
                            >
                                {[...builders, ...builders].map((name, i) => (
                                    <span
                                        key={i}
                                        className={`whitespace-nowrap font-display text-xl transition-all duration-300 hover:!text-linen hover:!opacity-100 ${
                                            dim ? 'text-muted/40' : 'text-muted/70'
                                        }`}
                                    >
                                        {name}
                                    </span>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </Reveal>
        </section>
    )
}
