import { useState } from 'react'
import { ListingCard, type Listing } from '../components/listings/ListingCard'
import { Button } from '../components/design-system/Button'
import { Map as MapIcon, List, ChevronDown } from 'lucide-react'
import MapView from '../components/map/MapView'

const MOCK_LISTINGS: Listing[] = [
    {
        id: '1',
        title: 'Modern Glass Villa',
        price: '$2,500,000',
        address: '123 Skyline Ave, Los Angeles',
        beds: 4,
        baths: 3,
        sqft: 3200,
        image: 'https://images.unsplash.com/photo-1600596542815-2250657d2fc5?auto=format&fit=crop&w=800&q=80',
        isNew: true,
        type: 'sale'
    },
    {
        id: '2',
        title: 'Downtown Penthouse',
        price: '$1,850,000',
        address: '456 Urban St, New York',
        beds: 2,
        baths: 2,
        sqft: 1800,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
        type: 'sale'
    },
    {
        id: '3',
        title: 'Seaside Retreat',
        price: '$3,200,000',
        address: '789 Ocean Dr, Miami',
        beds: 5,
        baths: 4,
        sqft: 4500,
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        isNew: true,
        type: 'sale'
    },
    {
        id: '4',
        title: 'Urban Loft',
        price: '$950,000',
        address: '101 Arts District, Chicago',
        beds: 1,
        baths: 1.5,
        sqft: 1200,
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
        type: 'sale'
    },
    {
        id: '5',
        title: 'Suburban Family Home',
        price: '$1,200,000',
        address: '55 Maple Ln, Austin',
        beds: 4,
        baths: 3,
        sqft: 2800,
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
        type: 'sale'
    },
    {
        id: '6',
        title: 'Mountain View Cabin',
        price: '$850,000',
        address: '777 Pine Rd, Denver',
        beds: 3,
        baths: 2,
        sqft: 2100,
        image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80',
        type: 'sale'
    }
]

const FilterSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="border-b border-slate-100 py-4 last:border-0">
        <h3 className="font-medium text-slate-900 mb-3 flex items-center justify-between cursor-pointer">
            {title}
            <ChevronDown className="w-4 h-4 text-slate-400" />
        </h3>
        <div className="space-y-2">
            {children}
        </div>
    </div>
)

const Listings = () => {
    const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid')

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Filters Sidebar */}
                <aside className="w-full md:w-64 shrink-0 hidden md:block">
                    <div className="sticky top-24 bg-white rounded-xl border border-slate-100 shadow-sm p-4">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold">Filters</h2>
                            <button className="text-sm text-brand-primary font-medium">Reset</button>
                        </div>

                        <FilterSection title="Price Range">
                            <div className="flex gap-2 items-center">
                                <input type="number" placeholder="Min" className="w-full p-2 bg-slate-50 rounded-lg text-sm border border-slate-200" />
                                <span className="text-slate-400">-</span>
                                <input type="number" placeholder="Max" className="w-full p-2 bg-slate-50 rounded-lg text-sm border border-slate-200" />
                            </div>
                        </FilterSection>

                        <FilterSection title="Property Type">
                            {['House', 'Apartment', 'Condo', 'Townhouse'].map(type => (
                                <label key={type} className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                                    <input type="checkbox" className="rounded border-slate-300 text-brand-primary focus:ring-brand-primary" />
                                    {type}
                                </label>
                            ))}
                        </FilterSection>

                        <FilterSection title="Bedrooms">
                            <div className="flex gap-2">
                                {['Any', '1+', '2+', '3+', '4+'].map(opt => (
                                    <button key={opt} className="px-3 py-1 text-xs font-medium rounded-full border border-slate-200 hover:border-brand-primary hover:text-brand-primary transition-colors">
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </FilterSection>

                        <Button className="w-full mt-4">Apply Filters</Button>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Properties for Sale</h1>
                            <p className="text-slate-500 text-sm">Showing 6 properties</p>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant={viewMode === 'grid' ? 'primary' : 'outline'}
                                size="sm"
                                onClick={() => setViewMode('grid')}
                            >
                                <List className="w-4 h-4 mr-2" /> List
                            </Button>
                            <Button
                                variant={viewMode === 'map' ? 'primary' : 'outline'}
                                size="sm"
                                onClick={() => setViewMode('map')}
                            >
                                <MapIcon className="w-4 h-4 mr-2" /> Map
                            </Button>
                        </div>
                    </div>

                    {viewMode === 'grid' ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {MOCK_LISTINGS.map((listing) => (
                                <ListingCard key={listing.id} listing={listing} />
                            ))}
                        </div>
                    ) : (
                        <div className="h-[600px]">
                            <MapView listings={MOCK_LISTINGS} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Listings
