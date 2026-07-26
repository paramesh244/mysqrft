import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Menu, X, ArrowUpRight } from 'lucide-react'
import { buttonVariants, buttonSizes, cn } from './design-system/Button'
import { AIDock } from './ai/AIDock'
import { AINavLink } from './ai/AINavLink'

const NAV_LINKS = [
    { to: '/listings', label: 'Buy' },
    { to: '/listings?type=rent', label: 'Rent' },
    { to: '/post', label: 'Sell' },
    { to: '/property-guide', label: 'Guides' },
    { to: '/about', label: 'About' },
]

const Wordmark = ({ className }: { className?: string }) => (
    <Link to="/" className={cn('group inline-flex items-baseline gap-[2px]', className)}>
        <span className="font-display text-[1.6rem] leading-none tracking-tight text-linen">
            my
        </span>
        <span className="font-display text-[1.6rem] leading-none tracking-tight italic text-amber transition-colors group-hover:text-amber-deep">
            sqrft
        </span>
    </Link>
)

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const location = useLocation()
    const isHome = location.pathname === '/'
    const [scrolled, setScrolled] = useState(false)

    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 24)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const solid = !isHome || scrolled || isMenuOpen

    return (
        <header
            className={cn(
                'fixed top-0 inset-x-0 z-50 transition-all duration-500',
                solid
                    ? 'glass-strong border-b border-hairline py-3'
                    : 'bg-transparent py-5 border-b border-transparent'
            )}
        >
            <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
                <div className="grid grid-cols-2 md:grid-cols-3 items-center">
                    {/* Left — wordmark */}
                    <div className="flex items-center">
                        <Wordmark />
                    </div>

                    {/* Center — nav on a hairline */}
                    <nav className="hidden md:flex items-center justify-center gap-9">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.label}
                                to={link.to}
                                className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:text-linen"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Right — saved + primary pill */}
                    <div className="hidden md:flex items-center justify-end gap-5">
                        <AINavLink />
                        <Link
                            to="/profile"
                            className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] text-muted transition-colors hover:text-linen"
                        >
                            <Heart className="h-4 w-4" />
                            <span className="hidden lg:inline">Saved</span>
                        </Link>
                        <Link
                            to="/login"
                            className={cn(
                                'inline-flex items-center justify-center rounded-full transition-all duration-300 active:scale-[0.97]',
                                buttonVariants['secondary'],
                                buttonSizes['sm'],
                                'gap-1.5'
                            )}
                        >
                            Sign in
                            <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </div>

                    {/* Mobile toggle */}
                    <button
                        className="md:hidden justify-self-end p-2 text-linen"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    >
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {isMenuOpen && (
                <div className="absolute top-full inset-x-0 glass-strong border-b border-hairline p-6 md:hidden">
                    <nav className="flex flex-col gap-1">
                        <AINavLink variant="mobile" onNavigate={() => setIsMenuOpen(false)} />
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.label}
                                to={link.to}
                                onClick={() => setIsMenuOpen(false)}
                                className="py-3 font-display text-2xl text-linen border-b border-hairline"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="mt-5 flex flex-col gap-3">
                            <Link
                                to="/profile"
                                onClick={() => setIsMenuOpen(false)}
                                className={cn(
                                    'inline-flex items-center justify-center rounded-full gap-2',
                                    buttonVariants['outline'],
                                    buttonSizes['md']
                                )}
                            >
                                <Heart className="h-4 w-4" /> Saved homes
                            </Link>
                            <Link
                                to="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className={cn(
                                    'inline-flex items-center justify-center rounded-full gap-2',
                                    buttonVariants['primary'],
                                    buttonSizes['md']
                                )}
                            >
                                Sign in
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    )
}

const FOOTER_CITIES = ['Bangalore', 'Mumbai', 'Chennai', 'Hyderabad', 'Pune']

const Footer = () => (
    <footer className="relative border-t border-hairline bg-ink">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-10 py-20">
            {/* Closing line — the emotional sign-off */}
            <div className="max-w-2xl">
                <p className="font-display text-3xl md:text-4xl leading-tight text-linen">
                    The lights are on.
                    <span className="italic text-amber"> Come home.</span>
                </p>
                <Link
                    to="/listings"
                    className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-muted transition-colors hover:text-amber"
                >
                    Start your search
                    <ArrowUpRight className="h-4 w-4" />
                </Link>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-10 md:grid-cols-4">
                <div className="col-span-2 md:col-span-1">
                    <Wordmark />
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                        Homes worth coming home to, across India's most-loved cities.
                    </p>
                </div>

                <div>
                    <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-faint">Explore</h4>
                    <ul className="mt-4 space-y-2.5 text-sm">
                        {FOOTER_CITIES.map((c) => (
                            <li key={c}>
                                <Link to={`/listings?city=${c}`} className="text-muted transition-colors hover:text-linen">
                                    {c}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-faint">Company</h4>
                    <ul className="mt-4 space-y-2.5 text-sm">
                        <li><Link to="/about" className="text-muted transition-colors hover:text-linen">About</Link></li>
                        <li><Link to="/property-guide" className="text-muted transition-colors hover:text-linen">Property guide</Link></li>
                        <li><Link to="/contact" className="text-muted transition-colors hover:text-linen">Contact</Link></li>
                        <li><Link to="/post" className="text-muted transition-colors hover:text-linen">List your home</Link></li>
                    </ul>
                </div>

                <div className="col-span-2 md:col-span-1">
                    <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-faint">Stay in touch</h4>
                    <p className="mt-4 text-sm text-muted">New homes, quietly delivered.</p>
                    <form
                        className="mt-4 flex items-center gap-2"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <input
                            type="email"
                            required
                            placeholder="Email address"
                            className="h-11 w-full rounded-full border border-hairline bg-white/3 px-4 text-sm text-linen placeholder:text-faint focus:border-amber/60 focus:outline-none"
                        />
                        <button
                            type="submit"
                            className="h-11 shrink-0 rounded-full bg-amber px-5 text-sm font-semibold text-ink transition-colors hover:bg-amber-deep"
                        >
                            Join
                        </button>
                    </form>
                </div>
            </div>

            <div className="mt-16 flex flex-col gap-4 border-t border-hairline pt-8 text-xs text-faint md:flex-row md:items-center md:justify-between">
                <p>© {new Date().getFullYear()} mysqrft. Made for finding home.</p>
                <div className="flex gap-6">
                    <Link to="/about" className="transition-colors hover:text-muted">Privacy</Link>
                    <Link to="/about" className="transition-colors hover:text-muted">Terms</Link>
                    <Link to="/contact" className="transition-colors hover:text-muted">Support</Link>
                </div>
            </div>
        </div>
    </footer>
)

export const Shell = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation()
    const isHome = location.pathname === '/'

    return (
        <div className="flex min-h-screen flex-col bg-ink">
            <Header />
            <main className={cn('flex-1', !isHome && 'pt-24')}>{children}</main>
            <Footer />
            <AIDock />
        </div>
    )
}
