
import React, { useState } from 'react';
import { ICONS, DEFAULT_CONNECTION } from '../constants';

interface LoginProps {
  onLogin: (username: string) => void;
}

const MOCK_USER_ACCESS = [
  { email: 'karim.fayazi@sjdap.org', password: 'admin333', full_name: 'Karim Fayazi' },
  { email: 'admin@rifiiorg.com', password: 'password123', full_name: 'System Admin' },
  { email: 'user@rifiiorg.com', password: 'user456', full_name: 'Field Officer' },
  { email: 'test@rifiiorg.com', password: '123', full_name: 'Test User' },
];

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [error, setError] = useState('');

  // Use the user's provided network IP
  const networkIp = '192.168.100.5';
  const networkPort = '5173';
  const loginUrl = `http://${networkIp}:${networkPort}`;
  
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(loginUrl)}&ecc=H&margin=2&color=006400`;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Email and password required');
      return;
    }
    
    setLoading(true);
    setError('');
    
    const runSimulation = async () => {
      setStatusText(`Connecting to SQL Server...`);
      await new Promise(r => setTimeout(r, 600));
      
      setStatusText(`Verifying 192.168.100.5...`);
      await new Promise(r => setTimeout(r, 400));

      const user = MOCK_USER_ACCESS.find(
        (u) => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password.trim()
      );

      if (user) {
        setStatusText(`Access Granted.`);
        await new Promise(r => setTimeout(r, 400));
        setLoading(false);
        onLogin(user.full_name);
      } else {
        setLoading(false);
        setStatusText('');
        setError('invalid ids'); 
      }
    };

    runSimulation();
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white min-h-[500px] pb-24">
      <div className="w-full max-w-sm space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 bg-[#006400] rounded-2xl shadow-xl shadow-green-100 flex items-center justify-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
            <ICONS.Database />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight italic">RIF-II PORTAL</h1>
            <p className="text-slate-400 text-[10px] font-bold mt-1 uppercase tracking-[0.2em]">Secure SQL Authentication</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-3">
            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <input
                type="email"
                value={email}
                disabled={loading}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-slate-50 border ${error === 'invalid ids' ? 'border-red-300 bg-red-50/30' : 'border-slate-200'} rounded-xl py-3.5 px-4 text-sm focus:ring-4 focus:ring-green-100 focus:border-[#006400] outline-none transition-all placeholder:text-slate-300 text-slate-800 disabled:opacity-50`}
                placeholder="name@rifiiorg.com"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <input
                type="password"
                value={password}
                disabled={loading}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-slate-50 border ${error === 'invalid ids' ? 'border-red-300 bg-red-50/30' : 'border-slate-200'} rounded-xl py-3.5 px-4 text-sm focus:ring-4 focus:ring-green-100 focus:border-[#006400] outline-none transition-all placeholder:text-slate-300 text-slate-800 disabled:opacity-50`}
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <div className="text-red-600 text-[10px] font-black text-center bg-red-50 py-3 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-2">
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#006400] hover:bg-green-800 text-white py-4 rounded-xl font-bold shadow-lg shadow-green-100 transition-all active:scale-[0.98] flex items-center justify-center space-x-2 disabled:bg-slate-100 disabled:text-slate-300"
          >
            {!loading ? (
              <span className="uppercase tracking-widest text-[10px]">Login to Server</span>
            ) : (
              <div className="w-4 h-4 border-2 border-slate-300 border-t-slate-500 rounded-full animate-spin"></div>
            )}
          </button>
        </form>

        {/* Quick Connect Section */}
        <div className="pt-6 border-t border-slate-100">
          <div className="bg-slate-50 rounded-[2.5rem] p-6 flex flex-col items-center text-center space-y-4">
            <div className="bg-white p-3 rounded-[2rem] shadow-2xl border border-slate-100 relative group transition-transform hover:scale-105">
              <img src={qrUrl} alt="Quick Connect QR" className="w-32 h-32" />
            </div>
            <div className="space-y-1">
              <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.1em]">Instant Mobile Sync</h4>
              <p className="text-[9px] text-slate-500 leading-relaxed font-medium">
                Scan with phone camera to bridge.
              </p>
              <div className="mt-3 py-1.5 px-3 bg-green-100 rounded-xl border border-green-200">
                 <p className="text-[7px] text-green-800 font-bold uppercase tracking-tighter leading-tight">
                   Connected to: {networkIp}
                 </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
