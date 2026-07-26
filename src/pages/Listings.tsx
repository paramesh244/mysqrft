import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Map as MapIcon, LayoutGrid, SlidersHorizontal, X } from 'lucide-react'
import { ListingCard } from '../components/listings/ListingCard'
import { Filters, emptyFilters, type FilterState } from '../components/listings/Filters'
import { Button, cn } from '../components/design-system/Button'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { Reveal } from '../components/design-system/Reveal'
import MapView from '../components/map/MapView'
import { MOCK_LISTINGS, priceToNumber, listingCity } from '../data/mockListings'

const Listings = () => {
    const [searchParams] = useSearchParams()
    const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid')
    const [drawerOpen, setDrawerOpen] = useState(false)
    const [filters, setFilters] = useState<FilterState>(emptyFilters)

    // URL-driven context from the SearchBar / nav
    const urlType = searchParams.get('type') // 'sale' | 'rent'
    const urlCity = searchParams.get('city')
    const urlQuery = searchParams.get('q')?.toLowerCase()
    const urlPropertyType = searchParams.get('propertyType')

    const filtered = useMemo(() => {
        return MOCK_LISTINGS.filter((l) => {
            if (urlType && l.type !== urlType) return false
            if (urlCity && listingCity(l).toLowerCase() !== urlCity.toLowerCase()) return false
            if (urlPropertyType && l.propertyType !== urlPropertyType) return false
            if (urlQuery && !`${l.title} ${l.address}`.toLowerCase().includes(urlQuery)) return false

            if (filters.propertyTypes.length && !filters.propertyTypes.includes(l.propertyType)) return false
            if (filters.bhk.length && !filters.bhk.includes(l.beds)) return false
            if (filters.furnishing.length && !filters.furnishing.includes(l.furnishing)) return false
            if (filters.possession.length && !filters.possession.includes(l.possession)) return false
            if (priceToNumber(l.price) > filters.maxPrice) return false
            return true
        })
    }, [urlType, urlCity, urlQuery, urlPropertyType, filters])

    const cityLabel = urlCity || 'India'
    const dealLabel = urlType === 'rent' ? 'rent' : 'sale'

    return (
        <div className="mx-auto w-full max-w-7xl px-6 py-10 md:px-10">
            {/* Header */}
            <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
                <div>
                    <Eyebrow>{filtered.length} homes found</Eyebrow>
                    <h1 className="mt-3 font-display text-4xl text-linen md:text-5xl">
                        Homes for {dealLabel} in <span className="italic text-amber">{cityLabel}</span>
                    </h1>
                </div>

                <div className="flex items-center gap-3">
                    {/* Mobile filter trigger */}
                    <button
                        onClick={() => setDrawerOpen(true)}
                        className="inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2.5 text-sm text-linen md:hidden"
                    >
                        <SlidersHorizontal className="h-4 w-4" /> Filters
                    </button>

                    {/* View toggle */}
                    <div className="glass inline-flex rounded-full p-1">
                        {(['grid', 'map'] as const).map((mode) => (
                            <button
                                key={mode}
                                onClick={() => setViewMode(mode)}
                                className={cn(
                                    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-all',
                                    viewMode === mode ? 'bg-amber text-ink' : 'text-muted hover:text-linen'
                                )}
                            >
                                {mode === 'grid' ? <LayoutGrid className="h-4 w-4" /> : <MapIcon className="h-4 w-4" />}
                                {mode === 'grid' ? 'Grid' : 'Map'}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex gap-8">
                {/* Desktop sidebar */}
                <aside className="hidden w-72 shrink-0 md:block">
                    <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-hairline bg-raised p-6 hide-scrollbar">
                        <Filters value={filters} onChange={setFilters} onReset={() => setFilters(emptyFilters)} />
                    </div>
                </aside>

                {/* Results */}
                <div className="min-w-0 flex-1">
                    {viewMode === 'grid' ? (
                        filtered.length ? (
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                                {filtered.map((listing, i) => (
                                    <Reveal key={listing.id} delay={(i % 3) * 0.06}>
                                        <ListingCard listing={listing} />
                                    </Reveal>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-2xl border border-hairline bg-raised py-24 text-center">
                                <p className="font-display text-2xl text-linen">No homes match just yet.</p>
                                <p className="mt-2 text-sm text-muted">Try widening your budget or filters.</p>
                                <Button variant="outline" className="mt-6" onClick={() => setFilters(emptyFilters)}>
                                    Clear filters
                                </Button>
                            </div>
                        )
                    ) : (
                        <div className="sticky top-24 h-[70vh]">
                            <MapView listings={filtered} />
                        </div>
                    )}
                </div>
            </div>

            {/* Mobile filter drawer */}
            <AnimatePresence>
                {drawerOpen && (
                    <div className="fixed inset-0 z-[60] md:hidden">
                        <motion.div
                            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
                            onClick={() => setDrawerOpen(false)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />
                        <motion.div
                            className="absolute inset-y-0 left-0 w-[85%] max-w-sm overflow-y-auto border-r border-hairline bg-surface p-6"
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <div className="mb-2 flex justify-end">
                                <button onClick={() => setDrawerOpen(false)} aria-label="Close filters" className="p-1 text-muted">
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                            <Filters value={filters} onChange={setFilters} onReset={() => setFilters(emptyFilters)} />
                            <Button className="mt-6 w-full" onClick={() => setDrawerOpen(false)}>
                                Show {filtered.length} homes
                            </Button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default Listings
