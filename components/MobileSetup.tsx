
import React, { useState } from 'react';
import { ICONS } from '../constants';

const MobileSetup: React.FC = () => {
  const [copied, setCopied] = useState(false);
  // User's specific network IP
  const [localIp, setLocalIp] = useState('192.168.100.5');
  const [port, setPort] = useState('5173');
  
  const currentUrl = window.location.href;
  const generatedUrl = `http://${localIp}:${port}`;

  // High quality QR for mobile cameras
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(generatedUrl)}&ecc=H&margin=1&color=006400`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f2f2f7] animate-in fade-in duration-500 pb-24">
      {/* Expo-Style Header */}
      <header className="px-6 pt-14 pb-10 bg-[#006400] text-white rounded-b-[3rem] shadow-2xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Development Server</span>
          </div>
          <span className="text-[10px] font-mono bg-black/20 px-2 py-1 rounded-md">v2.5.0</span>
        </div>
        <h1 className="text-4xl font-black tracking-tighter uppercase italic">Mobile</h1>
        <h1 className="text-4xl font-black tracking-tighter uppercase italic opacity-40 -mt-2">Bridge</h1>
      </header>

      <div className="px-6 -mt-8 space-y-6">
        {/* Main Interface */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-slate-300/40 border border-slate-100">
          <div className="flex flex-col items-center">
            <div className="p-4 bg-white rounded-[2rem] border-4 border-[#006400]/5 shadow-inner mb-6 transition-transform active:scale-95 cursor-pointer">
              <img 
                src={qrUrl} 
                alt="Scan Me" 
                className="w-56 h-56 sm:w-64 sm:h-64 rounded-xl"
              />
            </div>

            <div className="text-center mb-8">
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight italic">Scan to Open</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                Works like Expo Go • Use System Camera
              </p>
            </div>

            <div className="w-full space-y-4">
              {/* URL Display */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex items-center justify-between group">
                <div className="flex flex-col overflow-hidden mr-4">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Network URL</span>
                  <code className="text-xs font-mono text-[#006400] font-bold truncate">{generatedUrl}</code>
                </div>
                <button 
                  onClick={copyToClipboard}
                  className={`p-3 rounded-xl transition-all ${copied ? 'bg-green-100 text-green-600' : 'bg-white text-slate-400 shadow-sm'}`}
                >
                  {copied ? <ICONS.Check /> : <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>}
                </button>
              </div>

              {/* Advanced Config Toggle */}
              <div className="bg-slate-900 rounded-3xl p-6 text-white space-y-4">
                <div className="flex items-center justify-between">
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Node Settings</h4>
                   <ICONS.Terminal />
                </div>
                <div className="flex space-x-3">
                  <div className="flex-1">
                    <input 
                      type="text" 
                      value={localIp}
                      onChange={(e) => setLocalIp(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-mono text-green-400 outline-none focus:border-green-500"
                    />
                  </div>
                  <div className="w-20">
                    <input 
                      type="text" 
                      value={port}
                      onChange={(e) => setPort(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-2 py-3 text-sm font-mono text-center text-slate-400 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sync Status */}
        <div className="bg-white rounded-[2rem] p-6 shadow-xl border border-slate-100">
           <div className="flex items-center space-x-4">
             <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
               <ICONS.Activity />
             </div>
             <div>
               <h4 className="text-xs font-black text-slate-900 uppercase">Live Connection Ready</h4>
               <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                 Open <b>Safari</b> or <b>Chrome</b> on your mobile. Ensure you are on the same Wi-Fi as your computer.
               </p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MobileSetup;
