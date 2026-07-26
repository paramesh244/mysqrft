import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import { Section } from '../design-system/Section'
import { Eyebrow } from '../design-system/Eyebrow'
import { Reveal } from '../design-system/Reveal'
import { Stagger, StaggerItem, CountUp, EASE_OUT } from '../design-system/motion'

const SERIES = [
    { year: '2019', val: 4500 },
    { year: '2020', val: 4800 },
    { year: '2021', val: 5100 },
    { year: '2022', val: 5300 },
    { year: '2023', val: 5900 },
    { year: '2024', val: 6200 },
]

const LOCALITIES = [
    { name: 'Whitefield', change: 12.5, avg: '₹6,500 / sq.ft' },
    { name: 'Indiranagar', change: 8.2, avg: '₹12,500 / sq.ft' },
    { name: 'Electronic City', change: 5.4, avg: '₹4,800 / sq.ft' },
]

const MAX = 7000

// Bars grow bottom-up, staggered left→right, as the chart scrolls into view.
const barsParent = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}
const barFill = {
    hidden: { scaleY: 0 },
    show: { scaleY: 1, transition: { duration: 0.9, ease: EASE_OUT } },
}

// One-time amber "ignite" pulse — the accent lighting up a beat after arrival.
const ignite = {
    boxShadow: [
        '0 0 0 0 rgba(242,200,121,0)',
        '0 0 26px -6px rgba(242,200,121,0.55)',
        '0 0 0 0 rgba(242,200,121,0)',
    ],
}

export const PriceTrends = () => {
    return (
        <Section spacing="md">
            <div className="mb-12">
                <Eyebrow>Market pulse</Eyebrow>
                <h2 className="mt-4 font-display text-4xl md:text-5xl text-linen">
                    Where Bangalore is <span className="italic text-amber">growing.</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
                {/* Chart */}
                <Reveal className="rounded-2xl border border-hairline bg-raised p-8">
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted">Average price / sq.ft</p>
                            <p className="mt-1 font-display text-2xl text-linen">
                                <CountUp
                                    value={6200}
                                    format={(v) => `₹${Math.round(v).toLocaleString('en-IN')}`}
                                />
                            </p>
                        </div>
                        <motion.span
                            className="inline-flex items-center gap-1.5 rounded-full bg-amber/10 px-3 py-1 text-sm font-medium text-amber"
                            initial={{ opacity: 0, x: 12 }}
                            whileInView={{ opacity: 1, x: 0, ...ignite }}
                            viewport={{ once: true, margin: '-80px' }}
                            transition={{
                                default: { duration: 0.6, delay: 0.5, ease: EASE_OUT },
                                boxShadow: { duration: 1.4, delay: 0.7, times: [0, 0.5, 1] },
                            }}
                        >
                            <TrendingUp className="h-4 w-4" />
                            <CountUp value={37} format={(v) => `+${Math.round(v)}%`} duration={1.4} /> / 5 yrs
                        </motion.span>
                    </div>

                    <motion.div
                        className="flex h-56 items-end justify-between gap-3"
                        variants={barsParent}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        {SERIES.map((d, i) => (
                            <div key={d.year} className="group flex w-full flex-col items-center gap-3">
                                <div className="relative flex h-full w-full items-end">
                                    <div
                                        className="relative w-full"
                                        style={{ height: `${(d.val / MAX) * 100}%` }}
                                    >
                                        <motion.div
                                            variants={barFill}
                                            style={{ transformOrigin: 'bottom' }}
                                            className="h-full w-full rounded-t-md bg-linear-to-t from-amber/30 to-amber transition-colors duration-300 group-hover:from-amber/50"
                                        />
                                        <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-md bg-ink px-2 py-1 text-[11px] text-linen opacity-0 transition-opacity group-hover:opacity-100">
                                            ₹{d.val.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                    {i === 0 && <span className="sr-only">chart</span>}
                                </div>
                                <span className="text-xs text-faint">{d.year}</span>
                            </div>
                        ))}
                    </motion.div>
                </Reveal>

                {/* Localities */}
                <Stagger className="flex flex-col gap-4" stagger={0.1} delayChildren={0.1}>
                    {LOCALITIES.map((loc) => (
                        <StaggerItem key={loc.name}>
                            <div className="group flex cursor-pointer items-center justify-between rounded-2xl border border-hairline bg-raised p-6 transition-all duration-300 hover:border-amber/30">
                                <div>
                                    <h4 className="font-display text-xl text-linen">{loc.name}</h4>
                                    <p className="mt-1 text-sm text-muted">Avg. {loc.avg}</p>
                                </div>
                                <motion.span
                                    className="rounded-full bg-amber/10 px-3 py-1.5 text-sm font-semibold text-amber"
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1, ...ignite }}
                                    viewport={{ once: true, margin: '-80px' }}
                                    transition={{
                                        default: { duration: 0.5, delay: 0.4, ease: EASE_OUT },
                                        boxShadow: { duration: 1.4, delay: 0.6, times: [0, 0.5, 1] },
                                    }}
                                >
                                    +<CountUp value={loc.change} format={(v) => `${v.toFixed(1)}%`} duration={1.3} />
                                </motion.span>
                            </div>
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </Section>
    )
}
