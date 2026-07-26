import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import type { Listing } from '../../data/mockListings'

// Approximate coordinates per city so markers spread across the map.
const CITY_COORDS: Record<string, [number, number]> = {
    Bangalore: [12.9716, 77.5946],
    Mumbai: [19.076, 72.8777],
    Chennai: [13.0827, 80.2707],
    Hyderabad: [17.385, 78.4867],
    Pune: [18.5204, 73.8567],
}

const amberIcon = L.divIcon({
    className: 'custom-marker',
    html: `<div style="width:28px;height:28px;border-radius:9999px;background:#F2C879;border:3px solid #14171C;box-shadow:0 0 16px rgba(242,200,121,0.6);display:flex;align-items:center;justify-content:center">
             <div style="width:7px;height:7px;border-radius:9999px;background:#14171C"></div>
           </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28],
})

const cityOf = (l: Listing) => l.address.split(',').pop()?.trim() ?? 'Bangalore'

const MapView = ({ listings = [] }: { listings?: Listing[] }) => {
    const center: [number, number] = listings.length
        ? CITY_COORDS[cityOf(listings[0])] ?? CITY_COORDS.Bangalore
        : CITY_COORDS.Bangalore

    return (
        <div className="h-full w-full overflow-hidden rounded-2xl border border-hairline">
            <MapContainer center={center} zoom={11} scrollWheelZoom={false} className="h-full w-full">
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
                {listings.map((l, i) => {
                    const base = CITY_COORDS[cityOf(l)] ?? CITY_COORDS.Bangalore
                    // jitter so multiple homes in one city don't stack
                    const pos: [number, number] = [base[0] + (i % 5) * 0.012, base[1] + (i % 3) * 0.014]
                    return (
                        <Marker key={l.id} position={pos} icon={amberIcon}>
                            <Popup>
                                <div className="text-sm">
                                    <strong>{l.title}</strong>
                                    <div>{l.price}</div>
                                </div>
                            </Popup>
                        </Marker>
                    )
                })}
            </MapContainer>
        </div>
    )
}

export default MapView
