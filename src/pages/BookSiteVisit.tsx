import { useState } from 'react'
import { Calendar } from 'lucide-react'
import { Button } from '../components/design-system/Button'
import { Input } from '../components/design-system/Input'
import { FormSuccess } from '../components/design-system/FormSuccess'

const selectClass =
    'w-full rounded-xl border border-hairline bg-white/3 px-4 py-3 text-sm text-linen outline-none focus:border-amber/60'

const BookSiteVisit = () => {
    const [sent, setSent] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        date: '',
        time: '',
        propertyType: 'apartment'
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSent(true)
    }

    return (
        <div className="min-h-screen bg-ink px-6 pb-24 pt-32">
            <div className="mx-auto max-w-2xl">
                <div className="rounded-2xl border border-hairline bg-raised p-8">
                    <div className="mb-8 flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber/12 text-amber">
                            <Calendar className="h-6 w-6" />
                        </div>
                        <div>
                            <h1 className="font-display text-3xl text-linen">
                                Book a <span className="italic text-amber">site visit.</span>
                            </h1>
                            <p className="mt-1 text-sm text-muted">Schedule a free, guided property tour.</p>
                        </div>
                    </div>

                    {sent ? (
                        <FormSuccess
                            title="Site visit booked"
                            message="Thank you — we'll confirm your tour and reach out shortly with the details."
                        />
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Input
                                label="Full name"
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Enter your full name"
                                required
                            />

                            <Input
                                label="Mobile number"
                                type="tel"
                                value={formData.mobile}
                                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                                placeholder="Enter your mobile number"
                                required
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Preferred date"
                                    type="date"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    required
                                />
                                <Input
                                    label="Preferred time"
                                    type="time"
                                    value={formData.time}
                                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">Property type</label>
                                <select
                                    value={formData.propertyType}
                                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                                    className={selectClass}
                                >
                                    <option className="bg-surface" value="apartment">Apartment</option>
                                    <option className="bg-surface" value="house">House</option>
                                    <option className="bg-surface" value="villa">Villa</option>
                                    <option className="bg-surface" value="plot">Plot</option>
                                </select>
                            </div>

                            <Button type="submit" size="lg" className="w-full">
                                Confirm site visit
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}

export default BookSiteVisit
