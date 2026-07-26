import React from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'

interface RevealProps {
    children: React.ReactNode
    /** Stagger delay in seconds. */
    delay?: number
    /** Direction the content travels from. */
    from?: 'up' | 'down' | 'left' | 'right' | 'none'
    className?: string
    /** Animate once when scrolled into view (default) or every time. */
    once?: boolean
    as?: 'div' | 'li' | 'span'
}

const offset = 28

/**
 * Scroll-triggered fade + travel. Honors prefers-reduced-motion: when set,
 * content simply appears with no movement.
 */
export const Reveal = ({
    children,
    delay = 0,
    from = 'up',
    className,
    once = true,
    as = 'div',
}: RevealProps) => {
    const reduce = useReducedMotion()

    const initial =
        from === 'none' || reduce
            ? { opacity: 0 }
            : {
                  opacity: 0,
                  y: from === 'up' ? offset : from === 'down' ? -offset : 0,
                  x: from === 'left' ? offset : from === 'right' ? -offset : 0,
                  scale: 0.985,
              }

    const variants: Variants = {
        hidden: initial,
        show: {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
        },
    }

    const MotionTag = motion[as]

    return (
        <MotionTag
            className={className}
            variants={variants}
            initial="hidden"
            whileInView="show"
            viewport={{ once, margin: '-80px' }}
        >
            {children}
        </MotionTag>
    )
}
