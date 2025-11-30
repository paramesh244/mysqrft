// import React from 'react'
import { useParams } from 'react-router-dom'
import { Button } from '../components/design-system/Button'
import { MapPin, Bed, Bath, Square, Heart, Share2, Calendar, Check } from 'lucide-react'

const ListingDetail = () => {
    const { id: _id } = useParams()
    // Mock data fetching based on ID
    const listing = {
        title: 'Modern Glass Villa',
        price: '$2,500,000',
        address: '123 Skyline Ave, Los Angeles, CA 90028',
        description: 'Experience luxury living in this stunning modern glass villa featuring panoramic city views, an infinity pool, and state-of-the-art smart home integration. Designed by award-winning architects, this home seamlessly blends indoor and outdoor living.',
        features: ['Infinity Pool', 'Home Gym', 'Smart Home System', 'Wine Cellar', 'Home Theater', 'Gourmet Kitchen', 'Rooftop Deck', '3 Car Garage'],
        images: [
            'https://images.unsplash.com/photo-1600596542815-2250657d2fc5?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
        ]
    }

    return (
        <div className="container mx-auto px-4 py-8 animate-in fade-in duration-500">
            {/* Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 h-[500px] rounded-2xl overflow-hidden">
                <div className="md:col-span-2 h-full relative group cursor-pointer">
                    <img src={listing.images[0]} alt="Main" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                </div>
                <div className="md:col-span-1 flex flex-col gap-4 h-full">
                    <div className="h-1/2 relative group cursor-pointer overflow-hidden">
                        <img src={listing.images[1]} alt="Sub 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="h-1/2 relative group cursor-pointer overflow-hidden">
                        <img src={listing.images[2]} alt="Sub 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                </div>
                <div className="md:col-span-1 flex flex-col gap-4 h-full">
                    <div className="h-1/2 relative group cursor-pointer overflow-hidden">
                        <img src={listing.images[3]} alt="Sub 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="h-1/2 relative bg-slate-900 flex items-center justify-center cursor-pointer group overflow-hidden">
                        <img src={listing.images[0]} alt="More" className="absolute inset-0 w-full h-full object-cover opacity-50 blur-sm group-hover:scale-110 transition-transform duration-700" />
                        <span className="relative text-white font-bold text-xl z-10">+5 Photos</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Info */}
                <div className="lg:col-span-2">
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">{listing.title}</h1>
                            <div className="flex items-center text-slate-500 text-lg">
                                <MapPin className="w-5 h-5 mr-1 text-brand-primary" />
                                {listing.address}
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl md:text-4xl font-bold text-brand-primary tracking-tight">{listing.price}</div>
                            <div className="flex gap-2 mt-4 justify-end">
                                <Button variant="outline" size="sm" className="rounded-full"><Heart className="w-4 h-4 mr-2" /> Save</Button>
                                <Button variant="outline" size="sm" className="rounded-full"><Share2 className="w-4 h-4 mr-2" /> Share</Button>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-8 border-y border-slate-100 py-8 mb-8">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-blue-50 rounded-full text-brand-primary">
                                <Bed className="w-6 h-6" />
                            </div>
                            <div>
                                <span className="block font-bold text-xl text-slate-900">4</span>
                                <span className="text-slate-500 text-sm">Bedrooms</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-indigo-50 rounded-full text-brand-secondary">
                                <Bath className="w-6 h-6" />
                            </div>
                            <div>
                                <span className="block font-bold text-xl text-slate-900">3</span>
                                <span className="text-slate-500 text-sm">Bathrooms</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-violet-50 rounded-full text-brand-accent">
                                <Square className="w-6 h-6" />
                            </div>
                            <div>
                                <span className="block font-bold text-xl text-slate-900">3,200</span>
                                <span className="text-slate-500 text-sm">Square Feet</span>
                            </div>
                        </div>
                    </div>

                    <div className="mb-10">
                        <h2 className="text-2xl font-bold mb-4">About this home</h2>
                        <p className="text-slate-600 leading-relaxed text-lg">{listing.description}</p>
                    </div>

                    <div className="mb-10">
                        <h2 className="text-2xl font-bold mb-6">Features & Amenities</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                            {listing.features.map(f => (
                                <div key={f} className="flex items-center gap-3 text-slate-700">
                                    <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3" />
                                    </div>
                                    {f}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar / Contact */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 bg-white p-6 rounded-2xl shadow-deep border border-slate-100">
                        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                            <div className="w-14 h-14 bg-slate-200 rounded-full overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" alt="Agent" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-slate-900">Sarah Miller</h3>
                                <p className="text-sm text-slate-500">Premier Agent</p>
                            </div>
                        </div>

                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <input type="text" placeholder="Name" className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all" />
                            <input type="email" placeholder="Email" className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all" />
                            <input type="tel" placeholder="Phone" className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 focus:bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all" />
                            <textarea placeholder="I am interested in this property..." className="w-full p-3 bg-slate-50 rounded-xl border border-slate-200 h-32 resize-none focus:bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all" />
                            <Button className="w-full text-lg h-12">Send Message</Button>
                            <Button variant="outline" className="w-full h-12">
                                <Calendar className="w-4 h-4 mr-2" /> Schedule Tour
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ListingDetail
