
import React from 'react';
import { CustomerSegment } from '../types';
import { UserPlus, Star, Clock, AlertTriangle } from 'lucide-react';

const MOCK_SEGMENTS: CustomerSegment[] = [
  { name: 'VIP Whales', size: 124, demographics: 'High-income, 35-50 years', behavior: 'Purchase frequency high, AOV > $500', value: 'High' },
  { name: 'Loyal Mid-Tier', size: 856, demographics: 'Tech-savvy, 25-40 years', behavior: 'Monthly subscription, stable engagement', value: 'High' },
  { name: 'Bargain Hunters', size: 1200, demographics: 'Gen-Z, price sensitive', behavior: 'Buy during sales, low frequency', value: 'Medium' },
  { name: 'At-Risk Dormant', size: 450, demographics: 'Former regulars', behavior: 'No activity in 90 days', value: 'Low' },
];

const Segmentation: React.FC = () => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Customer Intelligence</h3>
          <p className="text-slate-500">AI-driven psychographic and behavioral clustering.</p>
        </div>
        <button className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200">
          Re-Cluster Database
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_SEGMENTS.map((segment, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-200 transition-all group">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{segment.name}</h4>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                segment.value === 'High' ? 'bg-emerald-100 text-emerald-700' : 
                segment.value === 'Medium' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
              }`}>
                {segment.value} Value
              </span>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 font-medium flex items-center gap-2"><UserPlus size={16} /> Segment Size</span>
                <span className="text-slate-900 font-bold">{segment.size} Members</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl space-y-2">
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-tight">Characteristics</p>
                <p className="text-sm text-slate-700 leading-relaxed italic">"{segment.demographics}"</p>
              </div>
              <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl space-y-2">
                <p className="text-xs text-emerald-600 font-semibold uppercase tracking-tight">AI Strategy Note</p>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">{segment.behavior}</p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button className="flex-1 py-2 text-sm font-semibold text-emerald-700 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors">
                Analyze Lifecycle
              </button>
              <button className="flex-1 py-2 text-sm font-semibold text-slate-700 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                Export IDs
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Segmentation;
