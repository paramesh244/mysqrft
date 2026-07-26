import { useState } from 'react'
import { Button } from '../components/design-system/Button'
import { Input } from '../components/design-system/Input'
import { Eyebrow } from '../components/design-system/Eyebrow'
import { FormSuccess } from '../components/design-system/FormSuccess'

const PostListing = () => {
    const [sent, setSent] = useState(false)

    return (
        <div className="bg-ink">
            <div className="mx-auto max-w-3xl px-6 py-20">
                <div className="mb-10">
                    <Eyebrow>List with us</Eyebrow>
                    <h1 className="mt-3 font-display text-4xl leading-tight text-linen md:text-5xl">
                        Post a <span className="italic text-amber">home.</span>
                    </h1>
                    <p className="mt-3 text-muted leading-relaxed">
                        Share the details and our team will help your property find its next owner.
                    </p>
                </div>

                <div className="rounded-2xl border border-hairline bg-raised p-6 md:p-8">
                    {sent ? (
                        <FormSuccess
                            title="Listing submitted"
                            message="Thank you — our team will review your property and be in touch shortly."
                        />
                    ) : (
                        <form
                            className="space-y-6"
                            onSubmit={(e) => {
                                e.preventDefault()
                                setSent(true)
                            }}
                        >
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <Input label="Property Title" placeholder="e.g. Modern Downtown Apartment" required />
                                <Input label="Price" placeholder="₹" type="number" required />
                            </div>

                            <Input label="Address" placeholder="Full property address" required />

                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
                                        Property Type
                                    </label>
                                    <select
                                        className="w-full rounded-xl border border-hairline bg-white/3 px-4 py-3 text-sm text-linen outline-none focus:border-amber/60"
                                        defaultValue="apartment"
                                    >
                                        <option className="bg-surface" value="apartment">Apartment</option>
                                        <option className="bg-surface" value="villa">Villa</option>
                                        <option className="bg-surface" value="house">Independent House</option>
                                        <option className="bg-surface" value="plot">Plot</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
                                        Listing For
                                    </label>
                                    <select
                                        className="w-full rounded-xl border border-hairline bg-white/3 px-4 py-3 text-sm text-linen outline-none focus:border-amber/60"
                                        defaultValue="sale"
                                    >
                                        <option className="bg-surface" value="sale">Sale</option>
                                        <option className="bg-surface" value="rent">Rent</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-6">
                                <Input label="Beds" type="number" />
                                <Input label="Baths" type="number" />
                                <Input label="Sqft" type="number" />
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
                                    Description
                                </label>
                                <textarea
                                    className="h-32 w-full rounded-xl border border-hairline bg-white/3 px-4 py-3 text-sm text-linen placeholder:text-faint outline-none transition-colors focus:border-amber/60"
                                    placeholder="Describe your property…"
                                />
                            </div>

                            <Button size="lg" type="submit" className="w-full">
                                Create Listing
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}

export default PostListing
