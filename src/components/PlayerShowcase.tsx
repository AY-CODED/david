import React, { useState } from 'react';
import playersData from '../data/players.json';
import PlayerCard from './PlayerCard';
import type { Player } from './PlayerCard';
import { Search } from 'lucide-react';

const PlayerShowcase: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'LEGEND'>('ALL');

  const filteredPlayers = (playersData as Player[]).filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === 'ALL' ||
      (filter === 'ACTIVE' && !player.isLegacy) ||
      (filter === 'LEGEND' && player.isLegacy);
    return matchesSearch && matchesFilter;
  });

  return (
    <section id="players" className="py-24 bg-rich-black relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-8 md:space-y-0">
          <div>
            <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter uppercase leading-none">
              THE <span className="text-brand-orange">ROSTER</span>
            </h2>
            <p className="text-white/40 max-w-md font-medium">
              Explore the legends and current stars dominating the court. Filter by name or status to find your favorites.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <input
                type="text"
                placeholder="Search Players..."
                className="w-full bg-dark-grey border border-white/5 rounded-full py-4 pl-12 pr-6 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all font-medium"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex bg-dark-grey p-1 rounded-full border border-white/5 w-full sm:w-auto">
              {(['ALL', 'ACTIVE', 'LEGEND'] as const).map((opt) => (
                <button
                  key={opt}
                  onClick={() => setFilter(opt)}
                  className={`flex-1 sm:flex-none px-6 py-3 rounded-full font-oswald text-xs font-bold transition-all ${
                    filter === opt ? 'bg-brand-orange text-rich-black shadow-lg shadow-brand-orange/20' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlayers.length > 0 ? (
            filteredPlayers.map((player) => (
              <PlayerCard key={player.id} player={player} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-dark-grey rounded-3xl">
              <p className="text-white/40 font-oswald text-xl uppercase font-bold tracking-widest">No players found matching your search</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PlayerShowcase;
