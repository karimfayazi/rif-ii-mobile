
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList
} from 'recharts';

// Mock data updated based on user's SQL results
// Output A - 50, B - 20, C - 30, Total - 100
const data = [
  { name: 'Output A', weightage: 50 },
  { name: 'Output B', weightage: 20 },
  { name: 'Output C', weightage: 30 },
  { name: 'Total', weightage: 100 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc] animate-in fade-in duration-700">
      <header className="px-6 pt-8 pb-4">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight italic uppercase">Analytics Overview</h1>
        <div className="flex items-center space-x-2 mt-1">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Live SQL Stream Active</span>
        </div>
      </header>

      <div className="px-5 py-2">
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-800">Weightage Distribution</h3>
            <p className="text-xs font-medium text-slate-400 mt-0.5">dbo.Tracking_Sheet_Main_Activities</p>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={1} />
                  </linearGradient>
                  <linearGradient id="totalGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f172a" stopOpacity={1} />
                    <stop offset="100%" stopColor="#334155" stopOpacity={1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 11, fontWeight: 700 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#cbd5e1', fontSize: 10 }}
                  domain={[0, 100]}
                />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9', radius: 12 }}
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}
                />
                <Bar 
                  dataKey="weightage" 
                  radius={[12, 12, 0, 0]} 
                  barSize={40}
                >
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.name === 'Total' ? 'url(#totalGradient)' : 'url(#barGradient)'} 
                    />
                  ))}
                  <LabelList 
                    dataKey="weightage" 
                    position="top" 
                    style={{ fill: '#475569', fontSize: 10, fontWeight: 800, fontFamily: 'JetBrains Mono' }} 
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aggregate Type</span>
              <span className="text-xs font-bold text-slate-700">CEILING(SUM)</span>
            </div>
            <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black italic">
              SQL UPDATED
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
