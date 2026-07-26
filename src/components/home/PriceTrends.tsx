import { TrendingUp } from 'lucide-react'
import { Section } from '../design-system/Section'
import { Eyebrow } from '../design-system/Eyebrow'
import { Reveal } from '../design-system/Reveal'

const SERIES = [
    { year: '2019', val: 4500 },
    { year: '2020', val: 4800 },
    { year: '2021', val: 5100 },
    { year: '2022', val: 5300 },
    { year: '2023', val: 5900 },
    { year: '2024', val: 6200 },
]

const LOCALITIES = [
    { name: 'Whitefield', change: '+12.5%', avg: '₹6,500 / sq.ft' },
    { name: 'Indiranagar', change: '+8.2%', avg: '₹12,500 / sq.ft' },
    { name: 'Electronic City', change: '+5.4%', avg: '₹4,800 / sq.ft' },
]

const MAX = 7000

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
                            <p className="mt-1 font-display text-2xl text-linen">₹6,200</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/10 px-3 py-1 text-sm font-medium text-amber">
                            <TrendingUp className="h-4 w-4" /> +37% / 5 yrs
                        </span>
                    </div>

                    <div className="flex h-56 items-end justify-between gap-3">
                        {SERIES.map((d, i) => (
                            <div key={d.year} className="group flex w-full flex-col items-center gap-3">
                                <div className="relative flex h-full w-full items-end">
                                    <div
                                        className="w-full rounded-t-md bg-linear-to-t from-amber/30 to-amber transition-all duration-700 group-hover:from-amber/50"
                                        style={{ height: `${(d.val / MAX) * 100}%` }}
                                    >
                                        <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-md bg-ink px-2 py-1 text-[11px] text-linen opacity-0 transition-opacity group-hover:opacity-100">
                                            ₹{d.val.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                    {i === 0 && <span className="sr-only">chart</span>}
                                </div>
                                <span className="text-xs text-faint">{d.year}</span>
                            </div>
                        ))}
                    </div>
                </Reveal>

                {/* Localities */}
                <div className="flex flex-col gap-4">
                    {LOCALITIES.map((loc, i) => (
                        <Reveal key={loc.name} delay={i * 0.08}>
                            <div className="group flex cursor-pointer items-center justify-between rounded-2xl border border-hairline bg-raised p-6 transition-all duration-300 hover:border-amber/30">
                                <div>
                                    <h4 className="font-display text-xl text-linen">{loc.name}</h4>
                                    <p className="mt-1 text-sm text-muted">Avg. {loc.avg}</p>
                                </div>
                                <span className="rounded-full bg-amber/10 px-3 py-1.5 text-sm font-semibold text-amber">
                                    {loc.change}
                                </span>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </Section>
    )
}
