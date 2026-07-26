import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/design-system/Button'
import { cn } from '../components/design-system/Button'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { Section } from '../components/design-system/Section'
import { ListingCard } from '../components/listings/ListingCard'
import type { ListingCardData } from '../components/listings/ListingCard'
import { User, Settings, Heart, Eye, MessageSquare, Calendar } from 'lucide-react'

const MOCK_SAVED_LISTINGS: ListingCardData[] = [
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
    },
]

const EmptyState = ({
    icon: Icon,
    title,
    hint,
    cta,
}: {
    icon: typeof Eye
    title: string
    hint: string
    cta?: React.ReactNode
}) => (
    <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber/12 text-amber">
            <Icon className="h-7 w-7" />
        </div>
        <h3 className="mt-6 font-display text-2xl text-linen">{title}</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{hint}</p>
        {cta && <div className="mt-6">{cta}</div>}
    </div>
)

const Profile = () => {
    const [activeTab, setActiveTab] = useState('saved')

    const tabs = [
        { id: 'saved', label: 'Shortlisted', icon: Heart },
        { id: 'seen', label: 'Seen Properties', icon: Eye },
        { id: 'contacted', label: 'Contacted', icon: MessageSquare },
        { id: 'visited', label: 'Site Visits', icon: Calendar },
    ]

    return (
        <div className="bg-ink">
            <Section spacing="sm">
                <div className="mb-10">
                    <Eyebrow>Your account</Eyebrow>
                    <h1 className="mt-3 font-display text-4xl leading-tight text-linen md:text-5xl">
                        Welcome <span className="italic text-amber">home,</span> John
                    </h1>
                </div>

                <div className="flex flex-col gap-8 md:flex-row">
                    {/* Sidebar */}
                    <aside className="w-full shrink-0 md:w-72">
                        <div className="rounded-2xl border border-hairline bg-raised p-6 text-center">
                            <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-amber/12 text-amber ring-2 ring-amber/20">
                                <User className="h-12 w-12" />
                            </div>
                            <h2 className="font-display text-xl text-linen">John Doe</h2>
                            <p className="mb-6 text-sm text-muted">john.doe@example.com</p>
                            <Button variant="outline" size="sm" className="w-full">
                                <Settings className="mr-2 h-4 w-4" /> Edit Profile
                            </Button>
                        </div>

                        <div className="mt-6 rounded-2xl border border-hairline bg-raised p-3">
                            <nav className="space-y-1">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={cn(
                                            'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                                            activeTab === tab.id
                                                ? 'bg-amber/12 text-amber'
                                                : 'text-muted hover:bg-white/5 hover:text-linen'
                                        )}
                                    >
                                        <tab.icon className="h-4 w-4" />
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1">
                        <div className="min-h-[500px] rounded-2xl border border-hairline bg-raised p-6 md:p-8">
                            <h2 className="mb-8 font-display text-2xl text-linen">
                                {tabs.find((t) => t.id === activeTab)?.label}
                            </h2>

                            {activeTab === 'saved' && (
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    {MOCK_SAVED_LISTINGS.map((listing) => (
                                        <ListingCard key={listing.id} listing={listing} />
                                    ))}
                                </div>
                            )}

                            {activeTab === 'seen' && (
                                <EmptyState
                                    icon={Eye}
                                    title="Nothing seen yet"
                                    hint="Homes you view will gather here so you can return to them anytime."
                                    cta={
                                        <Link to="/listings">
                                            <Button variant="outline">Browse Listings</Button>
                                        </Link>
                                    }
                                />
                            )}

                            {activeTab === 'contacted' && (
                                <EmptyState
                                    icon={MessageSquare}
                                    title="No conversations yet"
                                    hint="Reach out to an advisor and your enquiries will appear right here."
                                    cta={
                                        <Link to="/listings">
                                            <Button variant="outline">Find a home</Button>
                                        </Link>
                                    }
                                />
                            )}

                            {activeTab === 'visited' && (
                                <EmptyState
                                    icon={Calendar}
                                    title="No site visits scheduled"
                                    hint="Book a tour and your upcoming visits will be listed in one calm place."
                                    cta={
                                        <Link to="/listings">
                                            <Button variant="outline">Schedule a visit</Button>
                                        </Link>
                                    }
                                />
                            )}
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    )
}

export default Profile
