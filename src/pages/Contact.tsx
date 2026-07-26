import { useState } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { Button } from '../components/design-system/Button'
import { Input } from '../components/design-system/Input'
import { Section } from '../components/design-system/Section'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { Reveal } from '../components/design-system/Reveal'
import { FormSuccess } from '../components/design-system/FormSuccess'

const contactInfo = [
    {
        icon: Phone,
        title: 'Phone',
        details: ['+91 1800-123-4567', '+91 1800-765-4321'],
        description: 'Mon–Sat, 9 AM – 7 PM'
    },
    {
        icon: Mail,
        title: 'Email',
        details: ['support@cityhomes.com', 'sales@cityhomes.com'],
        description: 'We\'ll respond within 24 hours'
    },
    {
        icon: MapPin,
        title: 'Head Office',
        details: ['123 Business Park, MG Road', 'Bangalore, Karnataka 560001'],
        description: 'Visit us during business hours'
    },
    {
        icon: Clock,
        title: 'Business Hours',
        details: ['Monday – Saturday: 9 AM – 7 PM', 'Sunday: Closed'],
        description: 'We\'re here to help'
    },
]

const offices = [
    { city: 'Mumbai', address: '456 Marine Drive, Mumbai 400020', phone: '+91 22-1234-5678' },
    { city: 'Delhi', address: '789 Connaught Place, New Delhi 110001', phone: '+91 11-2345-6789' },
    { city: 'Bangalore', address: '123 Business Park, Bangalore 560001', phone: '+91 80-3456-7890' },
    { city: 'Hyderabad', address: '321 Hi-Tech City, Hyderabad 500081', phone: '+91 40-4567-8901' },
]

const Contact = () => {
    const [sent, setSent] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSent(true)
    }

    return (
        <div className="min-h-screen bg-ink pt-24">
            {/* Hero band */}
            <Section spacing="lg">
                <div className="max-w-3xl">
                    <Eyebrow>Contact us</Eyebrow>
                    <h1 className="mt-4 font-display text-5xl md:text-6xl leading-tight text-linen">
                        Let's start a <span className="italic text-amber">conversation.</span>
                    </h1>
                    <p className="mt-6 text-lg text-muted leading-relaxed">
                        Have questions? We're here to help. Reach out and we'll respond as soon as we can.
                    </p>
                </div>
            </Section>

            {/* Contact info cards */}
            <Section spacing="md">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {contactInfo.map((info, index) => (
                        <Reveal key={info.title} delay={index * 0.06}>
                            <div className="h-full rounded-2xl border border-hairline bg-raised p-6 transition-all duration-300 hover:border-amber/30">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber/12 text-amber">
                                    <info.icon className="h-5 w-5" />
                                </div>
                                <h3 className="mt-4 font-display text-lg text-linen">{info.title}</h3>
                                <div className="mt-2 space-y-0.5">
                                    {info.details.map((detail, i) => (
                                        <p key={i} className="text-sm text-muted">{detail}</p>
                                    ))}
                                </div>
                                <p className="mt-3 text-xs text-faint">{info.description}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* Contact form */}
            <Section spacing="md">
                <div className="mx-auto max-w-3xl">
                    <div className="mb-10 text-center">
                        <Eyebrow className="justify-center">Send a message</Eyebrow>
                        <h2 className="mt-4 font-display text-4xl md:text-5xl text-linen">
                            Tell us what you're <span className="italic text-amber">looking for.</span>
                        </h2>
                        <p className="mt-4 text-muted leading-relaxed">
                            Fill out the form below and our team will get back to you within 24 hours.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-hairline bg-raised p-8">
                        {sent ? (
                            <FormSuccess
                                title="Message received"
                                message="Thank you for reaching out — our team will get back to you within 24 hours."
                            />
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid gap-6 md:grid-cols-2">
                                    <Input
                                        label="Full name"
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="Enter your full name"
                                        required
                                    />
                                    <Input
                                        label="Email address"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>

                                <div className="grid gap-6 md:grid-cols-2">
                                    <Input
                                        label="Phone number"
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder="Enter your phone number"
                                        required
                                    />
                                    <Input
                                        label="Subject"
                                        type="text"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        placeholder="What is this regarding?"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">Message</label>
                                    <textarea
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Tell us more about your inquiry…"
                                        rows={6}
                                        className="w-full resize-none rounded-xl border border-hairline bg-white/3 px-4 py-3 text-sm text-linen placeholder:text-faint outline-none transition-all duration-200 focus:border-amber/60 focus:bg-white/5 focus:ring-4 focus:ring-amber/10"
                                        required
                                    />
                                </div>

                                <Button type="submit" size="lg" className="w-full">
                                    Send message
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </Section>

            {/* Office locations */}
            <Section spacing="md">
                <div className="mb-10 text-center">
                    <Eyebrow className="justify-center">Our offices</Eyebrow>
                    <h2 className="mt-4 font-display text-4xl md:text-5xl text-linen">
                        Find us <span className="italic text-amber">across India.</span>
                    </h2>
                    <p className="mt-4 text-muted">Visit us at any of our locations.</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {offices.map((office, index) => (
                        <Reveal key={office.city} delay={index * 0.06}>
                            <div className="h-full rounded-2xl border border-hairline bg-raised p-6 transition-all duration-300 hover:border-amber/30">
                                <h3 className="font-display text-xl text-linen">{office.city}</h3>
                                <div className="mt-4 space-y-3">
                                    <div className="flex items-start gap-2.5">
                                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                                        <p className="text-sm text-muted">{office.address}</p>
                                    </div>
                                    <div className="flex items-center gap-2.5">
                                        <Phone className="h-4 w-4 shrink-0 text-amber" />
                                        <p className="text-sm text-muted">{office.phone}</p>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* Map placeholder */}
            <Section spacing="md">
                <div className="flex h-80 items-center justify-center rounded-2xl border border-hairline bg-raised">
                    <div className="text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber/12 text-amber">
                            <MapPin className="h-6 w-6" />
                        </div>
                        <p className="mt-4 font-display text-lg text-linen">Map view</p>
                        <p className="mt-1 text-sm text-faint">An interactive map of our locations lives here.</p>
                    </div>
                </div>
            </Section>
        </div>
    )
}

export default Contact
