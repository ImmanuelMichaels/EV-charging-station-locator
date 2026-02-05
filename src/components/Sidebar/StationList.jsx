import React from 'react';
import { Fan, Zap, MapPin, ChevronRight, Fuel } from 'lucide-react';

const StationList = ({ stations, selectedStation, onSelect }) => {

    const getIcon = (type) => {
        switch (type) {
            case 'EV': return <Zap size={16} className="text-[var(--color-primary-ev)]" />;
            case 'CNG': return <Fuel size={16} className="text-[var(--color-primary-cng)]" />;
            case 'LNG': return <Fan size={16} className="text-[var(--color-primary-lng)]" />;
            default: return <MapPin size={16} />;
        }
    };

    const getStatusColor = (status) => {
        return status === 'Operational' ? 'text-green-400' : 'text-red-400';
    };

    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-2 pb-24">
            {/* pb-24 to allow space for the fixed action button at bottom */}
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 px-2">
                {stations.length} Stations Found
            </h2>

            {stations.map((station) => (
                <div
                    key={station.id}
                    onClick={() => onSelect(station)}
                    className={`station-card group ${selectedStation?.id === station.id ? 'active' : ''}`}
                >
                    <div className="flex justify-between items-start mb-2">
                        <div className={`tag tag-${station.type.toLowerCase()} flex items-center gap-1`}>
                            {getIcon(station.type)}
                            <span>{station.type} Station</span>
                        </div>
                        <span className={`text-xs ${getStatusColor(station.status)}`}>
                            {station.status}
                        </span>
                    </div>

                    <h3 className="font-semibold text-lg text-white mb-1 leading-tight group-hover:text-[var(--color-accent)] transition-colors">
                        {station.name}
                    </h3>

                    <div className="flex items-start gap-2 text-gray-400 text-sm mb-3">
                        <MapPin size={14} className="mt-1 flex-shrink-0" />
                        <p className="line-clamp-2">{station.address}</p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[rgba(255,255,255,0.05)]">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                            {station.location.lat.toFixed(4)}, {station.location.lng.toFixed(4)}
                        </div>
                        <div className={`p-1.5 rounded-full ${selectedStation?.id === station.id ? 'bg-[var(--color-accent)] text-white' : 'bg-[rgba(255,255,255,0.1)] text-gray-400'} transition-all`}>
                            <ChevronRight size={14} />
                        </div>
                    </div>
                </div>
            ))}

            {stations.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                    <p>No stations found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default StationList;
