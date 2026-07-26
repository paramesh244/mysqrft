import { Eyebrow } from '../design-system/Eyebrow'

const builders = [
    'Prestige Group',
    'Sobha',
    'Godrej Properties',
    'Brigade Group',
    'DLF',
    'Puravankara',
    'Embassy',
    'Total Environment',
]

export const PremiumBuilders = () => {
    return (
        <section className="border-y border-hairline py-10">
            <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
                <div className="flex flex-col gap-8 md:flex-row md:items-center">
                    <Eyebrow className="shrink-0">Trusted developers</Eyebrow>

                    {/* Fading marquee of builder names */}
                    <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
                        <div className="flex w-max animate-[marquee_38s_linear_infinite] items-center gap-12">
                            {[...builders, ...builders].map((name, i) => (
                                <span
                                    key={i}
                                    className="whitespace-nowrap font-display text-xl text-muted/70 transition-colors hover:text-linen"
                                >
                                    {name}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes marquee {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }
                @media (prefers-reduced-motion: reduce) {
                    .animate-\\[marquee_38s_linear_infinite\\] { animation: none; }
                }
            `}</style>
        </section>
    )
}
