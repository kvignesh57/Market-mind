
import React, { useState } from 'react';
import { generateCampaign } from '../services/geminiService';
// Added Megaphone to the list of imports from lucide-react
import { Send, Loader2, Copy, Check, Megaphone } from 'lucide-react';

const MarketingEngine: React.FC = () => {
  const [segment, setSegment] = useState('');
  const [goal, setGoal] = useState('');
  const [channel, setChannel] = useState<'Email' | 'SMS' | 'Push'>('Email');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!segment || !goal) return;
    setLoading(true);
    try {
      const text = await generateCampaign(segment, goal, channel);
      setResult(text);
    } catch (error) {
      console.error(error);
      setResult("Error generating content.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="space-y-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-slate-800">Campaign Architect</h3>
          
          <div className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Target Segment Description</span>
              <textarea 
                value={segment}
                onChange={(e) => setSegment(e.target.value)}
                placeholder="e.g., High-value VIPs who haven't purchased in 30 days but browse weekly"
                className="mt-1 block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none min-h-[100px]"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Campaign Goal</span>
              <input 
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g., Promote new Fall collection with 15% discount"
                className="mt-1 block w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
              />
            </label>

            <div>
              <span className="text-sm font-semibold text-slate-700 block mb-2">Delivery Channel</span>
              <div className="grid grid-cols-3 gap-3">
                {['Email', 'SMS', 'Push'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setChannel(c as any)}
                    className={`py-3 rounded-xl text-sm font-bold transition-all ${
                      channel === c 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !segment || !goal}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-50 transition-all shadow-xl"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
            {loading ? 'Crafting Content...' : 'Generate Hyper-Personalized Copy'}
          </button>
        </div>
      </div>

      <div className="relative">
        {result ? (
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm h-full flex flex-col animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-lg font-bold text-emerald-700">Generated Strategy</h4>
              <button 
                onClick={handleCopy}
                className="p-2 text-slate-400 hover:text-emerald-600 transition-colors"
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
              </button>
            </div>
            <div className="flex-1 bg-slate-50 p-6 rounded-2xl overflow-y-auto whitespace-pre-wrap font-mono text-sm leading-relaxed text-slate-700 border border-slate-100 shadow-inner">
              {result}
            </div>
            <div className="mt-6 flex gap-4">
              <button className="flex-1 py-3 bg-emerald-100 text-emerald-700 rounded-xl font-bold text-sm hover:bg-emerald-200">Schedule Broadcast</button>
              <button className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-200">A/B Test Variations</button>
            </div>
          </div>
        ) : (
          <div className="h-full bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center text-slate-400">
            <div className="w-16 h-16 bg-slate-200 rounded-2xl flex items-center justify-center mb-4">
               <Megaphone className="text-slate-400" size={32} />
            </div>
            <p className="font-semibold text-lg text-slate-500">Preview Area</p>
            <p className="text-sm">Enter your campaign parameters to generate AI-crafted copy and strategy.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketingEngine;
