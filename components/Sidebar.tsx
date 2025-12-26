
import React from 'react';
import { ICONS, DEFAULT_CONNECTION } from '../constants';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  user: string | null;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onClose, 
  activeTab, 
  setActiveTab, 
  onLogout,
  user 
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', Icon: ICONS.Layout },
    { id: 'tracking', label: 'Tracking Sheet', Icon: ICONS.FileText },
    { id: 'connect', label: 'Connect Mobile', Icon: ICONS.Terminal },
    { id: 'report', label: 'Report', Icon: ICONS.Activity },
    { id: 'documents', label: 'Documents', Icon: ICONS.Database },
    { id: 'pictures', label: 'Pictures', Icon: ICONS.Image },
    { id: 'maps', label: 'Online Maps', Icon: ICONS.Map },
  ];

  const handleNav = (id: string) => {
    setActiveTab(id);
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar Drawer */}
      <aside 
        className={`fixed top-0 left-0 bottom-0 w-[280px] bg-white z-[101] shadow-2xl transition-transform duration-300 ease-out transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-8 bg-slate-900 text-white">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                <ICONS.User />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black tracking-tight uppercase">{user || 'Admin User'}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">RIF-II PORTAL</span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
            {menuItems.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className={`w-full flex items-center space-x-4 px-4 py-4 rounded-2xl transition-all duration-200 group ${
                  activeTab === id 
                    ? 'bg-blue-50 text-blue-600' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className={`${activeTab === id ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                  <Icon />
                </div>
                <span className="text-sm font-bold">{label}</span>
              </button>
            ))}
          </nav>

          {/* Footer / Logout */}
          <div className="p-4 border-t border-slate-100">
            <button 
              onClick={onLogout}
              className="w-full flex items-center space-x-4 px-4 py-4 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-bold"
            >
              <ICONS.LogOut />
              <span className="text-sm">Logout</span>
            </button>
            
            <div className="mt-4 px-4">
              <div className="flex items-center space-x-2 text-[8px] font-mono text-slate-300">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                <span>NODE: {DEFAULT_CONNECTION.dataSource}</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
