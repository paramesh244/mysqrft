// import React from 'react'
import { Button } from '../components/design-system/Button'

const Profile = () => {
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-white rounded-2xl shadow-soft p-8">
                <div className="flex items-center gap-6 mb-8 border-b border-slate-100 pb-8">
                    <div className="w-24 h-24 bg-slate-200 rounded-full" />
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">John Doe</h1>
                        <p className="text-slate-500">Member since 2024</p>
                        <Button variant="outline" size="sm" className="mt-4">Edit Profile</Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-6 bg-slate-50 rounded-xl">
                        <h3 className="font-bold text-lg mb-2">Saved Homes</h3>
                        <p className="text-3xl font-bold text-brand-primary">12</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-xl">
                        <h3 className="font-bold text-lg mb-2">Inquiries</h3>
                        <p className="text-3xl font-bold text-brand-primary">5</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-xl">
                        <h3 className="font-bold text-lg mb-2">My Listings</h3>
                        <p className="text-3xl font-bold text-brand-primary">0</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile
