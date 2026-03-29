import React, { useState } from 'react';
import { Heart, Trophy, TrendingUp, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export interface Player {
  id: string;
  name: string;
  team: string;
  number: string;
  position: string;
  image: string;
  isLegacy: boolean;
  stats: { ppg: string; rpg: string; apg: string };
}

interface PlayerCardProps {
  player: Player;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player }) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div
      className={cn(
        "group relative flex flex-col bg-dark-grey rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 hover:border-brand-orange/40 hover:-translate-y-2",
        player.isLegacy && "border-yellow-500/30"
      )}
    >
      {/* Legend Badge */}
      {player.isLegacy && (
        <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 bg-yellow-500 text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">
          <Trophy className="w-3 h-3" />
          <span>LEGEND</span>
        </div>
      )}

      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={player.image}
          alt={player.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-grey via-transparent to-transparent opacity-80" />

        <button
          onClick={() => setIsLiked(!isLiked)}
          className={cn(
            "absolute top-4 right-4 z-10 p-3 rounded-full backdrop-blur-md transition-all duration-300",
            isLiked ? "bg-red-500 text-white" : "bg-black/20 text-white hover:bg-black/40"
          )}
        >
          <Heart className={cn("w-5 h-5 transition-transform", isLiked && "fill-white scale-110")} />
        </button>

        <div className="absolute bottom-4 left-4 right-4 z-10">
          <div className="flex items-end justify-between">
            <div className="flex flex-col">
              <span className="text-4xl font-oswald font-black leading-none">{player.number}</span>
              <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest">{player.team}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats & Details */}
      <div className="p-6">
        <h3 className="text-2xl font-black mb-4 tracking-tight leading-none uppercase">{player.name}</h3>

        <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest flex items-center mb-1">
              <Zap className="w-3 h-3 mr-1 text-brand-orange" /> PPG
            </span>
            <span className="text-lg font-oswald font-bold">{player.stats.ppg}</span>
          </div>
          <div className="flex flex-col border-x border-white/5 px-4">
            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest flex items-center mb-1">
              RPG
            </span>
            <span className="text-lg font-oswald font-bold">{player.stats.rpg}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest flex items-center mb-1">
              <TrendingUp className="w-3 h-3 mr-1 text-brand-orange" /> APG
            </span>
            <span className="text-lg font-oswald font-bold">{player.stats.apg}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
