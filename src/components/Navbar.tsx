import React from 'react';
import { Home, Search, Heart, User } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="px-10 py-4">
      <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
        <button className="text-indigo-400">
          <Home size={22} strokeWidth={2.5} />
        </button>
        <button className="text-white/60 hover:text-white transition-colors">
          <Search size={22} strokeWidth={2.5} />
        </button>
        <button className="text-white/60 hover:text-white transition-colors">
          <Heart size={22} strokeWidth={2.5} />
        </button>
        <button className="text-white/60 hover:text-white transition-colors">
          <User size={22} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};

export default Navbar;