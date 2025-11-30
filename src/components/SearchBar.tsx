import { useState } from 'react'
import { MapPin, SlidersHorizontal } from 'lucide-react'
import { Button } from './design-system/Button'
import { cn } from './design-system/Button'

export const SearchBar = () => {
    const [activeTab, setActiveTab] = useState('buy')

    return (
        <div className="w-full max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
            <div className="flex gap-2 mb-4">
                {['buy', 'rent', 'sold'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                            "px-6 py-2 rounded-full text-sm font-medium transition-all",
                            activeTab === tab
                                ? "bg-slate-900 text-white shadow-lg scale-105"
                                : "bg-white/40 text-slate-700 hover:bg-white/60 hover:text-slate-900 backdrop-blur-sm"
                        )}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            <div className="glass-panel p-3 rounded-2xl flex flex-col md:flex-row gap-3 shadow-deep">
                <div className="flex-1 relative group">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-brand-primary transition-colors" />
                    <input
                        type="text"
                        placeholder="Search by city, neighborhood, or address..."
                        className="w-full h-14 pl-12 pr-4 rounded-xl bg-white/60 border border-transparent focus:bg-white focus:border-brand-primary/20 focus:ring-4 focus:ring-brand-primary/10 transition-all outline-none placeholder:text-slate-500 text-slate-900 text-lg"
                    />
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="h-14 px-6 bg-white/60 border-transparent hover:bg-white text-slate-700">
                        <SlidersHorizontal className="w-5 h-5" />
                        <span className="ml-2 hidden md:inline">Filters</span>
                    </Button>
                    <Button size="lg" className="h-14 px-8 bg-brand-primary hover:bg-blue-600 text-white shadow-lg shadow-blue-500/30 text-lg font-medium">
                        Search
                    </Button>
                </div>
            </div>
        </div>
    )
}
