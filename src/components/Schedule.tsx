import React from 'react';
import scheduleData from '../data/schedule.json';
import { MapPin, Clock } from 'lucide-react';

const Schedule: React.FC = () => {
  return (
    <section id="schedule" className="py-24 bg-dark-grey relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-brand-orange/10 blur-[120px] rounded-full" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter uppercase leading-none">
            GAME <span className="text-brand-orange">NIGHTS</span>
          </h2>
          <p className="text-white/40 max-w-md font-medium">Don't miss a single moment of the regular season.</p>
        </div>

        <div className="space-y-4">
          {scheduleData.map((event) => (
            <div
              key={event.id}
              className="group bg-rich-black border border-white/5 p-6 md:p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between hover:border-brand-orange/40 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-orange/5"
            >
              <div className="flex flex-col md:flex-row items-center md:space-x-12 mb-8 md:mb-0 w-full md:w-auto">
                <div className="flex flex-col items-center justify-center bg-dark-grey w-24 h-24 rounded-2xl border border-white/5 mb-6 md:mb-0 shadow-lg group-hover:bg-brand-orange group-hover:text-rich-black transition-colors duration-300">
                  <span className="font-oswald text-sm font-black text-white/40 group-hover:text-rich-black/60">
                    {event.date.split(' ')[0]}
                  </span>
                  <span className="font-oswald text-4xl font-black leading-none">{event.date.split(' ')[1]}</span>
                </div>
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                  <h3 className="text-2xl md:text-4xl font-black uppercase tracking-tight mb-4 group-hover:text-brand-orange transition-colors">
                    {event.game}
                  </h3>
                  <div className="flex flex-wrap justify-center md:justify-start gap-6">
                    <div className="flex items-center space-x-2 text-white/40">
                      <Clock className="w-4 h-4 text-brand-orange" />
                      <span className="text-sm font-bold tracking-widest uppercase">{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white/40">
                      <MapPin className="w-4 h-4 text-brand-orange" />
                      <span className="text-sm font-bold tracking-widest uppercase">{event.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full md:w-auto bg-white text-rich-black font-oswald font-black px-10 py-5 text-lg tracking-tight hover:bg-brand-orange transition-all duration-300 rounded-xl">
                GET TICKETS
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;
