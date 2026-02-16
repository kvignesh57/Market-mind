
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { TrendingUp, Users, DollarSign, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { SalesData } from '../types';

const MOCK_SALES: SalesData[] = [
  { period: 'Jan', revenue: 45000, forecast: 46000, leads: 120, conversions: 45 },
  { period: 'Feb', revenue: 52000, forecast: 50000, leads: 150, conversions: 50 },
  { period: 'Mar', revenue: 48000, forecast: 55000, leads: 140, conversions: 42 },
  { period: 'Apr', revenue: 61000, forecast: 58000, leads: 180, conversions: 65 },
  { period: 'May', revenue: 59000, forecast: 62000, leads: 175, conversions: 60 },
  { period: 'Jun', revenue: 75000, forecast: 70000, leads: 220, conversions: 88 },
];

const StatCard = ({ title, value, change, isPositive, icon: Icon }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
        <Icon size={24} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-lg ${isPositive ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {change}%
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="$340,000" change="12.5" isPositive={true} icon={DollarSign} />
        <StatCard title="Active Customers" value="2,845" change="4.2" isPositive={true} icon={Users} />
        <StatCard title="Avg. CAC" value="$42.50" change="8.1" isPositive={false} icon={Target} />
        <StatCard title="Conversion Rate" value="18.2%" change="2.4" isPositive={true} icon={TrendingUp} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-slate-800">Revenue Performance vs Forecast</h3>
            <div className="flex gap-4 text-sm font-medium">
              <span className="flex items-center gap-1 text-emerald-600"><div className="w-3 h-3 bg-emerald-500 rounded-full"></div> Actual</span>
              <span className="flex items-center gap-1 text-slate-400"><div className="w-3 h-3 bg-slate-300 rounded-full"></div> Forecast</span>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_SALES}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="period" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="forecast" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 5" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Lead Generation Funnel</h3>
          <div className="flex-1">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_SALES}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="period" hide />
                <YAxis hide />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="leads" fill="#334155" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="conversions" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
             </ResponsiveContainer>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-xs text-slate-500 font-medium">Total Leads</p>
              <p className="text-xl font-bold text-slate-900">1,240</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Conversions</p>
              <p className="text-xl font-bold text-emerald-600">322</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
