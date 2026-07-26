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
    furnishing: 'Unfurnished' | 'Semi-Furnished' | 'Fully Furnished'
    possession: 'Ready to Move' | 'Under Construction'
    propertyType: 'Apartment' | 'Villa' | 'Plot' | 'Commercial' | 'Studio'
    amenities: string[]
    description?: string
    features?: string[]
    images?: string[]
}

/** Parse a display price like "₹2.5 Cr" or "₹95 L" into a number of rupees. */
export function priceToNumber(price: string): number {
    const match = price.match(/([\d.]+)\s*(Cr|L)/i)
    if (!match) return 0
    const value = parseFloat(match[1])
    const unit = match[2].toUpperCase()
    return unit === 'CR' ? value * 1_00_00_000 : value * 1_00_000
}

/** The city a listing sits in, derived from its address. */
export function listingCity(listing: Listing): string {
    return listing.address.split(',').pop()?.trim() ?? ''
}

export const MOCK_LISTINGS: Listing[] = [
    {
        id: '1',
        title: 'Modern Glass Villa',
        price: '₹2.5 Cr',
        address: '123 Skyline Ave, Bangalore',
        beds: 4,
        baths: 3,
        sqft: 3200,
        image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80',
        isNew: true,
        type: 'sale',
        furnishing: 'Fully Furnished',
        possession: 'Ready to Move',
        propertyType: 'Villa',
        amenities: ['Pool', 'Gym', 'Parking'],
        description: 'Experience luxury living in this stunning modern glass villa featuring panoramic city views, an infinity pool, and state-of-the-art smart home integration. Designed by award-winning architects, this home seamlessly blends indoor and outdoor living.',
        features: ['Infinity Pool', 'Home Gym', 'Smart Home System', 'Wine Cellar', 'Home Theater', 'Gourmet Kitchen', 'Rooftop Deck', '3 Car Garage'],
        images: [
            'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
        ]
    },
    {
        id: '2',
        title: 'Downtown Penthouse',
        price: '₹1.85 Cr',
        address: '456 Urban St, Mumbai',
        beds: 2,
        baths: 2,
        sqft: 1800,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
        type: 'sale',
        furnishing: 'Semi-Furnished',
        possession: 'Ready to Move',
        propertyType: 'Apartment',
        amenities: ['Gym', 'Lift'],
        description: 'A luxurious penthouse in the heart of the city with breathtaking views.',
        features: ['Gym', 'Concierge', 'Rooftop Garden'],
        images: [
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
        ]
    },
    {
        id: '3',
        title: 'Seaside Retreat',
        price: '₹3.2 Cr',
        address: '789 Ocean Dr, Chennai',
        beds: 5,
        baths: 4,
        sqft: 4500,
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        isNew: true,
        type: 'sale',
        furnishing: 'Unfurnished',
        possession: 'Under Construction',
        propertyType: 'Villa',
        amenities: ['Pool', 'Garden'],
        description: 'A beautiful seaside retreat perfect for a large family.',
        features: ['Private Beach Access', 'Large Garden', 'Guest House'],
        images: [
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
        ]
    },
    {
        id: '4',
        title: 'Urban Loft',
        price: '₹95 L',
        address: '101 Arts District, Bangalore',
        beds: 1,
        baths: 1.5,
        sqft: 1200,
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
        type: 'sale',
        furnishing: 'Fully Furnished',
        possession: 'Ready to Move',
        propertyType: 'Studio',
        amenities: ['Gym'],
        description: 'Stylish urban loft in the arts district.',
        features: ['High Ceilings', 'Exposed Brick', 'Modern Kitchen'],
        images: [
            'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
        ]
    },
    {
        id: '5',
        title: 'Suburban Family Home',
        price: '₹1.2 Cr',
        address: '55 Maple Ln, Hyderabad',
        beds: 4,
        baths: 3,
        sqft: 2800,
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
        type: 'sale',
        furnishing: 'Semi-Furnished',
        possession: 'Ready to Move',
        propertyType: 'Apartment',
        amenities: ['Parking', 'Garden'],
        description: 'Spacious family home in a quiet suburb.',
        features: ['Large Backyard', 'Two Car Garage', 'Updated Kitchen'],
        images: [
            'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
        ]
    },
    {
        id: '6',
        title: 'Commercial Space',
        price: '₹85 L',
        address: '777 Pine Rd, Pune',
        beds: 0,
        baths: 1,
        sqft: 2100,
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
        type: 'sale',
        furnishing: 'Unfurnished',
        possession: 'Ready to Move',
        propertyType: 'Commercial',
        amenities: ['Parking', 'Lift'],
        description: 'Prime commercial space suitable for office or retail.',
        features: ['High Visibility', 'Ample Parking', 'Modern Facade'],
        images: [
            'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80'
        ]
    }
]
