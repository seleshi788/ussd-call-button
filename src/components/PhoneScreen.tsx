import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Battery, Wifi, Signal, PhoneCall, History, Settings, User, LayoutGrid } from 'lucide-react';
import USSDAction from './USSDAction';
import Navbar from './Navbar';

const PhoneScreen = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="relative w-full aspect-[9/19] max-h-[850px] bg-black rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden ring-4 ring-slate-900/50">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-50 flex items-center justify-center gap-2">
        <div className="w-2 h-2 rounded-full bg-slate-800" />
        <div className="w-10 h-1 bg-slate-800 rounded-full" />
      </div>

      {/* Status Bar */}
      <div className="absolute top-0 left-0 right-0 h-12 px-8 flex items-center justify-between text-white text-xs font-medium z-40 bg-transparent">
        <span>{formattedTime}</span>
        <div className="flex items-center gap-1.5">
          <Signal size={14} />
          <Wifi size={14} />
          <Battery size={14} className="rotate-90" />
        </div>
      </div>

      {/* Content Area */}
      <div 
        className="h-full w-full bg-cover bg-center pt-14 pb-8 flex flex-col"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/0c8a567d-43a9-4965-88ee-360332a6ffc5/app-background-25487aa2-1775027820790.webp')` }}
      >
        <div className="flex-1 flex flex-col p-6 space-y-8">
          {/* App Header */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-lg shadow-black/20">
              <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/0c8a567d-43a9-4965-88ee-360332a6ffc5/app-icon-201a9a53-1775027820792.webp" alt="App Icon" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">QuickDial</h1>
              <p className="text-xs text-slate-300">Fast USSD Service</p>
            </div>
          </div>

          {/* Quick Actions Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10 shadow-xl"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wider text-indigo-300 mb-4">Quick Action</h2>
            <USSDAction />
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: History, label: 'History', color: 'bg-blue-500/20 text-blue-300' },
              { icon: User, label: 'Contacts', color: 'bg-emerald-500/20 text-emerald-300' },
              { icon: Settings, label: 'Settings', color: 'bg-orange-500/20 text-orange-300' },
              { icon: LayoutGrid, label: 'Apps', color: 'bg-purple-500/20 text-purple-300' },
            ].map((item, i) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * i }}
                whileTap={{ scale: 0.95 }}
                className={`${item.color} p-4 rounded-2xl flex flex-col items-center gap-2 border border-white/5`}
              >
                <item.icon size={24} />
                <span className="text-xs font-medium">{item.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Navigation Bar */}
        <Navbar />
      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-white/20 rounded-full z-50" />
    </div>
  );
};

export default PhoneScreen;