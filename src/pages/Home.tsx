import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ScrollExpandMedia from '../components/ui/scroll-expansion-hero'
import { SearchBar } from '../components/SearchBar'
import { ListingCard } from '../components/listings/ListingCard'
import { Section } from '../components/design-system/Section'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { motion } from 'framer-motion'
import { Reveal } from '../components/design-system/Reveal'
import { Stagger, StaggerItem } from '../components/design-system/motion'
import { buttonVariants, buttonSizes, cn } from '../components/design-system/Button'
import { PremiumBuilders } from '../components/home/PremiumBuilders'
import { Services } from '../components/home/Services'
import { PriceTrends } from '../components/home/PriceTrends'
import { NewlyAdded } from '../components/home/NewlyAdded'
import { AISection } from '../components/ai/AISection'
import { MOCK_LISTINGS } from '../data/mockListings'
import cliffImg from '../assets/images/cliff-edge-dusk-valley.png'
import homeRevealImg from '../assets/images/home-reveal-dusk-luxury.png'

// Cliff fades away to reveal the home glowing behind it.
const CLIFF_IMG = cliffImg
const PROPERTY_IMG = homeRevealImg

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* ================= HERO — scroll to reveal your home ================= */}
            <ScrollExpandMedia
                mediaType="image"
                mediaSrc={PROPERTY_IMG}
                bgImageSrc={CLIFF_IMG}
                title="Find your home"
                date="Twelve thousand homes across India's most-loved cities, quietly waiting — somewhere at dusk, one of them is yours."
                scrollToExpand="Scroll to reveal"
                textBlend
                overlayContent
            >
                <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 rounded-3xl border border-hairline bg-ink/40 p-6 text-center backdrop-blur-xl md:p-8">
                    <div>
                        <Eyebrow className="justify-center">Across India's most-loved cities</Eyebrow>
                        <h2 className="mt-4 font-display text-3xl leading-tight text-linen md:text-4xl">
                            Now, <span className="italic text-amber">find where you belong.</span>
                        </h2>
                    </div>
                    <div className="flex w-full justify-center">
                        <SearchBar />
                    </div>
                </div>
            </ScrollExpandMedia>

            {/* Trusted developers */}
            <PremiumBuilders />

            {/* ================= FEATURED ================= */}
            <Section spacing="lg">
                <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <Eyebrow>Handpicked for you</Eyebrow>
                        <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight text-linen md:text-5xl">
                            A few homes we can't stop <span className="italic text-amber">thinking about.</span>
                        </h2>
                    </div>
                    <Link
                        to="/listings"
                        className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.14em] text-muted transition-colors hover:text-amber"
                    >
                        View all homes
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>

                <Stagger
                    className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
                    stagger={0.1}
                    delayChildren={0.15}
                >
                    {MOCK_LISTINGS.slice(0, 3).map((listing) => (
                        <StaggerItem key={listing.id} from="up" tilt={1.5} className="h-full">
                            <ListingCard listing={listing} />
                        </StaggerItem>
                    ))}
                </Stagger>
            </Section>

            <NewlyAdded />
            <PriceTrends />
            <Services />
            <AISection />

            {/* ================= CLOSING CTA ================= */}
            <section className="relative overflow-hidden">
                <div className="absolute inset-0 overflow-hidden">
                    {/* Slow ken-burns drift so the final frame breathes */}
                    <img
                        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=80"
                        alt="A warm, lit living room at dusk"
                        className="h-full w-full animate-kenburns object-cover"
                    />
                    <div className="absolute inset-0 bg-ink/80" />
                    <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-ink" />
                </div>

                <div className="relative z-10 mx-auto max-w-3xl px-6 py-32 text-center md:py-44">
                    <Reveal>
                        <Eyebrow className="justify-center">List with us</Eyebrow>
                    </Reveal>

                    {/* Headline arrives word by word; the accent line ignites last */}
                    <h2 className="mt-6 font-display text-4xl leading-tight text-linen md:text-6xl">
                        <Stagger as="span" className="inline-block" stagger={0.08} delayChildren={0.1}>
                            {['Have', 'a', 'home', 'to', 'share?'].map((w) => (
                                <StaggerItem as="span" key={w} className="mr-[0.25em] inline-block">
                                    {w}
                                </StaggerItem>
                            ))}
                        </Stagger>
                        <span className="mt-2 block italic text-amber">
                            <Stagger as="span" className="inline-block" stagger={0.08} delayChildren={0.5}>
                                {['Light', 'it', 'up', 'for', 'someone.'].map((w) => (
                                    <StaggerItem as="span" key={w} className="mr-[0.25em] inline-block">
                                        {w}
                                    </StaggerItem>
                                ))}
                            </Stagger>
                        </span>
                    </h2>

                    <Reveal delay={0.6}>
                        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-linen/70">
                            List your property for free and reach thousands of people looking for
                            exactly what you've built.
                        </p>
                        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                            <motion.span
                                className="inline-flex rounded-full"
                                initial={{ boxShadow: '0 0 0 0 rgba(242,200,121,0)' }}
                                whileInView={{
                                    boxShadow: [
                                        '0 0 0 0 rgba(242,200,121,0)',
                                        '0 0 44px 2px rgba(242,200,121,0.55)',
                                        '0 0 0 0 rgba(242,200,121,0)',
                                    ],
                                }}
                                viewport={{ once: true, margin: '-80px' }}
                                transition={{ duration: 1.6, delay: 0.9, times: [0, 0.5, 1] }}
                            >
                                <Link
                                    to="/post"
                                    className={cn(
                                        'inline-flex items-center justify-center gap-2 rounded-full transition-all active:scale-[0.97]',
                                        buttonVariants['primary'],
                                        buttonSizes['lg']
                                    )}
                                >
                                    List your home
                                    <ArrowUpRight className="h-4 w-4" />
                                </Link>
                            </motion.span>
                            <Link
                                to="/about"
                                className={cn(
                                    'inline-flex items-center justify-center rounded-full transition-all active:scale-[0.97]',
                                    buttonVariants['outline'],
                                    buttonSizes['lg']
                                )}
                            >
                                How it works
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    )
}

export default Home
