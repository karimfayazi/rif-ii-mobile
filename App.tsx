
import React, { useState } from 'react';
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';
import QueryInterface from './components/QueryInterface';
import Settings from './components/Settings';
import TablesView from './components/TablesView';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import MobileSetup from './components/MobileSetup';
import { ICONS } from './constants';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogin = (username: string) => {
    setIsAuthenticated(true);
    setUser(username);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setIsSidebarOpen(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'terminal':
        return <QueryInterface />;
      case 'database':
        return <TablesView />;
      case 'settings':
        return <Settings />;
      case 'connect':
        return <MobileSetup />;
      // Placeholders for new sidebar items
      case 'tracking':
        return <Dashboard />; // Re-use chart logic for now or blank
      case 'report':
      case 'documents':
      case 'pictures':
      case 'maps':
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-400 space-y-4">
            <div className="p-8 bg-slate-50 rounded-[3rem] text-slate-300">
              <ICONS.Database />
            </div>
            <h2 className="text-xl font-black uppercase tracking-tighter text-slate-300">{activeTab} section</h2>
            <p className="text-xs font-bold uppercase tracking-widest">Coming Soon</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  const Footer = () => (
    <footer className="bg-[#006400] text-white py-8 px-4 text-center w-full shrink-0">
      <p className="text-[10px] font-bold tracking-[0.2em] uppercase">
        © 2025 RIF-II, All rights reserved.
      </p>
    </footer>
  );

  if (!isAuthenticated) {
    return (
      <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto flex flex-col">
          <div className="flex-1 flex flex-col items-center justify-center">
            <Login onLogin={handleLogin} />
          </div>
          <Footer />
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen max-w-lg mx-auto bg-white text-slate-900 relative flex flex-col shadow-2xl animate-in fade-in duration-500 overflow-hidden">
      {/* Sidebar Component */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        user={user}
      />

      {/* Status Bar / Header */}
      <div className="h-14 flex justify-between items-center px-6 shrink-0 z-50 bg-white border-b border-slate-100">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 -ml-2 text-slate-900 hover:bg-slate-50 rounded-xl transition-colors"
        >
          <ICONS.Menu />
        </button>
        
        <div className="flex items-center space-x-3">
          <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">RIF-II Portal</span>
        </div>

        <div className="flex space-x-2 items-center">
          <div className="w-4 h-2.5 bg-slate-100 rounded-sm relative border border-slate-300">
            <div className="absolute left-0 top-0 bottom-0 bg-slate-900 w-3/4 rounded-sm"></div>
          </div>
          <span className="text-[10px] font-bold text-slate-900">5G</span>
        </div>
      </div>

      <main className="flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col">
        <div className="flex-1 min-h-0">
          {renderContent()}
        </div>
        
        <div className="pt-10">
          <Footer />
          <div className="h-16 shrink-0" />
        </div>
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
