import React, { useState } from 'react';
import { Menu, X, Play, Bell } from 'lucide-react';
import LiveScoresTicker from './LiveScoresTicker';
import { cn } from '../lib/utils';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Players', href: '#players' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Store', href: '#store' },
    { name: 'News', href: '#' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-rich-black/80 backdrop-blur-md border-b border-dark-grey">
        <LiveScoresTicker />
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-brand-orange flex items-center justify-center rounded">
              <Play className="w-5 h-5 fill-rich-black text-rich-black" />
            </div>
            <span className="font-oswald text-xl font-bold tracking-tighter">THE LEAGUE</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-oswald text-sm font-medium hover:text-brand-orange transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-dark-grey rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-brand-orange rounded-full" />
            </button>
            <button
              className="md:hidden p-2 hover:bg-dark-grey rounded-full transition-colors"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Side Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[100] transition-opacity duration-300 pointer-events-none",
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0"
        )}
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-80 bg-rich-black border-l border-dark-grey p-8 transition-transform duration-300 transform shadow-2xl",
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between mb-12">
            <span className="font-oswald text-2xl font-bold tracking-tighter">NAV</span>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 hover:bg-dark-grey rounded-full">
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="font-oswald text-2xl font-bold hover:text-brand-orange transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="mt-8 bg-brand-orange text-rich-black font-oswald font-bold py-4 px-6 hover:bg-white transition-colors">
              LOG IN
            </button>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
