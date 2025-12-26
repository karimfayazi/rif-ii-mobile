
import React from 'react';
import { ICONS } from '../constants';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Home', Icon: ICONS.Activity },
    { id: 'terminal', label: 'Query', Icon: ICONS.Terminal },
    { id: 'database', label: 'Tables', Icon: ICONS.Database },
    { id: 'settings', label: 'Config', Icon: ICONS.Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-100 pb-safe z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex flex-col items-center justify-center w-full h-full transition-all duration-200 ${
              activeTab === id ? 'text-blue-600' : 'text-slate-400'
            }`}
          >
            <div className={`p-1.5 rounded-xl transition-colors ${activeTab === id ? 'bg-blue-50' : ''}`}>
              <Icon />
            </div>
            <span className="text-[10px] font-semibold mt-1 uppercase tracking-tighter">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
