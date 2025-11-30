import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Heart, Bed, Bath, Square, MapPin } from 'lucide-react'
import { Button } from '../design-system/Button'

export interface Listing {
    id: string
    title: string
    price: string
    address: string
    beds: number
    baths: number
    sqft: number
    image: string
    isNew?: boolean
    type: 'sale' | 'rent'
}

interface ListingProps {
    listing: Listing
}

export const ListingCard = ({ listing }: ListingProps) => {
    const ref = useRef<HTMLDivElement>(null)

    // Tilt effect
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"])

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return
        const rect = ref.current.getBoundingClientRect()
        const width = rect.width
        const height = rect.height
        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top
        const xPct = mouseX / width - 0.5
        const yPct = mouseY / height - 0.5
        x.set(xPct)
        y.set(yPct)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className="group relative bg-white rounded-2xl overflow-hidden shadow-soft hover:shadow-deep transition-all duration-300 h-full flex flex-col"
        >
            {/* Image */}
            <div className="relative h-64 overflow-hidden shrink-0">
                <img
                    src={listing.image}
                    alt={listing.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                <div className="absolute top-4 left-4 flex gap-2">
                    {listing.isNew && (
                        <span className="bg-brand-primary/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                            NEW
                        </span>
                    )}
                    <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg uppercase">
                        For {listing.type}
                    </span>
                </div>

                <button className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition-colors shadow-lg">
                    <Heart className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-4 text-white translate-z-10">
                    <p className="text-2xl font-bold font-display tracking-tight">{listing.price}</p>
                    <div className="flex items-center gap-1 text-sm font-medium opacity-90 mt-1">
                        <MapPin className="w-3 h-3" />
                        {listing.address}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1 bg-white">
                <h3 className="text-lg font-semibold text-slate-900 mb-3 truncate">{listing.title}</h3>

                <div className="flex items-center justify-between text-slate-500 text-sm mb-6">
                    <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-lg">
                        <Bed className="w-4 h-4 text-brand-primary" />
                        <span className="font-medium">{listing.beds}</span> <span className="text-xs">Beds</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-lg">
                        <Bath className="w-4 h-4 text-brand-primary" />
                        <span className="font-medium">{listing.baths}</span> <span className="text-xs">Baths</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-lg">
                        <Square className="w-4 h-4 text-brand-primary" />
                        <span className="font-medium">{listing.sqft}</span> <span className="text-xs">sqft</span>
                    </div>
                </div>

                <div className="mt-auto">
                    <Button variant="outline" className="w-full hover:bg-brand-primary hover:text-white hover:border-brand-primary transition-all">
                        View Details
                    </Button>
                </div>
            </div>
        </motion.div>
    )
}
