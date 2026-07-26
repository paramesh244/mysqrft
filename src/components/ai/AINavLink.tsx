import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { cn } from '../design-system/Button'

const SEEN_KEY = 'mysqrft_ai_seen'

const getSeen = () => {
    try {
        return localStorage.getItem(SEEN_KEY) === '1'
    } catch {
        return false
    }
}

/** Scroll to the home AI section, releasing the hero scroll-lock first. */
export function useScrollToAI() {
    const navigate = useNavigate()
    const location = useLocation()
    return useCallback(() => {
        const doScroll = () => {
            // Skip the hero reveal + unlock page scroll (see scroll-expansion-hero).
            window.dispatchEvent(new Event('expandHero'))
            window.setTimeout(() => {
                document
                    .getElementById('ai-assistant')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }, 60)
        }
        if (location.pathname !== '/') {
            navigate('/')
            window.setTimeout(doScroll, 320) // let Home mount first
        } else {
            doScroll()
        }
    }, [navigate, location.pathname])
}

interface AINavLinkProps {
    variant?: 'desktop' | 'mobile'
    /** Called after the AI link fires (e.g. to close the mobile menu). */
    onNavigate?: () => void
}

export const AINavLink = ({ variant = 'desktop', onNavigate }: AINavLinkProps) => {
    const scrollToAI = useScrollToAI()
    const reduce = useReducedMotion()
    const [seen, setSeen] = useState(true) // assume seen until we read storage
    const [showTip, setShowTip] = useState(false)

    // First visit: light it up and surface a one-time tooltip.
    useEffect(() => {
        const alreadySeen = getSeen()
        setSeen(alreadySeen)
        if (!alreadySeen && variant === 'desktop') {
            setShowTip(true)
            const t = window.setTimeout(() => setShowTip(false), 6000)
            return () => window.clearTimeout(t)
        }
    }, [variant])

    const markSeen = () => {
        try {
            localStorage.setItem(SEEN_KEY, '1')
        } catch {
            /* storage unavailable — highlight simply shows again next load */
        }
        setSeen(true)
        setShowTip(false)
    }

    const handle = () => {
        markSeen()
        scrollToAI()
        onNavigate?.()
    }

    const highlight = !seen

    if (variant === 'mobile') {
        return (
            <button
                onClick={handle}
                className="flex items-center justify-between gap-2 border-b border-hairline py-3 text-left font-display text-2xl text-amber"
            >
                <span className="inline-flex items-center gap-2">
                    <Sparkles className="h-5 w-5" /> Ask AI
                </span>
                {highlight && (
                    <span className="rounded-full bg-amber px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                        New
                    </span>
                )}
            </button>
        )
    }

    return (
        <div className="relative">
            <button
                onClick={handle}
                aria-label="Ask the AI assistant"
                className={cn(
                    'relative inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[13px] font-medium uppercase tracking-[0.14em] transition-all duration-300',
                    'border-amber/40 text-amber hover:bg-amber/10'
                )}
            >
                {/* First-visit pulse ring */}
                {highlight && !reduce && (
                    <motion.span
                        aria-hidden
                        className="absolute inset-0 rounded-full border border-amber"
                        initial={{ opacity: 0.6, scale: 1 }}
                        animate={{ opacity: 0, scale: 1.35 }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                    />
                )}
                <Sparkles className="h-4 w-4" />
                <span>Ask AI</span>
                {/* New dot */}
                {highlight && (
                    <span className="relative flex h-2 w-2">
                        {!reduce && (
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
                        )}
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
                    </span>
                )}
            </button>

            {/* One-time tooltip on first load */}
            <AnimatePresence>
                {showTip && (
                    <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3 }}
                        className="glass-strong absolute right-0 top-full z-50 mt-3 w-56 rounded-2xl border border-hairline p-3 text-left shadow-deep"
                    >
                        <span
                            aria-hidden
                            className="absolute -top-1.5 right-6 h-3 w-3 rotate-45 border-l border-t border-hairline bg-surface/80"
                        />
                        <p className="font-display text-sm text-linen">Meet your AI assistant</p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                            Talk or chat about any home, price or neighbourhood — instantly.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
