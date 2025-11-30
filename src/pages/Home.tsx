import { Suspense } from 'react'
import { Hero3D } from '../components/hero/Hero3D'
import { SearchBar } from '../components/SearchBar'
import { ListingCard, type Listing } from '../components/listings/ListingCard'
import { Button } from '../components/design-system/Button'
import { ArrowRight, Star, Shield, Zap } from 'lucide-react'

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
    }
]

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-screen min-h-[600px] flex items-center justify-center pt-20 overflow-hidden">
                <Suspense fallback={<div className="absolute inset-0 bg-slate-50" />}>
                    <Hero3D />
                </Suspense>

                <div className="container mx-auto px-4 z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight animate-in slide-in-from-bottom-4 duration-700">
                        Find Your <span className="text-gradient">Dream Home</span>
                        <br /> in the City
                    </h1>
                    <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto animate-in slide-in-from-bottom-6 duration-700 delay-100">
                        Discover premium properties with immersive 3D tours and detailed insights.
                    </p>

                    <SearchBar />
                </div>
            </section>

            {/* Stats / Trust Section */}
            <section className="py-12 bg-white border-b border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                                <Star className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">Premium Listings</h3>
                                <p className="text-sm text-slate-500">Curated properties only</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                                <Shield className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">Verified Agents</h3>
                                <p className="text-sm text-slate-500">Trusted professionals</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors">
                            <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center">
                                <Zap className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900">Fast Process</h3>
                                <p className="text-sm text-slate-500">Digital-first experience</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Listings */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Properties</h2>
                            <p className="text-slate-600">Handpicked premium listings for you.</p>
                        </div>
                        <Button variant="ghost" className="hidden md:flex gap-2 group">
                            View All Listings <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {MOCK_LISTINGS.map((listing) => (
                            <ListingCard key={listing.id} listing={listing} />
                        ))}
                    </div>

                    <div className="mt-12 text-center md:hidden">
                        <Button variant="outline" className="w-full">View All Listings</Button>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-900 -z-10" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center -z-10" />

                <div className="container mx-auto px-4 text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to list your property?</h2>
                    <p className="text-slate-300 mb-8 max-w-xl mx-auto">
                        Join thousands of landlords and sellers who trust CityHomes to find the perfect match.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" variant="primary">Post a Listing</Button>
                        <Button size="lg" variant="glass">Learn More</Button>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
