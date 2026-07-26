import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../design-system/Button'

interface AIOrbProps {
    /** Diameter in px. */
    size?: number
    /** When true, concentric voice ripples emanate (listening/speaking). */
    active?: boolean
    className?: string
}

/**
 * The living amber orb — the AI's presence and a literal light source that
 * echoes the hero's "lights on". Breathes continuously; emits ripples when
 * active. Fully static under reduced-motion.
 */
export const AIOrb = ({ size = 120, active = false, className }: AIOrbProps) => {
    const reduce = useReducedMotion()

    return (
        <div className={cn('relative', className)} style={{ width: size, height: size }}>
            {/* Voice ripples — only while listening/speaking */}
            {active &&
                !reduce &&
                [0, 1, 2].map((i) => (
                    <motion.span
                        key={i}
                        aria-hidden
                        className="absolute inset-0 rounded-full border border-amber/40"
                        initial={{ scale: 1, opacity: 0.5 }}
                        animate={{ scale: 2.3, opacity: 0 }}
                        transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            delay: i * 0.8,
                            ease: 'easeOut',
                        }}
                    />
                ))}

            {/* Ambient halo */}
            <motion.div
                aria-hidden
                className="absolute inset-0 rounded-full"
                style={{ boxShadow: '0 0 70px -4px rgba(242,200,121,0.5)' }}
                animate={reduce ? undefined : { opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Core sphere — warm radial gradient with an off-centre highlight */}
            <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                    background:
                        'radial-gradient(circle at 35% 28%, #F9E3B0 0%, #F2C879 32%, #E8B15C 60%, #C97B54 100%)',
                }}
                animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Inner sheen for depth */}
            <div
                aria-hidden
                className="absolute inset-0 rounded-full mix-blend-screen"
                style={{
                    background:
                        'radial-gradient(circle at 32% 25%, rgba(255,255,255,0.55), transparent 42%)',
                }}
            />
        </div>
    )
}
