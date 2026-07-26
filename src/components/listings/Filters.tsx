import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '../design-system/Button'

export interface FilterState {
    propertyTypes: string[]
    bhk: number[]
    furnishing: string[]
    possession: string[]
    maxPrice: number
}

export const PRICE_CAP = 5_00_00_000 // ₹5 Cr

export const emptyFilters: FilterState = {
    propertyTypes: [],
    bhk: [],
    furnishing: [],
    possession: [],
    maxPrice: PRICE_CAP,
}

const formatPrice = (n: number) =>
    n >= 1_00_00_000 ? `₹${(n / 1_00_00_000).toFixed(1).replace(/\.0$/, '')} Cr` : `₹${Math.round(n / 1_00_000)} L`

const FilterGroup = ({ title, children }: { title: string; children: React.ReactNode }) => {
    const [open, setOpen] = useState(true)
    return (
        <div className="border-b border-hairline py-5 last:border-0">
            <button
                onClick={() => setOpen(!open)}
                className="mb-3 flex w-full items-center justify-between text-sm font-medium uppercase tracking-[0.14em] text-linen"
            >
                {title}
                <ChevronDown className={cn('h-4 w-4 text-faint transition-transform', open && 'rotate-180')} />
            </button>
            {open && <div className="space-y-3">{children}</div>}
        </div>
    )
}

const Check = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) => (
    <label className="flex cursor-pointer items-center gap-3 text-sm text-muted transition-colors hover:text-linen">
        <span
            className={cn(
                'flex h-4 w-4 items-center justify-center rounded border transition-colors',
                checked ? 'border-amber bg-amber' : 'border-hairline bg-transparent'
            )}
        >
            {checked && <span className="h-1.5 w-1.5 rounded-[1px] bg-ink" />}
        </span>
        <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
        {label}
    </label>
)

interface FiltersProps {
    value: FilterState
    onChange: (next: FilterState) => void
    onReset: () => void
}

export const Filters = ({ value, onChange, onReset }: FiltersProps) => {
    const toggle = <T,>(list: T[], item: T): T[] =>
        list.includes(item) ? list.filter((x) => x !== item) : [...list, item]

    return (
        <div>
            <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-xl text-linen">Filters</h2>
                <button
                    onClick={onReset}
                    className="text-xs font-medium uppercase tracking-[0.14em] text-amber transition-opacity hover:opacity-70"
                >
                    Reset
                </button>
            </div>

            <FilterGroup title="Budget">
                <input
                    type="range"
                    min={50_00_000}
                    max={PRICE_CAP}
                    step={5_00_000}
                    value={value.maxPrice}
                    onChange={(e) => onChange({ ...value, maxPrice: Number(e.target.value) })}
                    className="w-full accent-amber"
                />
                <div className="flex justify-between text-xs text-muted">
                    <span>₹50 L</span>
                    <span className="text-linen">Up to {formatPrice(value.maxPrice)}</span>
                </div>
            </FilterGroup>

            <FilterGroup title="Property type">
                {['Apartment', 'Villa', 'Plot', 'Commercial', 'Studio'].map((t) => (
                    <Check
                        key={t}
                        label={t}
                        checked={value.propertyTypes.includes(t)}
                        onChange={() => onChange({ ...value, propertyTypes: toggle(value.propertyTypes, t) })}
                    />
                ))}
            </FilterGroup>

            <FilterGroup title="Bedrooms">
                <div className="flex flex-wrap gap-2">
                    {[1, 2, 3, 4, 5].map((b) => (
                        <button
                            key={b}
                            onClick={() => onChange({ ...value, bhk: toggle(value.bhk, b) })}
                            className={cn(
                                'h-10 w-10 rounded-full border text-sm transition-all',
                                value.bhk.includes(b)
                                    ? 'border-amber bg-amber text-ink'
                                    : 'border-hairline text-muted hover:border-amber/50 hover:text-linen'
                            )}
                        >
                            {b}
                        </button>
                    ))}
                </div>
            </FilterGroup>

            <FilterGroup title="Furnishing">
                {['Fully Furnished', 'Semi-Furnished', 'Unfurnished'].map((f) => (
                    <Check
                        key={f}
                        label={f}
                        checked={value.furnishing.includes(f)}
                        onChange={() => onChange({ ...value, furnishing: toggle(value.furnishing, f) })}
                    />
                ))}
            </FilterGroup>

            <FilterGroup title="Possession">
                {['Ready to Move', 'Under Construction'].map((p) => (
                    <Check
                        key={p}
                        label={p}
                        checked={value.possession.includes(p)}
                        onChange={() => onChange({ ...value, possession: toggle(value.possession, p) })}
                    />
                ))}
            </FilterGroup>
        </div>
    )
}
