import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Heart, Bed, Bath, Square, ArrowUpRight } from 'lucide-react'
import { cn } from '../design-system/Button'
import { useParallax, EASE_OUT } from '../design-system/motion'
import type { Listing } from '../../data/mockListings'

// Single source of truth lives in src/data/mockListings.ts.
// Re-exported here for the many components that import it from the card.
export type { Listing }

// The card only renders a subset of a listing — this view-model lets both
// full listings and lightweight home/profile mocks satisfy the prop.
export type ListingCardData = Pick<
    Listing,
    'id' | 'title' | 'price' | 'address' | 'beds' | 'baths' | 'sqft' | 'image' | 'isNew' | 'type'
>

interface ListingProps {
    listing: ListingCardData
}

export const ListingCard = ({ listing }: ListingProps) => {
    const [isSaved, setIsSaved] = useState(false)
    const reduce = useReducedMotion()
    // Photo drifts slower than its frame, so it reads as sitting behind a window.
    const { ref: frameRef, y: imgY } = useParallax(26)

    const handleSave = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        setIsSaved((s) => !s)
    }

    return (
        <motion.div
            whileHover={reduce ? undefined : { y: -6 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="group relative h-full"
        >
            <Link
                to={`/listing/${listing.id}`}
                className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-raised transition-all duration-500 group-hover:border-amber/30 group-hover:shadow-glow"
            >
                {/* Image */}
                <div ref={frameRef} className="relative aspect-[4/3] overflow-hidden">
                    {/* Oversized parallax layer so vertical drift never reveals edges */}
                    <motion.div style={{ y: imgY }} className="absolute -top-[8%] left-0 h-[116%] w-full">
                        <img
                            src={listing.image}
                            alt={listing.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                        />
                    </motion.div>
                    {/* Cool dusk wash that warms on hover — "the lights come on" */}
                    <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />
                    <div className="absolute inset-0 bg-linear-to-t from-amber/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    {/* One-time warm bloom as the card lands — lit even before hover */}
                    <motion.div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-linear-to-t from-amber/30 via-transparent to-transparent"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: [0, 0.7, 0] }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 1.6, times: [0, 0.35, 1], ease: EASE_OUT }}
                    />

                    {/* Badges */}
                    <div className="absolute left-4 top-4 flex gap-2">
                        {listing.isNew && (
                            <motion.span
                                className="rounded-full bg-amber px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{
                                    opacity: 1,
                                    scale: 1,
                                    boxShadow: [
                                        '0 0 0 0 rgba(242,200,121,0)',
                                        '0 0 24px 2px rgba(242,200,121,0.7)',
                                        '0 0 0 0 rgba(242,200,121,0)',
                                    ],
                                }}
                                viewport={{ once: true, margin: '-80px' }}
                                transition={{
                                    default: { duration: 0.5, delay: 0.5, ease: EASE_OUT },
                                    boxShadow: { duration: 1.5, delay: 0.6, times: [0, 0.5, 1] },
                                }}
                            >
                                New
                            </motion.span>
                        )}
                        <span className="glass rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-linen">
                            For {listing.type === 'sale' ? 'sale' : 'rent'}
                        </span>
                    </div>

                    {/* Save */}
                    <button
                        onClick={handleSave}
                        aria-label={isSaved ? 'Remove from saved' : 'Save home'}
                        className={cn(
                            'absolute right-4 top-4 rounded-full p-2.5 backdrop-blur-md transition-all',
                            isSaved
                                ? 'bg-amber text-ink'
                                : 'bg-ink/40 text-linen hover:bg-ink/70'
                        )}
                    >
                        <Heart className={cn('h-4 w-4', isSaved && 'fill-current')} />
                    </button>

                    {/* Price over image */}
                    <div className="absolute inset-x-4 bottom-4">
                        <p className="font-display text-3xl leading-none text-linen">{listing.price}</p>
                    </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg text-linen">{listing.title}</h3>
                    <p className="mt-1 text-sm text-muted line-clamp-1">{listing.address}</p>

                    <div className="mt-5 flex items-center gap-5 border-t border-hairline pt-4 text-sm text-muted">
                        <span className="inline-flex items-center gap-1.5">
                            <Bed className="h-4 w-4 text-amber/80" /> {listing.beds} bd
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Bath className="h-4 w-4 text-amber/80" /> {listing.baths} ba
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Square className="h-4 w-4 text-amber/80" /> {listing.sqft.toLocaleString('en-IN')} sqft
                        </span>
                        <ArrowUpRight className="ml-auto h-5 w-5 text-faint transition-all duration-300 group-hover:text-amber group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}
