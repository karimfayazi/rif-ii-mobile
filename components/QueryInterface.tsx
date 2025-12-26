
import React, { useState } from 'react';
import { generateSqlQuery, explainQuery } from '../services/geminiService';
import { ICONS } from '../constants';

const QueryInterface: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [query, setQuery] = useState('');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [executing, setExecuting] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const schema = "tbl_user_access(username, password, email, department, full_name, access_level, ...) and other core tables.";
      const generated = await generateSqlQuery(prompt, schema);
      setQuery(generated);
      const explained = await explainQuery(generated);
      setExplanation(explained);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const executeQuery = () => {
    setExecuting(true);
    setTimeout(() => {
      setExecuting(false);
      alert('T-SQL executed on _rifiiorg_db');
    }, 1500);
  };

  return (
    <div className="flex flex-col overflow-hidden">
      <header className="px-6 pt-6 pb-2 shrink-0">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">SQL Assistant</h1>
        <p className="text-slate-500 text-sm font-medium">Generate queries from text</p>
      </header>

      <div className="px-6 space-y-5 pt-2">
        <div className="bg-white border border-slate-100 p-5 rounded-[2rem] shadow-sm space-y-4">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., 'Select users from HR department with level 5 access'"
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none min-h-[120px] transition-all text-slate-800 placeholder:text-slate-400"
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !prompt}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all active:scale-[0.98] shadow-lg shadow-blue-100"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <ICONS.Refresh />
                <span>Generate T-SQL</span>
              </>
            )}
          </button>
        </div>

        {query && (
          <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-slate-900 rounded-[2rem] overflow-hidden shadow-xl">
              <div className="bg-slate-800/50 px-5 py-3 flex justify-between items-center border-b border-white/5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Query Preview</span>
                <button 
                  onClick={() => navigator.clipboard.writeText(query)}
                  className="text-[10px] font-bold text-blue-400 hover:text-blue-300 uppercase tracking-tighter"
                >
                  Copy SQL
                </button>
              </div>
              <pre className="p-6 overflow-x-auto text-blue-300 font-mono text-xs leading-relaxed whitespace-pre-wrap">
                {query}
              </pre>
            </div>

            {explanation && (
              <div className="bg-blue-50/50 p-6 rounded-[2rem] border border-blue-100">
                <h4 className="text-[10px] font-bold text-blue-600 uppercase mb-2 tracking-widest flex items-center">
                  <span className="mr-2">💡</span> Logic Breakdown
                </h4>
                <p className="text-sm text-slate-600 italic leading-relaxed">
                  "{explanation}"
                </p>
              </div>
            )}

            <button
              onClick={executeQuery}
              disabled={executing}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 transition-all active:scale-[0.98] shadow-lg shadow-emerald-100"
            >
              {executing ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <ICONS.Check />
                  <span>Execute on _rifiiorg_db</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QueryInterface;
