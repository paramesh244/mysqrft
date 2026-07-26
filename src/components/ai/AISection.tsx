import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MessageSquare, PhoneCall } from 'lucide-react'
import { Section } from '../design-system/Section'
import { Eyebrow } from '../design-system/Eyebrow'
import { Reveal } from '../design-system/Reveal'
import { Modal } from '../Modal'
import { AIOrb } from './AIOrb'
import { AIExperience } from './AIExperience'
import { EASE_OUT } from '../design-system/motion'

// Prompt bubbles that drift around the orb, hinting at what it can answer.
const FLOATERS = [
    { text: '3 BHK in Whitefield?', className: 'left-0 top-6', delay: 0.5 },
    { text: 'Is now a good time to buy?', className: 'right-0 top-1/3', delay: 0.8 },
    { text: 'What would my EMI be?', className: 'bottom-8 left-8', delay: 1.1 },
]

export const AISection = () => {
    const [mode, setMode] = useState<'talk' | 'chat' | null>(null)

    return (
        <Section id="ai-assistant" spacing="lg" className="relative scroll-mt-28 overflow-hidden">
            {/* Light the orb casts outward, revealing the section */}
            <motion.div
                aria-hidden
                className="pointer-events-none absolute right-[-10%] top-1/2 -z-0 h-[560px] w-[560px] -translate-y-1/2 rounded-full"
                style={{
                    background:
                        'radial-gradient(circle, rgba(242,200,121,0.16), rgba(201,123,84,0.06) 45%, transparent 70%)',
                }}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 1.2, ease: EASE_OUT }}
            />

            <div className="relative grid items-center gap-14 lg:grid-cols-2">
                {/* Copy — revealed a beat after the orb ignites */}
                <div>
                    <Reveal delay={0.35}>
                        <Eyebrow>Now with AI</Eyebrow>
                    </Reveal>
                    <Reveal delay={0.45}>
                        <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight text-linen md:text-5xl">
                            Talk to someone who knows <span className="italic text-amber">every listing.</span>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.55}>
                        <p className="mt-6 max-w-md text-base leading-relaxed text-linen/70">
                            Ask out loud or type — our assistant knows every home, price trend and
                            neighbourhood on mysqrft, and answers like someone who's walked them all.
                        </p>
                    </Reveal>
                    <Reveal delay={0.65}>
                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <button
                                onClick={() => setMode('talk')}
                                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-amber px-8 text-[15px] font-semibold text-ink shadow-[0_0_32px_-8px_rgba(242,200,121,0.5)] transition-all hover:bg-amber-deep active:scale-[0.97]"
                            >
                                <Phone className="h-4 w-4" /> Talk with AI
                            </button>
                            <button
                                onClick={() => setMode('chat')}
                                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-hairline px-8 text-[15px] text-linen transition-all hover:border-amber/60 hover:text-amber active:scale-[0.97]"
                            >
                                <MessageSquare className="h-4 w-4" /> Chat with AI
                            </button>
                        </div>
                    </Reveal>
                    <Reveal delay={0.75}>
                        <a
                            href="tel:+919008336132"
                            className="mt-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-amber"
                        >
                            <PhoneCall className="h-4 w-4 text-amber" />
                            Prefer the phone? Call <span className="text-linen">+91 90083 36132</span>
                        </a>
                    </Reveal>
                </div>

                {/* Orb — ignites first, drifting prompt bubbles around it */}
                <div className="relative flex min-h-[360px] items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.9, ease: EASE_OUT }}
                    >
                        <button
                            onClick={() => setMode('talk')}
                            aria-label="Talk with the AI assistant"
                            className="rounded-full"
                        >
                            <AIOrb size={190} active />
                        </button>
                    </motion.div>

                    {FLOATERS.map((f) => (
                        <motion.div
                            key={f.text}
                            className={`absolute ${f.className} glass rounded-2xl px-4 py-2 text-sm text-linen/90`}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-100px' }}
                            transition={{ duration: 0.6, delay: f.delay, ease: EASE_OUT }}
                        >
                            <motion.span
                                className="inline-block"
                                animate={{ y: [0, -6, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: f.delay }}
                            >
                                {f.text}
                            </motion.span>
                        </motion.div>
                    ))}
                </div>
            </div>

            <Modal
                isOpen={mode !== null}
                onClose={() => setMode(null)}
                title={mode === 'talk' ? 'Talk with AI' : 'Chat with AI'}
            >
                {mode && <AIExperience defaultMode={mode} />}
            </Modal>
        </Section>
    )
}
