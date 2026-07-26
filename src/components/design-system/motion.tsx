import React, { useEffect, useRef, useState } from 'react'
import {
    motion,
    useInView,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useTransform,
    animate,
    type Variants,
    type MotionValue,
} from 'framer-motion'

/**
 * Shared motion vocabulary for the page below the hero.
 * One easing family, one set of timings — so every section reads as one
 * authored piece rather than scattered effects.
 */

/** Expo-out — the hero's signature easing. Used for arrivals. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const
/** Scrub/parallax easing — tied to the finger, not springy. */
export const EASE_SCRUB = [0.65, 0, 0.35, 1] as const

const defaultViewport = { once: true, margin: '-80px' } as const

/* ------------------------------------------------------------------ *
 * Stagger — orchestration container.                                  *
 * Wrap a group of <StaggerItem>s; children arrive in sequence rather  *
 * than all at once, giving depth through timing (the "two-layer       *
 * reveal" that fixes the flat single-fade).                           *
 * ------------------------------------------------------------------ */
interface StaggerProps extends React.HTMLAttributes<HTMLElement> {
    /** Seconds between each child. */
    stagger?: number
    /** Delay before the first child. */
    delayChildren?: number
    /** 1 = first child first (default), -1 = last child first. */
    direction?: 1 | -1
    as?: 'div' | 'ul' | 'section' | 'span'
    once?: boolean
}

export const Stagger = ({
    children,
    className,
    stagger = 0.08,
    delayChildren = 0,
    direction = 1,
    as = 'div',
    once = true,
    ...props
}: StaggerProps) => {
    const MotionTag = motion[as]
    const variants: Variants = {
        hidden: {},
        show: {
            transition: { staggerChildren: stagger, delayChildren, staggerDirection: direction },
        },
    }
    return (
        <MotionTag
            className={className}
            variants={variants}
            initial="hidden"
            whileInView="show"
            viewport={{ ...defaultViewport, once }}
            {...(props as object)}
        >
            {children}
        </MotionTag>
    )
}

/* ------------------------------------------------------------------ *
 * StaggerItem — a single orchestrated child.                          *
 * Rises + fades + settles from a slight scale. Transform props are    *
 * stripped automatically under reduced-motion via <MotionConfig>.     *
 * ------------------------------------------------------------------ */
interface StaggerItemProps extends React.HTMLAttributes<HTMLElement> {
    from?: 'up' | 'down' | 'left' | 'right' | 'none'
    /** Small initial tilt in degrees that settles to flat. */
    tilt?: number
    as?: 'div' | 'li' | 'span'
    duration?: number
}

const travel = 26

export const StaggerItem = ({
    children,
    className,
    from = 'up',
    tilt = 0,
    duration = 0.7,
    as = 'div',
    ...props
}: StaggerItemProps) => {
    const MotionTag = motion[as]
    const variants: Variants = {
        hidden: {
            opacity: 0,
            y: from === 'up' ? travel : from === 'down' ? -travel : 0,
            x: from === 'left' ? travel : from === 'right' ? -travel : 0,
            rotate: tilt,
            scale: 0.98,
        },
        show: {
            opacity: 1,
            y: 0,
            x: 0,
            rotate: 0,
            scale: 1,
            transition: { duration, ease: EASE_OUT },
        },
    }
    return (
        <MotionTag className={className} variants={variants} {...(props as object)}>
            {children}
        </MotionTag>
    )
}

/* ------------------------------------------------------------------ *
 * useParallax — scroll-linked vertical drift.                         *
 * Attach `ref` to the element that scrolls through the viewport and   *
 * bind the returned `y` to an inner layer so it drifts slower/faster  *
 * than its frame. Flat under reduced-motion.                          *
 * ------------------------------------------------------------------ */
export function useParallax(distance = 60): {
    ref: React.RefObject<HTMLDivElement | null>
    y: MotionValue<number>
} {
    const ref = useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    })
    const d = reduce ? 0 : distance
    const y = useTransform(scrollYProgress, [0, 1], [d, -d])
    return { ref, y }
}

/* ------------------------------------------------------------------ *
 * CountUp — animates a number from 0 to `value` when scrolled into    *
 * view. Shows the final value immediately under reduced-motion.       *
 * ------------------------------------------------------------------ */
interface CountUpProps {
    value: number
    /** Format the current value for display (e.g. add ₹, commas). */
    format?: (v: number) => string
    duration?: number
    className?: string
}

export const CountUp = ({ value, format, duration = 1.6, className }: CountUpProps) => {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true, margin: '-80px' })
    const reduce = useReducedMotion()
    const mv = useMotionValue(0)
    const [display, setDisplay] = useState(reduce ? value : 0)

    useEffect(() => {
        if (!inView) return
        if (reduce) {
            setDisplay(value)
            return
        }
        const controls = animate(mv, value, {
            duration,
            ease: EASE_OUT,
            onUpdate: (v) => setDisplay(v),
        })
        return controls.stop
    }, [inView, value, reduce, duration, mv])

    return (
        <span ref={ref} className={className}>
            {format ? format(display) : Math.round(display).toLocaleString('en-IN')}
        </span>
    )
}
