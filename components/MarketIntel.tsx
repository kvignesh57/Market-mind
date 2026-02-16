
import React, { useState } from 'react';
import { generateSWOT } from '../services/geminiService';
import { SWOTAnalysis } from '../types';
import { ShieldCheck, Loader2, TrendingUp, AlertTriangle, Lightbulb, Target } from 'lucide-react';

const MarketIntel: React.FC = () => {
  const [company, setCompany] = useState('');
  const [competitors, setCompetitors] = useState('');
  const [analysis, setAnalysis] = useState<SWOTAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!company || !competitors) return;
    setLoading(true);
    try {
      const data = await generateSWOT(company, competitors);
      setAnalysis(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6 flex flex-col h-fit">
          <div className="flex items-center gap-3 text-emerald-600">
            <ShieldCheck size={28} />
            <h3 className="text-xl font-bold">Intelligence Feed</h3>
          </div>
          <div className="space-y-4 flex-1">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Your Company Context</span>
              <textarea 
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g., Mid-sized B2B SaaS in FinTech specialized in automated invoicing..."
                className="mt-1 block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-emerald-500 outline-none min-h-[120px]"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Market Rivals & Competitors</span>
              <textarea 
                value={competitors}
                onChange={(e) => setCompetitors(e.target.value)}
                placeholder="e.g., Competitor A (market leader), Competitor B (aggressive upstart)..."
                className="mt-1 block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-emerald-500 outline-none min-h-[120px]"
              />
            </label>
          </div>
          <button 
            onClick={handleAnalyze}
            disabled={loading || !company || !competitors}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-50 transition-all shadow-xl"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <TrendingUp size={20} />}
            {loading ? 'Synthesizing...' : 'Generate SWOT Analysis'}
          </button>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {analysis ? (
            <div className="animate-in zoom-in-95 duration-500 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                  <h4 className="flex items-center gap-2 text-emerald-800 font-bold mb-4 uppercase text-sm tracking-widest">
                    <ShieldCheck size={18} /> Strengths
                  </h4>
                  <ul className="space-y-3">
                    {analysis.strengths.map((s, i) => <li key={i} className="text-sm text-slate-700 flex items-start gap-2">• {s}</li>)}
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                  <h4 className="flex items-center gap-2 text-red-800 font-bold mb-4 uppercase text-sm tracking-widest">
                    <AlertTriangle size={18} /> Weaknesses
                  </h4>
                  <ul className="space-y-3">
                    {analysis.weaknesses.map((s, i) => <li key={i} className="text-sm text-slate-700 flex items-start gap-2">• {s}</li>)}
                  </ul>
                </div>
                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                  <h4 className="flex items-center gap-2 text-blue-800 font-bold mb-4 uppercase text-sm tracking-widest">
                    <TrendingUp size={18} /> Opportunities
                  </h4>
                  <ul className="space-y-3">
                    {analysis.opportunities.map((s, i) => <li key={i} className="text-sm text-slate-700 flex items-start gap-2">• {s}</li>)}
                  </ul>
                </div>
                <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                  <h4 className="flex items-center gap-2 text-amber-800 font-bold mb-4 uppercase text-sm tracking-widest">
                    <Target size={18} /> Threats
                  </h4>
                  <ul className="space-y-3">
                    {analysis.threats.map((s, i) => <li key={i} className="text-sm text-slate-700 flex items-start gap-2">• {s}</li>)}
                  </ul>
                </div>
              </div>

              <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                  <Lightbulb size={120} />
                </div>
                <h4 className="text-xl font-bold mb-4 text-emerald-400">Strategic Recommendation</h4>
                <p className="text-slate-300 leading-relaxed italic text-lg font-light">"{analysis.recommendation}"</p>
                <div className="mt-8 flex gap-4">
                  <button className="px-6 py-2 bg-emerald-500 text-slate-900 rounded-xl font-bold text-sm hover:bg-emerald-400">Adopt Strategy</button>
                  <button className="px-6 py-2 border border-slate-700 text-slate-400 rounded-xl font-bold text-sm hover:text-white hover:border-slate-500">Refine Analysis</button>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center text-slate-400 min-h-[600px]">
              <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mb-4">
                 <ShieldCheck className="text-slate-400" size={32} />
              </div>
              <p className="font-semibold text-lg text-slate-500">Intelligence Ready</p>
              <p className="text-sm max-w-sm">Provide details about your company and competitors to generate a high-impact strategic landscape analysis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketIntel;
