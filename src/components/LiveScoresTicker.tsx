import React, { useState, useEffect } from 'react';
import scoresData from '../data/scores.json';

const LiveScoresTicker: React.FC = () => {
  const [scores, setScores] = useState(scoresData);

  useEffect(() => {
    // Simulate score fetching from local "API"
    const timer = setInterval(() => {
      setScores(prev => [...prev]); // Just refresh for simulation
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-rich-black border-y border-dark-grey overflow-hidden h-10 flex items-center">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...scores, ...scores].map((score, idx) => (
          <div key={`${score.id}-${idx}`} className="flex items-center px-8 border-r border-dark-grey text-xs">
            <span className="font-oswald text-brand-orange mr-2">{score.status}</span>
            <span className="font-medium">{score.home} {score.score} {score.away}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveScoresTicker;
