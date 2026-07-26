import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Button } from '../components/design-system/Button'
import { MapPin, Bed, Bath, Square, Heart, Share2, Check, ArrowLeft, Calendar } from 'lucide-react'
import { FloorPlans } from '../components/listing-detail/FloorPlans'
import { EMICalculator } from '../components/listing-detail/EMICalculator'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { FormSuccess } from '../components/design-system/FormSuccess'
import { cn } from '../components/design-system/Button'
import { MOCK_LISTINGS, priceToNumber } from '../data/mockListings'

const SpecChip = ({ icon: Icon, value, label }: { icon: typeof Bed; value: React.ReactNode; label: string }) => (
    <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber/12 text-amber">
            <Icon className="h-5 w-5" />
        </div>
        <div>
            <span className="block font-display text-xl text-linen">{value}</span>
            <span className="text-sm text-muted">{label}</span>
        </div>
    </div>
)

const ListingDetail = () => {
    const { id } = useParams()
    const listing = MOCK_LISTINGS.find((l) => l.id === id) || MOCK_LISTINGS[0]
    const [sent, setSent] = useState(false)

    const images = listing.images || [listing.image, listing.image, listing.image, listing.image]
    const features = listing.features || ['Feature 1', 'Feature 2', 'Feature 3']
    const description = listing.description || 'No description available.'

    return (
        <div className="mx-auto w-full max-w-7xl px-6 py-8 md:px-10">
            <Link to="/listings" className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-amber">
                <ArrowLeft className="h-4 w-4" /> Back to homes
            </Link>

            {/* Gallery */}
            <div className="mb-10 grid h-[520px] grid-cols-1 grid-rows-1 gap-3 overflow-hidden rounded-2xl md:grid-cols-4 md:grid-rows-2">
                <div className="group relative overflow-hidden md:col-span-2 md:row-span-2">
                    <img src={images[0]} alt={listing.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-t from-ink/40 to-transparent" />
                </div>
                {[images[1], images[2], images[3] || images[0]].map((src, i) => (
                    <div key={i} className="group relative hidden overflow-hidden md:block">
                        <img src={src} alt={`View ${i + 2}`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                ))}
                <div className="group relative hidden cursor-pointer items-center justify-center overflow-hidden md:flex">
                    <img src={images[0]} alt="More" className="absolute inset-0 h-full w-full object-cover opacity-40 blur-[2px] transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-ink/50" />
                    <span className="relative z-10 font-display text-xl text-linen">+5 photos</span>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                {/* Main */}
                <div className="space-y-14 lg:col-span-2">
                    <div>
                        <div className="mb-8 flex flex-wrap items-start justify-between gap-6">
                            <div>
                                <Eyebrow>{listing.propertyType} · {listing.possession}</Eyebrow>
                                <h1 className="mt-3 font-display text-4xl leading-tight text-linen md:text-5xl">{listing.title}</h1>
                                <div className="mt-3 flex items-center gap-2 text-muted">
                                    <MapPin className="h-4 w-4 text-amber" />
                                    {listing.address}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="font-display text-4xl text-amber">{listing.price}</div>
                                <div className="mt-4 flex justify-end gap-2">
                                    <Button variant="outline" size="sm"><Heart className="mr-2 h-4 w-4" /> Save</Button>
                                    <Button variant="outline" size="sm"><Share2 className="mr-2 h-4 w-4" /> Share</Button>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-10 border-y border-hairline py-8">
                            <SpecChip icon={Bed} value={listing.beds} label="Bedrooms" />
                            <SpecChip icon={Bath} value={listing.baths} label="Bathrooms" />
                            <SpecChip icon={Square} value={listing.sqft.toLocaleString('en-IN')} label="Square feet" />
                        </div>
                    </div>

                    <div>
                        <h2 className="mb-4 font-display text-3xl text-linen">About this home</h2>
                        <p className="text-lg leading-relaxed text-muted">{description}</p>
                    </div>

                    <div>
                        <h2 className="mb-6 font-display text-3xl text-linen">Features & amenities</h2>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4 md:grid-cols-3">
                            {features.map((f) => (
                                <div key={f} className="flex items-center gap-3 text-linen">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber/15 text-amber">
                                        <Check className="h-3 w-3" />
                                    </span>
                                    {f}
                                </div>
                            ))}
                        </div>
                    </div>

                    <FloorPlans />
                    <EMICalculator price={priceToNumber(listing.price)} />
                </div>

                {/* Contact sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 rounded-2xl border border-hairline bg-raised p-6">
                        <div className="mb-6 flex items-center gap-4 border-b border-hairline pb-6">
                            <div className="h-14 w-14 overflow-hidden rounded-full ring-2 ring-amber/30">
                                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80" alt="Advisor" className="h-full w-full object-cover" />
                            </div>
                            <div>
                                <h3 className="font-display text-lg text-linen">Sarah Miller</h3>
                                <p className="text-sm text-muted">Your home advisor</p>
                            </div>
                        </div>

                        {sent ? (
                            <FormSuccess title="Message sent" message="Sarah will be in touch shortly to arrange your visit." />
                        ) : (
                            <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
                                {(['Name', 'Email', 'Phone'] as const).map((ph) => (
                                    <input
                                        key={ph}
                                        type={ph === 'Email' ? 'email' : ph === 'Phone' ? 'tel' : 'text'}
                                        placeholder={ph}
                                        required={ph !== 'Phone'}
                                        className={inputCls}
                                    />
                                ))}
                                <textarea placeholder="I'd love to see this home…" className={cn(inputCls, 'h-28 resize-none')} />
                                <Button className="w-full">Send message</Button>
                                <Button type="button" variant="outline" className="w-full" onClick={() => setSent(true)}>
                                    <Calendar className="mr-2 h-4 w-4" /> Schedule a tour
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

const inputCls =
    'w-full rounded-xl border border-hairline bg-white/3 p-3 text-sm text-linen placeholder:text-faint outline-none transition-colors focus:border-amber/60'

export default ListingDetail
