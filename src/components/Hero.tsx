import React, { useState, useEffect } from 'react';
import { Trophy, ChevronRight, Play } from 'lucide-react';

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-brand-orange/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 bg-brand-orange/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center space-x-3 bg-dark-grey/50 backdrop-blur px-4 py-2 rounded-full border border-dark-grey mb-8">
            <Trophy className="w-4 h-4 text-brand-orange" />
            <span className="font-oswald text-xs font-medium tracking-wider uppercase">Championship Season Live</span>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 leading-[0.9] tracking-tighter">
            THE GAME <br />
            <span className="text-brand-orange">NEVER STOPS.</span>
          </h1>

          <p className="max-w-2xl text-lg text-white/60 mb-10 font-medium">
            Experience the intensity of the league. Real-time scores, player stats, and the best basketball content on the planet.
          </p>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
            <button
              onClick={() => document.dispatchEvent(new CustomEvent('open-modal'))}
              className="group bg-brand-orange text-rich-black font-oswald font-black px-10 py-5 text-xl tracking-tight flex items-center hover:bg-white transition-all duration-300"
            >
              JOIN THE LEAGUE
              <ChevronRight className="ml-2 w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex flex-col items-start bg-dark-grey p-4 border-l-4 border-brand-orange">
              <span className="text-[10px] uppercase font-bold text-white/40 tracking-[0.2em]">Next Tip-Off</span>
              <span className="font-oswald text-3xl font-black tabular-nums">{formatTime(timeLeft)}</span>
            </div>
          </div>

          <div className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden border border-dark-grey relative group shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=1200"
              alt="Basketball Arena"
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-transparent to-transparent opacity-60" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-brand-orange rounded-full flex items-center justify-center cursor-pointer transform transition-transform hover:scale-110 shadow-lg">
                <Play className="w-8 h-8 fill-rich-black text-rich-black ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
