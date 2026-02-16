
import React, { useState, useEffect } from 'react';
import { Lead } from '../types';
import { scoreLeads } from '../services/geminiService';
import { Target, Search, Filter, Loader2, ChevronRight, Zap } from 'lucide-react';

const INITIAL_LEADS: Lead[] = [
  { id: '1', name: 'Alice Thompson', company: 'GlobalTech Corp', industry: 'SaaS', interactions: 15 },
  { id: '2', name: 'Bob Miller', company: 'BuildWise Inc', industry: 'Construction', interactions: 3 },
  { id: '3', name: 'Charlie Davis', company: 'FinFlow', industry: 'Fintech', interactions: 28 },
  { id: '4', name: 'Diana Prince', company: 'EduStream', industry: 'Education', interactions: 8 },
  { id: '5', name: 'Ethan Hunt', company: 'SecureOps', industry: 'Cybersecurity', interactions: 45 },
];

const LeadScoring: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [loading, setLoading] = useState(false);

  const runAnalysis = async () => {
    setLoading(true);
    try {
      const scored = await scoreLeads(leads);
      setLeads(scored.sort((a, b) => (b.score || 0) - (a.score || 0)));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Lead Prioritization</h3>
          <p className="text-slate-500">Proprietary AI scoring model based on intent and firmographics.</p>
        </div>
        <button 
          onClick={runAnalysis}
          disabled={loading}
          className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Zap size={20} className="text-amber-400 fill-amber-400" />}
          {loading ? 'Analyzing Signals...' : 'Run Priority Scoring'}
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Search leads..." className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm" />
          </div>
          <button className="p-2 border border-slate-200 rounded-lg hover:bg-white transition-colors"><Filter size={18} /></button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50/30">
                <th className="px-8 py-4">Lead Information</th>
                <th className="px-8 py-4">Industry</th>
                <th className="px-8 py-4 text-center">Touchpoints</th>
                <th className="px-8 py-4 text-center">Priority Score</th>
                <th className="px-8 py-4">AI Reasonings</th>
                <th className="px-8 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-5">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{lead.name}</p>
                      <p className="text-xs text-slate-500">{lead.company}</p>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-xs font-semibold px-2 py-1 bg-slate-100 rounded-md text-slate-600">{lead.industry}</span>
                  </td>
                  <td className="px-8 py-5 text-center text-sm font-medium text-slate-700">{lead.interactions}</td>
                  <td className="px-8 py-5">
                    <div className="flex justify-center">
                      {lead.score !== undefined ? (
                        <div className={`w-12 h-12 rounded-full border-4 flex items-center justify-center font-bold text-sm ${
                          lead.score > 80 ? 'border-emerald-500 text-emerald-600 bg-emerald-50' :
                          lead.score > 50 ? 'border-amber-400 text-amber-600 bg-amber-50' :
                          'border-slate-200 text-slate-400 bg-slate-50'
                        }`}>
                          {lead.score}
                        </div>
                      ) : (
                        <span className="text-slate-300 text-xs italic">Pending...</span>
                      )}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <p className="text-xs text-slate-600 line-clamp-2 max-w-[200px] leading-relaxed italic">
                      {lead.reasoning || "Awaiting score update"}
                    </p>
                  </td>
                  <td className="px-8 py-5 text-center">
                    <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all">
                      <ChevronRight size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LeadScoring;
