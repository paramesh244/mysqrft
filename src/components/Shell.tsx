import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { User, Heart, Menu, X } from 'lucide-react'
import { Button } from './design-system/Button'
import { cn } from './design-system/Button'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const location = useLocation()
    const isHome = location.pathname === '/'
    const [scrolled, setScrolled] = useState(false)

    // Add scroll listener to toggle background
    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                isHome && !scrolled && !isMenuOpen ? 'bg-transparent py-6' : 'bg-white/80 backdrop-blur-lg border-b border-white/20 py-4 shadow-sm'
            )}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-gradient-to-tr from-brand-primary to-brand-accent rounded-lg flex items-center justify-center text-white font-bold shadow-lg group-hover:shadow-brand-primary/50 transition-all">
                            C
                        </div>
                        <span className={cn("text-xl font-display font-bold tracking-tight", isHome && !scrolled && !isMenuOpen ? "text-slate-900" : "text-slate-900")}>
                            CityHomes
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        <Link to="/listings" className="text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Buy</Link>
                        <Link to="/listings?type=rent" className="text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Rent</Link>
                        <Link to="/post" className="text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors">Sell</Link>
                        <div className="h-4 w-px bg-slate-200" />
                        <Button variant="ghost" size="sm" className="gap-2">
                            <Heart className="w-4 h-4" />
                            <span className="hidden lg:inline">Saved</span>
                        </Button>
                        <Button variant="primary" size="sm" className="gap-2">
                            <User className="w-4 h-4" />
                            Sign In
                        </Button>
                    </nav>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden p-2 text-slate-600"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-4 md:hidden shadow-xl animate-in slide-in-from-top-5">
                    <nav className="flex flex-col gap-4">
                        <Link to="/listings" className="text-lg font-medium text-slate-900">Buy</Link>
                        <Link to="/listings?type=rent" className="text-lg font-medium text-slate-900">Rent</Link>
                        <Link to="/post" className="text-lg font-medium text-slate-900">Sell</Link>
                        <hr className="border-slate-100" />
                        <Button variant="ghost" className="justify-start gap-2">
                            <Heart className="w-4 h-4" /> Saved Homes
                        </Button>
                        <Button variant="primary" className="justify-center gap-2">
                            <User className="w-4 h-4" /> Sign In
                        </Button>
                    </nav>
                </div>
            )}
        </header>
    )
}

const Footer = () => (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <div className="flex items-center gap-2 mb-4 text-white">
                        <div className="w-6 h-6 bg-gradient-to-tr from-brand-primary to-brand-accent rounded flex items-center justify-center font-bold text-xs">C</div>
                        <span className="font-display font-bold">CityHomes</span>
                    </div>
                    <p className="text-sm leading-relaxed">
                        Premium properties in the world's most vibrant cities. Find your dream home with immersive 3D tours.
                    </p>
                </div>
                <div>
                    <h4 className="text-white font-medium mb-4">Discover</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/listings" className="hover:text-white transition-colors">New York</Link></li>
                        <li><Link to="/listings" className="hover:text-white transition-colors">Los Angeles</Link></li>
                        <li><Link to="/listings" className="hover:text-white transition-colors">London</Link></li>
                        <li><Link to="/listings" className="hover:text-white transition-colors">Tokyo</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-medium mb-4">Company</h4>
                    <ul className="space-y-2 text-sm">
                        <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                        <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                        <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                        <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-medium mb-4">Newsletter</h4>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-brand-primary"
                        />
                        <Button size="sm">Subscribe</Button>
                    </div>
                </div>
            </div>
            <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-center md:text-left flex flex-col md:flex-row justify-between items-center">
                <p>&copy; 2024 CityHomes Inc. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <Link to="/privacy" className="hover:text-white">Privacy</Link>
                    <Link to="/terms" className="hover:text-white">Terms</Link>
                    <Link to="/sitemap" className="hover:text-white">Sitemap</Link>
                </div>
            </div>
        </div>
    </footer>
)

export const Shell = ({ children }: { children: React.ReactNode }) => {
    const location = useLocation()
    const isHome = location.pathname === '/'

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className={cn("flex-1", !isHome && "pt-24")}>
                {children}
            </main>
            <Footer />
        </div>
    )
}
