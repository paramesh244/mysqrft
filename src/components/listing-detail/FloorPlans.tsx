import { useState } from 'react'
import { cn } from '../design-system/Button'

const plans = [
    {
        id: '1bhk', title: '1 BHK', area: '650 sq.ft', price: '₹45 L',
        image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
        details: { Bedroom: '12x10 ft', Bathroom: '5x7 ft', Kitchen: '8x10 ft', Balcony: '4x10 ft' },
    },
    {
        id: '2bhk', title: '2 BHK', area: '1100 sq.ft', price: '₹75 L',
        image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=800&q=80',
        details: { 'Bedroom 1': '14x12 ft', 'Bedroom 2': '12x10 ft', Bathroom: '6x8 ft', Kitchen: '10x12 ft' },
    },
    {
        id: '3bhk', title: '3 BHK', area: '1600 sq.ft', price: '₹1.2 Cr',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        details: { Master: '16x14 ft', 'Bedroom 2': '14x12 ft', 'Bedroom 3': '12x10 ft', Kitchen: '12x14 ft' },
    },
]

export const FloorPlans = () => {
    const [activePlan, setActivePlan] = useState(plans[0])

    return (
        <div className="rounded-2xl border border-hairline bg-raised p-6">
            <h2 className="mb-6 font-display text-3xl text-linen">Floor plans & pricing</h2>

            <div className="mb-6 flex gap-2 overflow-x-auto border-b border-hairline hide-scrollbar">
                {plans.map((plan) => (
                    <button
                        key={plan.id}
                        onClick={() => setActivePlan(plan)}
                        className={cn(
                            'whitespace-nowrap border-b-2 px-5 py-3 text-sm font-medium transition-colors',
                            activePlan.id === plan.id
                                ? 'border-amber text-amber'
                                : 'border-transparent text-muted hover:text-linen'
                        )}
                    >
                        {plan.title} · {plan.area}
                    </button>
                ))}
            </div>

            <div key={activePlan.id} className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div className="group relative overflow-hidden rounded-xl border border-hairline bg-ink">
                    <img src={activePlan.image} alt={activePlan.title} className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute bottom-4 left-4 glass rounded-full px-4 py-2">
                        <span className="font-display text-lg text-linen">{activePlan.price}</span>
                    </div>
                </div>

                <div>
                    <h3 className="mb-4 font-display text-xl text-linen">Unit configuration</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {Object.entries(activePlan.details).map(([key, value]) => (
                            <div key={key} className="rounded-xl border border-hairline bg-white/3 p-4">
                                <span className="mb-1 block text-xs uppercase tracking-[0.12em] text-faint">{key}</span>
                                <span className="font-medium text-linen">{value}</span>
                            </div>
                        ))}
                    </div>
                    <p className="mt-6 rounded-xl border border-amber/20 bg-amber/8 p-4 text-sm text-amber/90">
                        Prices are indicative and subject to change. Contact the builder for a final quote.
                    </p>
                </div>
            </div>
        </div>
    )
}
