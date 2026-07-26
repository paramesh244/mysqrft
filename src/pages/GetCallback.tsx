import { useState } from 'react'
import { Phone } from 'lucide-react'
import { Button } from '../components/design-system/Button'
import { Input } from '../components/design-system/Input'
import { FormSuccess } from '../components/design-system/FormSuccess'

const selectClass =
    'w-full rounded-xl border border-hairline bg-white/3 px-4 py-3 text-sm text-linen outline-none focus:border-amber/60'

const GetCallback = ({ title, description }: { title: string; description: string }) => {
    const [sent, setSent] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        mobile: '',
        preferredTime: 'morning'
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
                            <Phone className="h-6 w-6" />
                        </div>
                        <div>
                            <h1 className="font-display text-3xl text-linen">{title}</h1>
                            <p className="mt-1 text-sm text-muted">{description}</p>
                        </div>
                    </div>

                    {sent ? (
                        <FormSuccess
                            title="Callback requested"
                            message="Thank you — one of our home advisors will call you back at your preferred time."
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

                            <div>
                                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">Preferred time</label>
                                <select
                                    value={formData.preferredTime}
                                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                                    className={selectClass}
                                >
                                    <option className="bg-surface" value="morning">Morning (9 AM – 12 PM)</option>
                                    <option className="bg-surface" value="afternoon">Afternoon (12 – 4 PM)</option>
                                    <option className="bg-surface" value="evening">Evening (4 – 7 PM)</option>
                                </select>
                            </div>

                            <Button type="submit" size="lg" className="w-full">
                                Request callback
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}

export default GetCallback
