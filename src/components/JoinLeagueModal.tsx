import React, { useState, useEffect } from 'react';
import { X, User, Mail, Gamepad2, CheckCircle2 } from 'lucide-react';

const JoinLeagueModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    position: 'Guard'
  });

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    document.addEventListener('open-modal', handleOpen);
    return () => document.removeEventListener('open-modal', handleOpen);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validate
    if (!formData.fullName || !formData.email) return;

    // Simulate API call
    setTimeout(() => {
      setIsSuccess(true);
      setTimeout(() => {
        setIsOpen(false);
        setIsSuccess(false);
        setFormData({ fullName: '', email: '', position: 'Guard' });
      }, 3000);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={() => setIsOpen(false)}
      />

      <div className="relative w-full max-w-lg bg-rich-black border border-dark-grey rounded-2xl p-10 overflow-hidden shadow-2xl">
        {/* Decor */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-48 h-48 bg-brand-orange/20 blur-[60px] rounded-full" />

        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 p-2 hover:bg-dark-grey rounded-full transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {isSuccess ? (
          <div className="flex flex-col items-center text-center py-10">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">YOU'RE IN!</h2>
            <p className="text-white/60 font-medium">Welcome to the league, rookie. Get ready to dominate.</p>
          </div>
        ) : (
          <>
            <div className="mb-10">
              <h2 className="text-4xl font-black mb-2 uppercase tracking-tighter">JOIN THE LEAGUE</h2>
              <p className="text-white/60 font-medium tracking-tight">Become a legend and get exclusive access.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    required
                    type="text"
                    placeholder="Michael Jordan"
                    className="w-full bg-dark-grey border border-white/5 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all font-medium"
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <input
                    required
                    type="email"
                    placeholder="mj23@goat.com"
                    className="w-full bg-dark-grey border border-white/5 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none transition-all font-medium"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">Favorite Position</label>
                <div className="relative">
                  <Gamepad2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <select
                    className="w-full bg-dark-grey border border-white/5 rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-brand-orange focus:border-transparent outline-none appearance-none transition-all font-medium"
                    value={formData.position}
                    onChange={e => setFormData({ ...formData, position: e.target.value })}
                  >
                    <option value="Guard">Guard</option>
                    <option value="Forward">Forward</option>
                    <option value="Center">Center</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-orange text-rich-black font-oswald font-black py-5 text-xl tracking-tight hover:bg-white transition-all duration-300 mt-4 rounded-xl"
              >
                CONFIRM MEMBERSHIP
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default JoinLeagueModal;
