// import React from 'react'
import { Button } from '../components/design-system/Button'
import { Input } from '../components/design-system/Input'

const PostListing = () => {
    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            <div className="bg-white rounded-2xl shadow-soft p-8">
                <h1 className="text-3xl font-bold mb-2">Post a Listing</h1>
                <p className="text-slate-500 mb-8">Fill in the details to list your property.</p>

                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input label="Property Title" placeholder="e.g. Modern Downtown Apartment" />
                        <Input label="Price" placeholder="$" type="number" />
                    </div>

                    <Input label="Address" placeholder="Full property address" />

                    <div className="grid grid-cols-3 gap-6">
                        <Input label="Beds" type="number" />
                        <Input label="Baths" type="number" />
                        <Input label="Sqft" type="number" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Description</label>
                        <textarea className="w-full p-3 bg-white/50 rounded-xl border border-slate-200 h-32" placeholder="Describe your property..." />
                    </div>

                    <Button size="lg" className="w-full">Create Listing</Button>
                </form>
            </div>
        </div>
    )
}

export default PostListing
