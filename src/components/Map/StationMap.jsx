import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import iconMarker2x from 'leaflet/dist/images/marker-icon-2x.png';
import iconMarker from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix for default Leaflet icon import
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: iconMarker2x,
    iconUrl: iconMarker,
    shadowUrl: iconShadow,
});

// Custom Icons
const createCustomIcon = (color) => new L.DivIcon({
    className: 'custom-icon',
    html: `<div style="
    background-color: ${color};
    width: 14px;
    height: 14px;
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 0 10px ${color};
  "></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -10]
});

const evIcon = createCustomIcon('#00f2ff');
const cngIcon = createCustomIcon('#22c55e');
const lngIcon = createCustomIcon('#fb923c');

const getIcon = (type) => {
    switch (type) {
        case 'EV': return evIcon;
        case 'CNG': return cngIcon;
        case 'LNG': return lngIcon;
        default: return evIcon;
    }
};

// Component to handle map movement
const MapController = ({ center }) => {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.flyTo(center, 13, {
                duration: 1.5
            });
        }
    }, [center, map]);
    return null;
};

const StationMap = ({ stations, selectedStation, onSelect }) => {
    const defaultCenter = [9.0820, 8.6753]; // Nigeria Center
    const mapCenter = selectedStation ? [selectedStation.location.lat, selectedStation.location.lng] : defaultCenter;
    const zoom = selectedStation ? 13 : 6;

    return (
        <div className="h-full w-full">
            <MapContainer
                center={defaultCenter}
                zoom={6}
                scrollWheelZoom={true}
                className="h-full w-full z-0"
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" // Dark mode map tiles
                />

                <MapController center={mapCenter} />

                {stations.map(station => (
                    <Marker
                        key={station.id}
                        position={[station.location.lat, station.location.lng]}
                        icon={getIcon(station.type)}
                        eventHandlers={{
                            click: () => onSelect(station),
                        }}
                    >
                        <Popup>
                            <div className="p-1">
                                <strong className="text-sm block mb-1">{station.name}</strong>
                                <span className="text-xs text-gray-400 capitalize">{station.type} Station</span>
                                <br />
                                <span className={`text-xs ${station.status === 'Operational' ? 'text-green-400' : 'text-red-400'}`}>
                                    {station.status}
                                </span>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            {/* Overlay gradient for aesthetics */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[var(--color-bg-dark)] via-[rgba(15,23,42,0.5)] to-transparent pointer-events-none z-[400]" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg-dark)] via-[rgba(15,23,42,0.5)] to-transparent pointer-events-none z-[400]" />
        </div>
    );
};

export default StationMap;
