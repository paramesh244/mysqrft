import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { ListingCard, type ListingCardData } from '../listings/ListingCard'
import { Section } from '../design-system/Section'
import { Eyebrow } from '../design-system/Eyebrow'
import { Stagger, StaggerItem } from '../design-system/motion'

const NEW_LISTINGS: ListingCardData[] = [
    {
        id: 'n1',
        title: 'Luxury Apartment in Koramangala',
        price: '₹2.5 Cr',
        address: 'Koramangala 4th Block, Bangalore',
        beds: 3,
        baths: 3,
        sqft: 1850,
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
        isNew: true,
        type: 'sale',
    },
    {
        id: 'n2',
        title: 'Villa in Whitefield',
        price: '₹4.2 Cr',
        address: 'Whitefield Main Road, Bangalore',
        beds: 4,
        baths: 4,
        sqft: 3200,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
        isNew: true,
        type: 'sale',
    },
    {
        id: 'n3',
        title: 'Studio in Indiranagar',
        price: '₹85 L',
        address: 'Indiranagar 100ft Road, Bangalore',
        beds: 1,
        baths: 1,
        sqft: 650,
        image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80',
        isNew: true,
        type: 'sale',
    },
]

export const NewlyAdded = () => {
    return (
        <Section spacing="md">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                <div>
                    <Eyebrow>Fresh on the market</Eyebrow>
                    <h2 className="mt-4 font-display text-4xl md:text-5xl text-linen">
                        Newly added, <span className="italic text-amber">still warm.</span>
                    </h2>
                </div>
                <Link
                    to="/listings"
                    className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.14em] text-muted transition-colors hover:text-amber"
                >
                    View all new
                    <ArrowUpRight className="h-4 w-4" />
                </Link>
            </div>

            {/* Counter to Featured: cards deal right→left with the opposite tilt,
                and each isNew badge ticks in with a warm glint (see ListingCard). */}
            <Stagger
                className="grid grid-cols-1 gap-7 md:grid-cols-3"
                stagger={0.1}
                delayChildren={0.15}
                direction={-1}
            >
                {NEW_LISTINGS.map((listing) => (
                    <StaggerItem key={listing.id} from="up" tilt={-1.5} className="h-full">
                        <ListingCard listing={listing} />
                    </StaggerItem>
                ))}
            </Stagger>
        </Section>
    )
}
