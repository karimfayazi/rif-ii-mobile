
import React from 'react';
import { ICONS } from '../constants';

const TablesView: React.FC = () => {
  const tables = [
    { 
      name: 'dbo.workshop_participants', 
      rows: '1,270', 
      size: '1.2 MB', 
      schema: 'Production',
      description: 'Records of all individuals attending workshops, including gender, district, CNIC, and organization.'
    },
    { 
      name: 'rifiiorg.TrainingEvents', 
      rows: '12,480', 
      size: '8.2 MB', 
      schema: 'Production',
      description: 'Main table for training sessions, participant demographics, and event evaluations.'
    },
    { 
      name: 'dbo.tbl_user_access', 
      rows: '1,000+', 
      size: '1.4 MB', 
      schema: 'System',
      description: 'User permissions, logs, and tracking sections.'
    },
    { name: 'dbo.Users', rows: '12.4k', size: '2.4 MB', schema: 'Legacy' },
    { name: 'dbo.Orders', rows: '84.1k', size: '18.9 MB', schema: 'Production' },
    { name: 'dbo.Products', rows: '1.2k', size: '0.8 MB', schema: 'Catalog' },
  ];

  return (
    <div className="space-y-6 px-6 pt-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Schema Explorer</h1>
        <p className="text-slate-500 text-sm font-medium">Instance: _rifiiorg_db</p>
      </header>

      <div className="relative">
        <input 
          type="text" 
          placeholder="Filter tables..." 
          className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-12 text-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all text-slate-800 placeholder:text-slate-400 shadow-sm"
        />
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          <ICONS.Terminal />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 pb-8">
        {tables.map((table, i) => (
          <div key={i} className="bg-white border border-slate-100 p-5 rounded-3xl flex flex-col hover:border-blue-200 transition-all group shadow-sm hover:shadow-md cursor-pointer">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-slate-50 p-3 rounded-2xl group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors text-slate-400">
                  <ICONS.Database />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm">{table.name}</h3>
                  <div className="flex items-center space-x-2 mt-0.5">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter bg-slate-50 px-1.5 py-0.5 rounded-md">{table.schema}</span>
                    <span className="text-[9px] text-slate-400 font-mono">{table.rows} rows</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-slate-300 block font-bold uppercase tracking-widest">Size</span>
                <span className="text-xs font-bold text-slate-500">{table.size}</span>
              </div>
            </div>
            {table.description && (
              <p className="mt-3 text-[11px] text-slate-400 border-t border-slate-50 pt-3">
                {table.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TablesView;
