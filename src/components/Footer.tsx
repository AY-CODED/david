import React, { useState } from 'react';
import { Mail, Play, Send, Hash, Radio } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR'>('IDLE');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setStatus('ERROR');
      return;
    }

    setStatus('LOADING');
    setTimeout(() => {
      setStatus('SUCCESS');
      setEmail('');
      setTimeout(() => setStatus('IDLE'), 3000);
    }, 1500);
  };

  return (
    <footer className="bg-rich-black border-t border-dark-grey pt-24 pb-12 overflow-hidden relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-24 relative z-10">
          <div>
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase leading-none">
              STAY IN <span className="text-brand-orange">THE LOOP</span>
            </h2>
            <p className="text-white/40 max-w-md font-medium mb-10">
              Get the latest news, score alerts, and exclusive content delivered straight to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="relative max-w-lg">
              <div className="relative">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-white/40" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={`w-full bg-dark-grey border ${
                    status === 'ERROR' ? 'border-red-500' : 'border-white/5'
                  } rounded-2xl py-6 pl-16 pr-44 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all font-medium`}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'ERROR') setStatus('IDLE');
                  }}
                />
                <button
                  disabled={status === 'LOADING'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand-orange text-rich-black font-oswald font-black px-8 py-3 rounded-xl hover:bg-white transition-all duration-300 disabled:opacity-50"
                >
                  {status === 'LOADING' ? '...' : 'SUBSCRIBE'}
                </button>
              </div>
              {status === 'SUCCESS' && (
                <p className="absolute -bottom-8 left-6 text-green-500 text-sm font-bold uppercase tracking-widest">
                  Successfully subscribed!
                </p>
              )}
              {status === 'ERROR' && (
                <p className="absolute -bottom-8 left-6 text-red-500 text-sm font-bold uppercase tracking-widest">
                  Invalid email format.
                </p>
              )}
            </form>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="font-oswald text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-8">Navigation</h4>
              <ul className="space-y-4">
                <li><a href="#" className="font-bold hover:text-brand-orange transition-colors">Players</a></li>
                <li><a href="#" className="font-bold hover:text-brand-orange transition-colors">Schedule</a></li>
                <li><a href="#" className="font-bold hover:text-brand-orange transition-colors">Store</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-oswald text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-8">Social</h4>
              <ul className="space-y-4">
                <li><a href="#" className="flex items-center font-bold hover:text-brand-orange transition-colors"><Radio className="w-4 h-4 mr-2" /> Live</a></li>
                <li><a href="#" className="flex items-center font-bold hover:text-brand-orange transition-colors"><Send className="w-4 h-4 mr-2" /> Telegram</a></li>
                <li><a href="#" className="flex items-center font-bold hover:text-brand-orange transition-colors"><Hash className="w-4 h-4 mr-2" /> Threads</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="font-oswald text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-8">HQ</h4>
              <p className="font-bold text-white/80">Madison Square Garden<br />New York, NY 10001</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[10px] font-bold text-white/20 tracking-widest uppercase">
          <div className="flex items-center space-x-2 mb-6 md:mb-0">
            <div className="w-6 h-6 bg-brand-orange flex items-center justify-center rounded-sm">
              <Play className="w-4 h-4 fill-rich-black text-rich-black" />
            </div>
            <span className="font-oswald text-lg font-bold text-white tracking-tighter">THE LEAGUE</span>
          </div>
          <p>© 2024 THE LEAGUE ENTERTAINMENT. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Decorative text */}
      <div className="absolute -bottom-1/4 -right-1/4 pointer-events-none select-none">
        <span className="font-oswald text-[30rem] font-black leading-none text-white/5 opacity-50 tracking-tighter">BALL</span>
      </div>
    </footer>
  );
};

export default Footer;
