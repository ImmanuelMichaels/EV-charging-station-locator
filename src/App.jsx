import React, { useState } from 'react';
import StationMap from './components/Map/StationMap';
import StationList from './components/Sidebar/StationList';
import AgentOrderModal from './components/Agent/AgentOrderModal';
import stationsData from './data/stations.json';
import { Layers, MapPin, Search } from 'lucide-react';

function App() {
  const [selectedStation, setSelectedStation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterType, setFilterType] = useState('ALL'); // ALL, EV, CNG, LNG
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStations = stationsData.filter(station => {
    const matchesType = filterType === 'ALL' || station.type === filterType;
    const matchesSearch = station.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          station.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const handleStationSelect = (station) => {
    setSelectedStation(station);
  };

  const handleOrderAgent = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="flex h-screen w-full relative">
      {/* Sidebar */}
      <div className="sidebar glass-panel animate-fade-in">
        <div className="p-6 border-b border-[var(--color-glass-border)]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <MapPin className="text-white" size={20} />
            </div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              StationFinder
            </h1>
          </div>
          
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search locations..." 
              className="w-full bg-[rgba(255,255,255,0.05)] border border-[var(--color-glass-border)] rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[var(--color-accent)] transition-colors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {['ALL', 'EV', 'CNG', 'LNG'].map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  filterType === type 
                    ? 'bg-[var(--color-accent)] text-white shadow-lg' 
                    : 'bg-[rgba(255,255,255,0.05)] text-gray-400 hover:bg-[rgba(255,255,255,0.1)]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <StationList 
          stations={filteredStations} 
          selectedStation={selectedStation} 
          onSelect={handleStationSelect} 
        />
        
        {/* Footer/Action */}
        {selectedStation && (
            <div className="p-4 border-t border-[var(--color-glass-border)] bg-[rgba(15,23,42,0.8)] backdrop-blur-md absolute bottom-0 left-0 right-0 animate-fade-in">
                <button 
                    onClick={handleOrderAgent}
                    className="w-full btn btn-primary py-4 text-base shadow-glow-ev"
                >
                    Order Mobile Agent
                </button>
            </div>
        )}
      </div>

      {/* Map */}
      <div className="flex-1 relative">
        <StationMap 
          stations={filteredStations} 
          selectedStation={selectedStation} 
          onSelect={handleStationSelect}
        />
        
        {/* Floating Action Button for Mobile / Quick Access */}
        <button 
            className="absolute top-6 right-6 z-[1000] glass-panel p-3 rounded-full hover:bg-[rgba(255,255,255,0.1)] text-white md:hidden"
            onClick={() => {/* Toggle sidebar on mobile */}}
        >
            <Layers size={24} />
        </button>
      </div>

      {/* Modals */}
      {isModalOpen && (
        <AgentOrderModal 
          station={selectedStation} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </div>
  );
}

export default App;
