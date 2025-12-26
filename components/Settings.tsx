
import React, { useState } from 'react';
import { ICONS, DEFAULT_CONNECTION } from '../constants';

const Settings: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const repoUrl = "https://github.com/karimfayazi/rif-ii-mobile.git";
  
  const gitCommands = [
    { label: "Initialize", cmd: "git init" },
    { label: "Stage Files", cmd: "git add ." },
    { label: "Commit", cmd: 'git commit -m "Initial push to mobile repository"' },
    { label: "Link Remote", cmd: `git remote add origin ${repoUrl}` },
    { label: "Push to Main", cmd: "git push -u origin main" }
  ];

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6 px-6 pt-6 pb-24 bg-slate-50 min-h-screen">
      <header className="flex flex-col space-y-1">
        <h1 className="text-3xl font-black text-slate-900 tracking-tighter italic uppercase">Source</h1>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Ready for GitHub Deployment</span>
        </div>
      </header>

      {/* GitHub Deployment Console */}
      <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-800">
        <div className="p-6 pb-4 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white/10 rounded-xl text-white">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </div>
            <div>
              <h3 className="text-white font-black text-sm uppercase italic tracking-tight">GitHub Terminal</h3>
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">karimfayazi / rif-ii-mobile</p>
            </div>
          </div>
          <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic">
            Open your terminal in the project root folder and run these commands to push your code:
          </p>
          
          <div className="space-y-2">
            {gitCommands.map((item, idx) => (
              <button 
                key={idx}
                onClick={() => copyToClipboard(item.cmd, item.label)}
                className="w-full flex items-center justify-between bg-black/40 hover:bg-black/60 border border-white/5 rounded-2xl p-4 transition-all group active:scale-[0.98]"
              >
                <div className="flex flex-col items-start text-left">
                  <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">{item.label}</span>
                  <code className="text-[11px] font-mono text-green-400 break-all">{item.cmd}</code>
                </div>
                <div className={`p-2 rounded-lg ${copied === item.label ? 'bg-green-500/20 text-green-400' : 'text-slate-700 group-hover:text-slate-400'}`}>
                  {copied === item.label ? <ICONS.Check /> : <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-3xl">
            <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest flex items-center mb-2">
              <span className="mr-2">🚀</span> Next Step: Public Access
            </h4>
            <p className="text-[10px] text-blue-200/70 leading-relaxed font-medium">
              After pushing, go to your repository on GitHub. Go to <b>Settings > Pages</b>. Under "Branch", select <b>main</b> and <b>/ (root)</b>, then Save. Your app will be live at:
              <br/>
              <span className="text-blue-300 font-bold block mt-1">https://karimfayazi.github.io/rif-ii-mobile/</span>
            </p>
          </div>
        </div>
      </div>

      {/* Connection Specs */}
      <div className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-sm">
        <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-[#006400] p-3 rounded-2xl text-white shadow-lg">
              <ICONS.Database />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-sm uppercase italic tracking-tight">{DEFAULT_CONNECTION.name}</h3>
              <span className="text-[9px] text-green-600 font-bold uppercase tracking-[0.2em]">Active Data Source</span>
            </div>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          {[
            { label: 'Local Host', value: '192.168.100.5', icon: ICONS.Terminal },
            { label: 'Remote Target', value: DEFAULT_CONNECTION.dataSource, icon: ICONS.Activity },
            { label: 'Database Name', value: DEFAULT_CONNECTION.initialCatalog, icon: ICONS.Database },
            { label: 'Encryption', value: 'AES-256', icon: ICONS.Lock },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-3.5 border-b border-slate-50 last:border-0">
              <div className="flex items-center space-x-3">
                <div className="text-slate-300">
                  <item.icon />
                </div>
                <span className="text-xs text-slate-500 font-bold uppercase tracking-tight">{item.label}</span>
              </div>
              <span className="text-xs font-mono font-black text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="text-center py-6">
        <p className="text-[9px] text-slate-300 font-black uppercase tracking-[0.3em]">
          End-to-End Encryption • V2.5.0 STABLE
        </p>
      </div>
    </div>
  );
};

export default Settings;
