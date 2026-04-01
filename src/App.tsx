import React from 'react';
import { Toaster } from 'sonner';
import PhoneScreen from './components/PhoneScreen';
import { ExternalLink } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 font-sans text-slate-50 selection:bg-indigo-500/30">
      <div className="w-full max-w-md mb-8">
        <PhoneScreen />
      </div>
      
      <a 
        href="#" 
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-300 group"
      >
        <span className="text-sm font-medium tracking-wide">selalal1</span>
        <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
      </a>

      <Toaster position="bottom-center" expand={true} richColors />
    </div>
  );
}

export default App;