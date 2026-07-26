import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, UserCheck, Calculator, FileText, BookOpen, ArrowUpRight } from 'lucide-react'
import { EASE_OUT } from '../design-system/motion'
import { Modal } from '../Modal'
import { Button } from '../design-system/Button'
import { Input } from '../design-system/Input'
import { Section } from '../design-system/Section'
import { Eyebrow } from '../design-system/Eyebrow'
import { Reveal } from '../design-system/Reveal'
import { FormSuccess } from '../design-system/FormSuccess'

const services = [
    { icon: Calendar, title: 'Book a site visit', desc: 'A quiet, guided tour — at your pace', type: 'site-visit' },
    { icon: UserCheck, title: 'Personal consultation', desc: 'Expert advice, tailored to you', type: 'callback' },
    { icon: Calculator, title: 'Home loan help', desc: 'The best rates, arranged for you', type: 'callback' },
    { icon: FileText, title: 'Legal advisory', desc: 'Verification and paperwork, handled', type: 'callback' },
    { icon: BookOpen, title: 'Property guide', desc: 'Everything you need to buy well', type: 'guide' },
] as const

const selectClass =
    'w-full rounded-xl border border-hairline bg-white/3 px-4 py-3 text-sm text-linen outline-none focus:border-amber/60'

export const Services = () => {
    const [activeModal, setActiveModal] = useState<string | null>(null)
    const [submitted, setSubmitted] = useState(false)
    const [formData, setFormData] = useState({
        name: '', mobile: '', date: '', time: '', propertyType: 'apartment', preferredTime: 'morning',
    })

    const close = () => {
        setActiveModal(null)
        setSubmitted(false)
        setFormData({ name: '', mobile: '', date: '', time: '', propertyType: 'apartment', preferredTime: 'morning' })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted(true)
    }

    const renderModalContent = (service: typeof services[number]) => {
        if (submitted) return <FormSuccess />

        if (service.type === 'guide') {
            return (
                <div className="space-y-4">
                    <p className="text-muted">
                        Comprehensive guides on buying, home loans, and legal documentation — written in plain language.
                    </p>
                    <div className="space-y-3">
                        {['First-time buyer guide', 'Home loan guide', 'Legal documentation guide'].map((g) => (
                            <div key={g} className="rounded-xl border border-hairline bg-white/3 p-4">
                                <h3 className="font-display text-lg text-linen">{g}</h3>
                            </div>
                        ))}
                    </div>
                    <Button size="lg" className="w-full" onClick={close}>Close</Button>
                </div>
            )
        }

        return (
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input label="Full name" value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name" required />
                <Input label="Mobile number" type="tel" value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="Your number" required />

                {service.type === 'site-visit' ? (
                    <>
                        <div className="grid grid-cols-2 gap-4">
                            <Input label="Preferred date" type="date" value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
                            <Input label="Preferred time" type="time" value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })} required />
                        </div>
                        <div>
                            <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">Property type</label>
                            <select className={selectClass} value={formData.propertyType}
                                onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}>
                                <option className="bg-surface" value="apartment">Apartment</option>
                                <option className="bg-surface" value="villa">Villa</option>
                                <option className="bg-surface" value="plot">Plot</option>
                            </select>
                        </div>
                    </>
                ) : (
                    <div>
                        <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">Preferred time</label>
                        <select className={selectClass} value={formData.preferredTime}
                            onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}>
                            <option className="bg-surface" value="morning">Morning (9 AM – 12 PM)</option>
                            <option className="bg-surface" value="afternoon">Afternoon (12 – 4 PM)</option>
                            <option className="bg-surface" value="evening">Evening (4 – 7 PM)</option>
                        </select>
                    </div>
                )}

                <Button type="submit" size="lg" className="w-full">
                    {service.type === 'site-visit' ? 'Confirm site visit' : 'Request callback'}
                </Button>
            </form>
        )
    }

    return (
        <Section spacing="md">
            <div className="mb-12">
                <Eyebrow>How we help</Eyebrow>
                <h2 className="mt-4 font-display text-4xl md:text-5xl text-linen">
                    Every step, <span className="italic text-amber">held with care.</span>
                </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                {services.map((s, i) => (
                    <Reveal key={s.title} delay={i * 0.06}>
                        <button
                            onClick={() => { setSubmitted(false); setActiveModal(s.title) }}
                            className="group flex h-full w-full flex-col items-start rounded-2xl border border-hairline bg-raised p-6 text-left transition-all duration-300 hover:border-amber/30 hover:-translate-y-1"
                        >
                            {/* Each chip lights up in sequence — "lighting every step" */}
                            <motion.div
                                className="flex h-11 w-11 items-center justify-center rounded-full bg-amber/12 text-amber"
                                initial={{ opacity: 0, scale: 0.6 }}
                                whileInView={{
                                    opacity: 1,
                                    scale: 1,
                                    boxShadow: [
                                        '0 0 0 0 rgba(242,200,121,0)',
                                        '0 0 26px -4px rgba(242,200,121,0.65)',
                                        '0 0 0 0 rgba(242,200,121,0)',
                                    ],
                                }}
                                viewport={{ once: true, margin: '-80px' }}
                                transition={{
                                    default: { duration: 0.5, delay: 0.15 + i * 0.09, ease: EASE_OUT },
                                    boxShadow: { duration: 1.4, delay: 0.2 + i * 0.09, times: [0, 0.5, 1] },
                                }}
                            >
                                <s.icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                            </motion.div>
                            <h3 className="mt-4 font-display text-lg leading-snug text-linen">{s.title}</h3>
                            <p className="mt-1.5 text-sm text-muted">{s.desc}</p>
                            <ArrowUpRight className="mt-4 h-4 w-4 text-faint transition-colors group-hover:text-amber" />
                        </button>
                    </Reveal>
                ))}
            </div>

            {services.map((service) => (
                <Modal key={service.title} isOpen={activeModal === service.title} onClose={close} title={service.title}>
                    {renderModalContent(service)}
                </Modal>
            ))}
        </Section>
    )
}
