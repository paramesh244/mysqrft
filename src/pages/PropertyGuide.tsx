import { BookOpen, Home, FileText, Calculator, Shield, TrendingUp, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Section } from '../components/design-system/Section'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { Reveal } from '../components/design-system/Reveal'
import { buttonVariants, buttonSizes, cn } from '../components/design-system/Button'

const guides = [
    {
        icon: Home,
        title: 'First-Time Home Buyer Guide',
        description: 'Everything you need to know before buying your first home.',
        points: [
            'Understanding your budget and financing options',
            'Choosing the right location and property type',
            'Legal documentation and registration process',
            'A calm, thorough home inspection checklist',
            'Negotiation tips and closing the deal',
        ],
    },
    {
        icon: Calculator,
        title: 'Home Loan Guide',
        description: 'Navigate the home loan process with quiet confidence.',
        points: [
            'Types of home loans available',
            'Eligibility criteria and documentation',
            'Comparing interest rates honestly',
            'EMI calculation and repayment options',
            'Tax benefits on home loans',
        ],
    },
    {
        icon: FileText,
        title: 'Legal Documentation Guide',
        description: 'Understand every legal aspect of a property transaction.',
        points: [
            'Essential documents for a property purchase',
            'Title verification and clearance',
            'Sale deed and registration process',
            'Property tax and maintenance charges',
            'Common legal pitfalls to avoid',
        ],
    },
    {
        icon: TrendingUp,
        title: 'Property Investment Guide',
        description: 'Make considered, long-view real estate decisions.',
        points: [
            'Evaluating a property’s investment potential',
            'Rental yield and capital appreciation',
            'Location analysis and market trends',
            'Risk management strategies',
            'Exit strategies and resale considerations',
        ],
    },
    {
        icon: Shield,
        title: 'Renting Guide',
        description: 'A complete guide for tenants and landlords alike.',
        points: [
            'Finding the right rental property',
            'Rental agreement essentials',
            'Security deposit and rent negotiations',
            'Tenant rights and responsibilities',
            'Maintenance and dispute resolution',
        ],
    },
]

const PropertyGuide = () => {
    return (
        <div className="flex flex-col">
            {/* ================= HERO ================= */}
            <Section spacing="lg">
                <div className="mx-auto max-w-2xl text-center">
                    <Reveal>
                        <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber/12 text-amber">
                            <BookOpen className="h-7 w-7" />
                        </span>
                        <Eyebrow className="justify-center">Property guide</Eyebrow>
                        <h1 className="mt-6 font-display text-5xl leading-tight text-linen md:text-6xl">
                            Everything you need, <span className="italic text-amber">calmly explained.</span>
                        </h1>
                        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">
                            Considered guides to help you navigate every step of your property journey —
                            without the noise.
                        </p>
                    </Reveal>
                </div>
            </Section>

            {/* ================= GUIDES ================= */}
            <Section spacing="md">
                <div className="mx-auto flex max-w-4xl flex-col gap-8">
                    {guides.map((guide, index) => (
                        <Reveal key={guide.title} delay={index * 0.06}>
                            <div className="rounded-2xl border border-hairline bg-raised p-8 transition-all duration-300 hover:border-amber/30">
                                <div className="mb-6 flex items-start gap-4">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber/12 text-amber">
                                        <guide.icon className="h-6 w-6" />
                                    </span>
                                    <div>
                                        <h2 className="font-display text-2xl text-linen">{guide.title}</h2>
                                        <p className="mt-2 text-sm text-muted">{guide.description}</p>
                                    </div>
                                </div>
                                <ul className="space-y-3 sm:ml-16">
                                    {guide.points.map((point, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                                            <span className="text-sm leading-relaxed text-muted">{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* ================= HELP CTA ================= */}
            <Section spacing="lg">
                <Reveal>
                    <div className="mx-auto max-w-4xl rounded-2xl border border-hairline bg-raised p-8 md:p-12">
                        <div className="mb-8 text-center">
                            <Eyebrow className="justify-center">Still have questions</Eyebrow>
                            <h2 className="mt-4 font-display text-3xl leading-tight text-linen md:text-4xl">
                                Need a little more <span className="italic text-amber">help?</span>
                            </h2>
                            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
                                Our team is here to guide you through buying, loans, and legal advice —
                                whenever you are ready.
                            </p>
                        </div>

                        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-3">
                            <Link
                                to="/consultation"
                                className={cn(
                                    'inline-flex items-center justify-center gap-2 rounded-full transition-all active:scale-[0.97]',
                                    buttonVariants['primary'],
                                    buttonSizes['md']
                                )}
                            >
                                <Phone className="h-4 w-4" />
                                Get a call back
                            </Link>
                            <Link
                                to="/home-loan"
                                className={cn(
                                    'inline-flex items-center justify-center gap-2 rounded-full transition-all active:scale-[0.97]',
                                    buttonVariants['outline'],
                                    buttonSizes['md']
                                )}
                            >
                                <Calculator className="h-4 w-4" />
                                Home loan help
                            </Link>
                            <Link
                                to="/legal-advice"
                                className={cn(
                                    'inline-flex items-center justify-center gap-2 rounded-full transition-all active:scale-[0.97]',
                                    buttonVariants['outline'],
                                    buttonSizes['md']
                                )}
                            >
                                <FileText className="h-4 w-4" />
                                Legal advice
                            </Link>
                        </div>
                    </div>
                </Reveal>
            </Section>
        </div>
    )
}

export default PropertyGuide
