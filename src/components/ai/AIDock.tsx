import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { AIOrb } from './AIOrb'
import { AIExperience } from './AIExperience'
import { EASE_OUT } from '../design-system/motion'

/**
 * Persistent AI entry point on every page. Hidden under the hero, eases in
 * once scrolled, tucks on scroll-down and returns on scroll-up (like the
 * header), and morphs into the Talk/Chat panel on click.
 */
export const AIDock = () => {
    const [open, setOpen] = useState(false)
    const [visible, setVisible] = useState(false)
    const [tucked, setTucked] = useState(false)
    const lastY = useRef(0)
    const reduce = useReducedMotion()

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY
            setVisible(y > 160)
            setTucked(y > lastY.current && y > 240)
            lastY.current = y
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const show = visible || open

    return (
        <div className="fixed bottom-6 right-6 z-[55] flex flex-col items-end gap-3">
            <AnimatePresence>
                {open && (
                    <motion.div
                        role="dialog"
                        aria-label="AI assistant"
                        initial={{ opacity: 0, scale: 0.9, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 16 }}
                        transition={{ duration: 0.3, ease: EASE_OUT }}
                        style={{ transformOrigin: 'bottom right' }}
                        className="glass-strong w-[min(88vw,380px)] rounded-3xl border border-hairline p-4 shadow-deep"
                    >
                        <div className="mb-1 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <AIOrb size={26} />
                                <span className="font-display text-lg text-linen">Ask mysqrft AI</span>
                            </div>
                            <button
                                onClick={() => setOpen(false)}
                                aria-label="Close assistant"
                                className="rounded-full p-1.5 text-muted transition-colors hover:bg-white/5 hover:text-linen"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <AIExperience defaultMode="chat" compact />
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}
                aria-expanded={open}
                initial={false}
                animate={{
                    opacity: show ? 1 : 0,
                    scale: show ? (tucked && !open ? 0.85 : 1) : 0.6,
                    y: show ? 0 : 24,
                    pointerEvents: show ? 'auto' : 'none',
                }}
                whileHover={reduce ? undefined : { scale: 1.05 }}
                whileTap={reduce ? undefined : { scale: 0.95 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
                className="group inline-flex items-center gap-3 rounded-full border border-hairline bg-ink/60 py-2 pl-2 pr-5 backdrop-blur-xl"
            >
                <AIOrb size={40} active={!open} />
                <span className="text-sm font-medium text-linen">
                    {open ? 'Close' : 'Ask AI'}
                </span>
            </motion.button>
        </div>
    )
}
