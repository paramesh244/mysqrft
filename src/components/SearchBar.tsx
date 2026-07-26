import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Search, ChevronDown } from 'lucide-react'
import { cn } from './design-system/Button'

const TABS = [
    { id: 'buy', label: 'Buy' },
    { id: 'rent', label: 'Rent' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'plot', label: 'Plot' },
]

const CITIES = ['Bangalore', 'Mumbai', 'Chennai', 'Hyderabad', 'Pune']

/**
 * Frosted-glass search bar. Composes a query string and routes to /listings,
 * where the filters read the same params back.
 */
export const SearchBar = () => {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('buy')
    const [city, setCity] = useState('Bangalore')
    const [query, setQuery] = useState('')

    const handleSearch = () => {
        const params = new URLSearchParams()
        params.set('city', city)
        if (activeTab === 'rent') params.set('type', 'rent')
        else if (activeTab === 'buy') params.set('type', 'sale')
        else if (activeTab === 'commercial') params.set('propertyType', 'Commercial')
        else if (activeTab === 'plot') params.set('propertyType', 'Plot')
        if (query.trim()) params.set('q', query.trim())
        navigate(`/listings?${params.toString()}`)
    }

    return (
        <div className="w-full min-w-0 max-w-4xl">
            {/* Transaction tabs */}
            <div className="mb-4 flex max-w-full justify-start overflow-x-auto hide-scrollbar md:justify-start">
                <div className="glass inline-flex shrink-0 rounded-full p-1">
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                'shrink-0 rounded-full px-4 py-2 text-[13px] font-medium tracking-wide transition-all duration-300 md:px-5',
                                activeTab === tab.id
                                    ? 'bg-amber text-ink shadow-[0_0_24px_-8px_rgba(242,200,121,0.6)]'
                                    : 'text-muted hover:text-linen'
                            )}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Glass search box */}
            <div className="glass-strong flex flex-col gap-2 rounded-2xl p-2 shadow-glass md:flex-row md:items-center md:rounded-full md:pl-3">
                {/* City */}
                <div className="relative shrink-0 border-b border-hairline md:w-44 md:border-b-0 md:border-r">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber" />
                    <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        aria-label="City"
                        className="h-14 w-full cursor-pointer appearance-none bg-transparent pl-10 pr-8 text-sm font-medium text-linen outline-none"
                    >
                        {CITIES.map((c) => (
                            <option key={c} value={c} className="bg-surface text-linen">
                                {c}
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
                </div>

                {/* Query */}
                <div className="relative min-w-0 flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        placeholder="Locality, project, or landmark"
                        className="h-14 w-full bg-transparent pl-10 pr-4 text-sm text-linen placeholder:text-faint outline-none"
                    />
                </div>

                {/* Submit */}
                <button
                    onClick={handleSearch}
                    className="flex h-14 shrink-0 items-center justify-center gap-2 rounded-xl bg-amber px-8 text-sm font-semibold tracking-wide text-ink transition-all duration-300 hover:bg-amber-deep active:scale-[0.98] md:rounded-full"
                >
                    <Search className="h-4 w-4" />
                    Search
                </button>
            </div>
        </div>
    )
}
