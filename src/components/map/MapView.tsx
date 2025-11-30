// import React from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

// Fix for default marker icon
// In a real app, we would import these assets properly or use a custom icon component
// For now, we'll try to use the CDN or base64 if possible, or just rely on CSS if the assets are missing.
// Actually, with Vite, we might need to handle assets differently.
// Let's use a custom divIcon for better styling anyway.

const customIcon = L.divIcon({
    className: 'custom-marker',
    html: `<div class="w-8 h-8 bg-brand-primary rounded-full border-4 border-white shadow-lg flex items-center justify-center">
          <div class="w-2 h-2 bg-white rounded-full"></div>
         </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
})

const MapView = ({ listings: _listings }: { listings?: any[] }) => {
    return (
        <div className="h-full w-full rounded-2xl overflow-hidden shadow-soft border border-slate-200">
            <MapContainer center={[34.0522, -118.2437]} zoom={12} scrollWheelZoom={false} className="h-full w-full">
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                />
                <Marker position={[34.0522, -118.2437]} icon={customIcon}>
                    <Popup>
                        <div className="p-2">
                            <h3 className="font-bold">Los Angeles</h3>
                            <p>Center point</p>
                        </div>
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    )
}

export default MapView
