import { Building2, Users, Award, TrendingUp, Target, Heart } from 'lucide-react'
import { Section } from '../components/design-system/Section'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { Reveal } from '../components/design-system/Reveal'

const stats = [
    { value: '10,000+', label: 'Properties listed' },
    { value: '5,000+', label: 'Happy homeowners' },
    { value: '50+', label: 'Cities covered' },
    { value: '15+', label: 'Years of care' },
]

const values = [
    {
        icon: Target,
        title: 'Our Mission',
        description:
            'To make buying, selling, and renting a home feel accessible, transparent, and genuinely calm — for everyone.',
    },
    {
        icon: Heart,
        title: 'Our Vision',
        description:
            'To be the most trusted place people turn to when they are ready to find somewhere that finally feels like theirs.',
    },
    {
        icon: Award,
        title: 'Our Values',
        description:
            'Integrity, transparency, and a customer-first instinct quietly shape every decision we make.',
    },
]

const team = [
    { name: 'Rajesh Kumar', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80' },
    { name: 'Priya Sharma', role: 'Head of Operations', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
    { name: 'Amit Patel', role: 'Chief Technology Officer', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' },
    { name: 'Sneha Reddy', role: 'Head of Customer Success', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80' },
]

const features = [
    { icon: Users, title: 'Expert Guidance', description: 'A seasoned team offering personal, unhurried support at every step of your journey.' },
    { icon: Building2, title: 'Verified Listings', description: 'Every home is checked — accurate details, honest photos, transparent pricing.' },
    { icon: TrendingUp, title: 'Market Insights', description: 'Real-time data and quiet, considered trends so you can decide with confidence.' },
    { icon: Award, title: 'Award-Winning Service', description: 'Recognised for excellence in customer care and thoughtful innovation.' },
    { icon: Target, title: 'End-to-End Solutions', description: 'From the first search to legal help and home loans, we stay beside you throughout.' },
    { icon: Heart, title: 'Customer First', description: 'Your peace of mind is the point. We happily go the extra mile to earn it.' },
]

const About = () => {
    return (
        <div className="flex flex-col">
            {/* ================= HERO ================= */}
            <Section spacing="lg">
                <div className="mx-auto max-w-3xl text-center">
                    <Reveal>
                        <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber/12 text-amber">
                            <Building2 className="h-7 w-7" />
                        </span>
                        <Eyebrow className="justify-center">Who we are</Eyebrow>
                        <h1 className="mt-6 font-display text-5xl leading-tight text-linen md:text-6xl">
                            A calmer way to come <span className="italic text-amber">home.</span>
                        </h1>
                        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">
                            Your trusted partner in finding the right home. We are here to make real
                            estate feel simple, transparent, and genuinely human.
                        </p>
                    </Reveal>
                </div>
            </Section>

            {/* ================= STATS ================= */}
            <Section spacing="md">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {stats.map((stat, index) => (
                        <Reveal key={stat.label} delay={index * 0.08}>
                            <div className="text-center">
                                <div className="font-display text-4xl text-amber md:text-5xl">{stat.value}</div>
                                <div className="mt-2 text-sm text-muted">{stat.label}</div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* ================= OUR STORY ================= */}
            <Section spacing="lg">
                <div className="mx-auto max-w-3xl">
                    <div className="mb-8 text-center">
                        <Eyebrow className="justify-center">Our story</Eyebrow>
                        <h2 className="mt-4 font-display text-4xl leading-tight text-linen md:text-5xl">
                            Built on trust, one home at a <span className="italic text-amber">time.</span>
                        </h2>
                    </div>
                    <div className="space-y-5 text-base leading-relaxed text-muted">
                        <p>
                            Founded in 2009, CityHomes began with a simple idea: that finding a home
                            should feel reassuring, not overwhelming. What started as a small team of
                            people who cared has grown into one of India's most-loved property
                            platforms.
                        </p>
                        <p>
                            Over the years we have helped thousands of families settle into homes they
                            love, guided investors toward smart decisions, and supported sellers in
                            finding the right people for what they built. Our growth rests on trust,
                            transparency, and a steady commitment to the people we serve.
                        </p>
                        <p>
                            Today, CityHomes reaches more than 50 cities across India — from listings
                            to home loans, legal assistance, and property management. We lean on
                            thoughtful technology for accurate valuations, virtual tours, and calm,
                            seamless transactions.
                        </p>
                    </div>
                </div>
            </Section>

            {/* ================= VALUES ================= */}
            <Section spacing="lg">
                <div className="mb-12 text-center">
                    <Eyebrow className="justify-center">What drives us</Eyebrow>
                    <h2 className="mt-4 font-display text-4xl leading-tight text-linen md:text-5xl">
                        The quiet things we <span className="italic text-amber">stand for.</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
                    {values.map((value, index) => (
                        <Reveal key={value.title} delay={index * 0.08}>
                            <div className="h-full rounded-2xl border border-hairline bg-raised p-8 transition-all duration-300 hover:border-amber/30">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber/12 text-amber">
                                    <value.icon className="h-5 w-5" />
                                </span>
                                <h3 className="mt-6 font-display text-xl text-linen">{value.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-muted">{value.description}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* ================= TEAM ================= */}
            <Section spacing="lg">
                <div className="mb-12 text-center">
                    <Eyebrow className="justify-center">The people behind it</Eyebrow>
                    <h2 className="mt-4 font-display text-4xl leading-tight text-linen md:text-5xl">
                        Meet the ones who <span className="italic text-amber">lead the way.</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
                    {team.map((member, index) => (
                        <Reveal key={member.name} delay={index * 0.08}>
                            <div className="group overflow-hidden rounded-2xl border border-hairline bg-raised transition-all duration-300 hover:border-amber/30">
                                <div className="overflow-hidden">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-6">
                                    <h3 className="font-display text-lg text-linen">{member.name}</h3>
                                    <p className="mt-1 text-sm text-amber">{member.role}</p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* ================= WHY CHOOSE US ================= */}
            <Section spacing="lg">
                <div className="mb-12 text-center">
                    <Eyebrow className="justify-center">Why CityHomes</Eyebrow>
                    <h2 className="mt-4 font-display text-4xl leading-tight text-linen md:text-5xl">
                        Reasons people stay with <span className="italic text-amber">us.</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature, index) => (
                        <Reveal key={feature.title} delay={index * 0.08}>
                            <div className="h-full rounded-2xl border border-hairline bg-raised p-6 transition-all duration-300 hover:border-amber/30">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber/12 text-amber">
                                    <feature.icon className="h-5 w-5" />
                                </span>
                                <h3 className="mt-5 font-display text-lg text-linen">{feature.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>
        </div>
    )
}

export default About
