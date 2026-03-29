import React from 'react';
import storeData from '../data/store.json';
import { ShoppingBag, Star } from 'lucide-react';

const Store: React.FC = () => {
  return (
    <section id="store" className="py-24 bg-rich-black relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter uppercase leading-none">
            GEAR <span className="text-brand-orange">UP</span>
          </h2>
          <p className="text-white/40 max-w-md font-medium">Wear the pride of your team with our premium collection.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {storeData.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col bg-dark-grey rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 hover:border-brand-orange/40"
            >
              <div className="relative aspect-square overflow-hidden bg-black/20">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                />
                <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 bg-brand-orange text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-lg shadow-brand-orange/20">
                  <Star className="w-3 h-3 fill-black" />
                  <span>PREMIUM</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark-grey via-transparent to-transparent opacity-80" />
              </div>

              <div className="p-6 relative">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight leading-none max-w-[70%]">
                    {item.name}
                  </h3>
                  <span className="font-oswald text-2xl font-black text-brand-orange">${item.price}</span>
                </div>
                <button className="w-full bg-white text-rich-black font-oswald font-black py-4 text-sm tracking-tight flex items-center justify-center hover:bg-brand-orange transition-all duration-300 rounded-xl group-hover:shadow-lg group-hover:shadow-brand-orange/10">
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Store;
