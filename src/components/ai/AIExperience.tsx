import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { Phone, MessageSquare, Send, Mic } from 'lucide-react'
import { AIOrb } from './AIOrb'
import { cn } from '../design-system/Button'
import { EASE_OUT } from '../design-system/motion'

type Mode = 'talk' | 'chat'

// Direct line to the AI assistant (dial-in).
const AI_PHONE = '+919008336132'
const AI_PHONE_DISPLAY = '+91 90083 36132'

const SUGGESTIONS = [
    '3 BHK in Whitefield under ₹2 Cr?',
    'Is now a good time to buy?',
    'Homes near good schools',
    'What would my EMI be?',
]

// Canned, on-brand replies — this is a presentation mock, not a live model.
const REPLY: Record<string, string> = {
    '3 BHK in Whitefield under ₹2 Cr?':
        'I found 14 in Whitefield under ₹2 Cr — three just came on this week. Want me to line up viewings?',
    'Is now a good time to buy?':
        'Prices there are up 12.5% this year but easing lately. For a 3–5 year horizon, it still looks sound.',
    'Homes near good schools':
        'Sarjapur Road and HSR pair well-rated schools with newer stock. Shall I filter to those?',
    'What would my EMI be?':
        'On ₹1.8 Cr at 8.4% over 20 years, roughly ₹1.55L a month. I can arrange a better rate.',
}

const genericReply = (q: string) =>
    `Good question — “${q.replace(/[?.]$/, '')}”. Let me pull a few homes that fit and walk you through them.`

/* Types out text char-by-char; shows it whole under reduced-motion. */
const Typewriter = ({ text, speed = 20 }: { text: string; speed?: number }) => {
    const reduce = useReducedMotion()
    const [n, setN] = useState(reduce ? text.length : 0)
    useEffect(() => {
        if (reduce) return setN(text.length)
        setN(0)
        let i = 0
        const id = window.setInterval(() => {
            i += 1
            setN(i)
            if (i >= text.length) window.clearInterval(id)
        }, speed)
        return () => window.clearInterval(id)
    }, [text, speed, reduce])
    return (
        <>
            {text.slice(0, n)}
            {n < text.length && <span className="ml-0.5 inline-block animate-pulse text-amber">▍</span>}
        </>
    )
}

/* Reactive voice bars — a live "it hears you" waveform. */
const Waveform = () => {
    const reduce = useReducedMotion()
    return (
        <div className="flex h-10 items-center gap-1.5">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <motion.span
                    key={i}
                    className="w-1.5 rounded-full bg-amber"
                    style={{ height: '100%', transformOrigin: 'center' }}
                    animate={reduce ? { scaleY: 0.4 } : { scaleY: [0.25, 1, 0.45, 0.8, 0.3] }}
                    transition={{
                        duration: 0.9 + (i % 4) * 0.18,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.08,
                    }}
                />
            ))}
        </div>
    )
}

interface Msg {
    id: number
    role: 'user' | 'ai'
    text: string
}

interface AIExperienceProps {
    defaultMode?: Mode
    /** Tighter paddings/heights for the floating dock. */
    compact?: boolean
}

export const AIExperience = ({ defaultMode = 'chat', compact = false }: AIExperienceProps) => {
    const [mode, setMode] = useState<Mode>(defaultMode)
    const [messages, setMessages] = useState<Msg[]>([
        { id: 0, role: 'ai', text: 'Hi — I know every listing on mysqrft. What are you looking for?' },
    ])
    const [input, setInput] = useState('')
    const nextId = useRef(1)
    const threadRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight, behavior: 'smooth' })
    }, [messages, mode])

    const ask = (q: string) => {
        const text = q.trim()
        if (!text) return
        const userId = nextId.current++
        const aiId = nextId.current++
        setMessages((m) => [...m, { id: userId, role: 'user', text }])
        setInput('')
        window.setTimeout(() => {
            setMessages((m) => [...m, { id: aiId, role: 'ai', text: REPLY[text] ?? genericReply(text) }])
        }, 450)
    }

    return (
        <div className="flex flex-col">
            {/* Mode switch */}
            <div className="flex gap-1 rounded-full border border-hairline bg-ink/40 p-1">
                {(['chat', 'talk'] as Mode[]).map((m) => {
                    const on = mode === m
                    return (
                        <button
                            key={m}
                            onClick={() => setMode(m)}
                            className={cn(
                                'relative flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                                on ? 'text-ink' : 'text-muted hover:text-linen'
                            )}
                        >
                            {on && (
                                <motion.span
                                    layoutId={`ai-tab-${compact ? 'dock' : 'section'}`}
                                    className="absolute inset-0 rounded-full bg-amber"
                                    transition={{ duration: 0.3, ease: EASE_OUT }}
                                />
                            )}
                            <span className="relative z-10 inline-flex items-center gap-2">
                                {m === 'chat' ? <MessageSquare className="h-4 w-4" /> : <Phone className="h-4 w-4" />}
                                {m === 'chat' ? 'Chat' : 'Talk'}
                            </span>
                        </button>
                    )
                })}
            </div>

            <AnimatePresence mode="wait">
                {mode === 'chat' ? (
                    <motion.div
                        key="chat"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: EASE_OUT }}
                        className="mt-4"
                    >
                        <div
                            ref={threadRef}
                            className={cn(
                                'hide-scrollbar flex flex-col gap-3 overflow-y-auto pr-1',
                                compact ? 'h-56' : 'h-72'
                            )}
                        >
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.4, ease: EASE_OUT }}
                                    className={cn(
                                        'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                                        msg.role === 'user'
                                            ? 'self-end bg-amber/15 text-linen'
                                            : 'self-start border border-hairline bg-raised text-linen/90'
                                    )}
                                >
                                    {msg.role === 'ai' ? <Typewriter text={msg.text} /> : msg.text}
                                </motion.div>
                            ))}
                        </div>

                        {/* Suggested prompts that type themselves in */}
                        <div className="mt-3 flex flex-wrap gap-2">
                            {SUGGESTIONS.map((s, i) => (
                                <motion.button
                                    key={s}
                                    onClick={() => ask(s)}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: 0.15 + i * 0.08, ease: EASE_OUT }}
                                    className="rounded-full border border-hairline px-3 py-1.5 text-xs text-muted transition-colors hover:border-amber/50 hover:text-amber"
                                >
                                    {s}
                                </motion.button>
                            ))}
                        </div>

                        {/* Input */}
                        <form
                            onSubmit={(e) => {
                                e.preventDefault()
                                ask(input)
                            }}
                            className="mt-3 flex items-center gap-2"
                        >
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Ask about any home…"
                                className="h-11 w-full rounded-full border border-hairline bg-white/3 px-4 text-sm text-linen placeholder:text-faint focus:border-amber/60 focus:outline-none"
                            />
                            <button
                                type="submit"
                                aria-label="Send"
                                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber text-ink transition-colors hover:bg-amber-deep"
                            >
                                <Send className="h-4 w-4" />
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="talk"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: EASE_OUT }}
                        className={cn('mt-4 flex flex-col items-center justify-center gap-6', compact ? 'py-6' : 'py-10')}
                    >
                        <AIOrb size={compact ? 96 : 132} active />
                        <div className="text-center">
                            <p className="font-display text-xl text-linen">Listening…</p>
                            <p className="mt-1 text-sm text-muted">Ask anything — prices, areas, paperwork.</p>
                        </div>
                        <Waveform />
                        <button
                            className={cn(
                                'inline-flex items-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors',
                                'h-12 bg-amber text-ink hover:bg-amber-deep'
                            )}
                        >
                            <Mic className="h-4 w-4" /> Tap to speak
                        </button>

                        {/* Prefer the phone? Dial the assistant directly. */}
                        <div className="flex w-full items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-faint">
                            <span className="h-px flex-1 bg-hairline" />
                            or call us
                            <span className="h-px flex-1 bg-hairline" />
                        </div>
                        <a
                            href={`tel:${AI_PHONE}`}
                            className="inline-flex h-12 items-center gap-2 rounded-full border border-hairline px-6 text-sm text-linen transition-all hover:border-amber/60 hover:text-amber"
                        >
                            <Phone className="h-4 w-4" /> {AI_PHONE_DISPLAY}
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
