
import React, { useState, useEffect } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const chartData = [
  { name: 'Mon', score: 72 },
  { name: 'Tue', score: 75 },
  { name: 'Wed', score: 74 },
  { name: 'Thu', score: 78 },
  { name: 'Fri', score: 81 },
  { name: 'Sat', score: 80 },
  { name: 'Sun', score: 82 },
];

const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeRoutine, setActiveRoutine] = useState<'AM' | 'PM'>('AM');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-12 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {[1, 2, 3, 4].map(i => <div key={i} className="h-44 bg-slate-100 dark:bg-card-dark rounded-[2.5rem]"></div>)}
        </div>
        <div className="h-[500px] bg-slate-100 dark:bg-card-dark rounded-[3rem]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-16 pb-24 animate-in fade-in duration-1000">
      
      {/* 1. Page Header & Action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 px-4">
        <div className="space-y-2">
          <h1 className="text-5xl font-black text-slate-900 dark:text-white tracking-tighter uppercase">Dermal Intelligence</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Monitoring real-time biometrics for <span className="text-primary font-bold">Felix Arvid</span>.</p>
        </div>
        <button className="flex items-center justify-center gap-4 px-10 py-5 bg-primary text-background-dark font-black rounded-2xl shadow-[0_20px_50px_-10px_rgba(19,200,236,0.5)] hover:shadow-[0_25px_60px_-10px_rgba(19,200,236,0.6)] hover:scale-[1.05] active:scale-95 transition-all text-sm uppercase tracking-[0.2em]">
          <span className="material-symbols-outlined text-2xl">center_focus_strong</span>
          Initialize Scan
        </button>
      </div>

      {/* 2. Hero Stats Grid with Luxurious Spacing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {[
          { label: 'Dermal Score', value: '82', trend: '+4%', icon: 'analytics', color: 'text-primary' },
          { label: 'Hydration', value: '84%', trend: '+12%', icon: 'water_drop', color: 'text-secondary' },
          { label: 'Consistency', value: '14 Days', trend: 'Streak', icon: 'auto_awesome', color: 'text-amber-500' },
          { label: 'Lab Matches', value: '38', trend: 'Verified', icon: 'biotech', color: 'text-indigo-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-card-dark p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-2xl shadow-slate-200/50 dark:shadow-none hover:shadow-primary/5 transition-all group hover:-translate-y-2 duration-500">
            <div className="flex justify-between items-start mb-8">
              <div className={`size-14 rounded-2xl bg-slate-50 dark:bg-white/5 ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner`}>
                <span className="material-symbols-outlined text-3xl">{stat.icon}</span>
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg ${stat.trend.includes('+') ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-blue-500/10 text-blue-500 border border-blue-500/20'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-3">{stat.label}</p>
            <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* 3. Main Analytics Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Trend Visualization Card */}
        <div className="lg:col-span-8 bg-white dark:bg-card-dark rounded-[3rem] border border-slate-200 dark:border-white/5 shadow-2xl p-12 flex flex-col min-h-[550px]">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-4">
              <div className="size-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                 <span className="material-symbols-outlined text-2xl">monitoring</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Dermal Health Curve</h3>
                <p className="text-xs text-slate-500 font-bold tracking-widest">Aggregate Diagnostic Data</p>
              </div>
            </div>
            <select className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest px-6 py-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer">
              <option>Cycle: 7 Days</option>
              <option>Cycle: 30 Days</option>
            </select>
          </div>
          
          <div className="relative w-full h-[360px] -ml-6">
            <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#13c8ec" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#13c8ec" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#64748b', fontSize: 11, fontWeight: 900}} 
                  dy={15}
                />
                <YAxis hide domain={[60, 90]} />
                <Tooltip 
                  cursor={{ stroke: '#13c8ec', strokeWidth: 2, strokeDasharray: '5 5' }}
                  contentStyle={{ 
                    backgroundColor: '#0F172A', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    borderRadius: '24px',
                    padding: '20px',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                  }}
                  itemStyle={{ color: '#13c8ec', fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#13c8ec" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bio-Insights Card - More spacious text */}
        <div className="lg:col-span-4 bg-[#0F172A] rounded-[3rem] border border-white/5 p-12 flex flex-col relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <span className="material-symbols-outlined text-[160px] text-primary">biotech</span>
          </div>
          
          <div className="relative z-10 flex-1 flex flex-col space-y-8">
            <div className="inline-flex">
              <span className="px-5 py-2 bg-primary text-background-dark text-[10px] font-black rounded-xl uppercase tracking-[0.2em] shadow-lg shadow-primary/20">
                New Synthesis Match
              </span>
            </div>
            <div className="space-y-4">
              <h3 className="text-3xl font-black text-white leading-tight uppercase tracking-tight">Molecular Niacinamide</h3>
              <p className="text-slate-400 text-lg leading-relaxed font-medium">
                Detected inflammation markers show a <span className="text-primary font-bold">94.2% positive response</span> to current vitamin B3 synthesis protocols.
              </p>
            </div>
            
            <div className="space-y-6 flex-1">
              {[
                { label: 'Erythema Reduction', val: '12%', up: true },
                { label: 'Sebum Equilibrium', val: '8%', up: true }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center py-5 border-b border-white/5">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{item.label}</span>
                  <span className="text-sm font-black text-green-400 flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">trending_up</span>
                    {item.val}
                  </span>
                </div>
              ))}
            </div>

            <button className="w-full py-5 bg-white/5 border border-white/10 rounded-2xl text-white font-black text-[10px] uppercase tracking-[0.3em] hover:bg-white/10 transition-all shadow-xl">
              Access Molecular Data
            </button>
          </div>
        </div>
      </div>

      {/* 4. Active Protocol Tracking with spacious list */}
      <div className="bg-white dark:bg-card-dark rounded-[3rem] border border-slate-200 dark:border-white/5 p-12 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-10 mb-12">
          <div className="space-y-1">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Active Protocol Sequence</h3>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">Status: System Operational</p>
          </div>
          <div className="flex bg-slate-100 dark:bg-white/5 p-1.5 rounded-[1.5rem] border border-slate-200 dark:border-white/5">
            <button 
              onClick={() => setActiveRoutine('AM')}
              className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeRoutine === 'AM' ? 'bg-white dark:bg-white/10 text-primary shadow-2xl' : 'text-slate-500'}`}
            >
              Morning [AM]
            </button>
            <button 
              onClick={() => setActiveRoutine('PM')}
              className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${activeRoutine === 'PM' ? 'bg-white dark:bg-white/10 text-indigo-400 shadow-2xl' : 'text-slate-500'}`}
            >
              Evening [PM]
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { step: '01', name: 'Ceramide Dermal Wash', status: 'Completed', time: '08:15 AM', desc: 'pH Balancing Phase' },
            { step: '02', name: 'Vit-C Ferulic Acid', status: 'Completed', time: '08:20 AM', desc: 'Antioxidant Loading' },
            { step: '03', name: 'Mineral Shield SPF', status: 'Due in 2h', time: '12:00 PM', desc: 'Photo-Protection' },
          ].map((item, idx) => (
            <div key={idx} className="p-8 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 rounded-[2.5rem] flex flex-col gap-6 hover:border-primary/30 transition-all duration-500 group relative overflow-hidden">
              <div className="flex items-center justify-between relative z-10">
                <div className={`size-14 rounded-2xl flex items-center justify-center font-black text-sm shadow-inner ${item.status === 'Completed' ? 'bg-green-500/10 text-green-500' : 'bg-primary/10 text-primary animate-pulse'}`}>
                  {item.step}
                </div>
                <span className={`material-symbols-outlined text-3xl ${item.status === 'Completed' ? 'text-green-500' : 'text-slate-700'}`}>
                  {item.status === 'Completed' ? 'check_circle' : 'hourglass_top'}
                </span>
              </div>
              <div className="space-y-2 relative z-10">
                <p className="text-xl font-black text-slate-900 dark:text-white tracking-tight">{item.name}</p>
                <div className="flex items-center justify-between">
                  <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{item.time}</p>
                  <p className="text-[9px] text-primary font-bold uppercase tracking-tighter bg-primary/5 px-2 py-0.5 rounded-md">{item.desc}</p>
                </div>
              </div>
              {/* Decorative detail */}
              <div className="absolute -bottom-4 -right-4 size-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
