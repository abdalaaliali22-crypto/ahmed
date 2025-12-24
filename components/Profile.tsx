
import React from 'react';

const Profile: React.FC = () => {
  // In a real app, this would be passed via props or context from App.tsx session
  const user = JSON.parse(localStorage.getItem('glow_session_v3') || '{}');

  return (
    <div className="max-w-7xl mx-auto space-y-20 font-display pb-32">
      {/* 1. Identity Matrix Section */}
      <div className="relative group entrance-stagger" style={{ animationDelay: '0ms' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/10 to-transparent rounded-[4rem] -rotate-1 group-hover:rotate-0 transition-all duration-1000 blur-xl opacity-30"></div>
        <div className="glass-panel relative p-16 lg:p-20 rounded-[4rem] border border-slate-200 dark:border-white/5 bg-white/70 dark:bg-[#0F172A]/90 flex flex-col md:flex-row items-center gap-16 overflow-hidden shadow-2xl">
          
          <div className="absolute -top-32 -right-32 size-96 bg-primary/10 rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-32 -left-32 size-96 bg-secondary/10 rounded-full blur-[100px]"></div>

          {/* Biometric Avatar */}
          <div className="relative shrink-0">
            <div className="size-52 rounded-[3.5rem] p-2 bg-gradient-to-br from-primary via-secondary to-primary shadow-[0_40px_80px_-20px_rgba(19,200,236,0.5)] relative z-10 transition-transform duration-700 hover:rotate-6">
              <div className="size-full rounded-[3.25rem] overflow-hidden border-8 border-white dark:border-background-dark">
                <img src={user.picture || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'} alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 size-16 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-[1.75rem] flex items-center justify-center border-4 border-white dark:border-background-dark shadow-2xl z-20">
              <span className="material-symbols-outlined text-2xl">verified</span>
            </div>
          </div>

          {/* Identity Credentials */}
          <div className="flex-1 space-y-8 text-center md:text-left relative z-10">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-5">
                <h2 className="text-5xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">{user.name || 'Alex Vance'}</h2>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-4">
                 <div className="px-5 py-2 bg-primary text-background-dark rounded-xl text-[11px] font-black uppercase tracking-[0.2em] shadow-xl shadow-primary/20">
                    Platinum Executive
                 </div>
                 <p className="text-xl text-slate-500 dark:text-slate-400 font-medium tracking-tight">
                    {user.email || 'alex.vance@gmail.com'}
                 </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-6">
              <div className="px-8 py-5 bg-white/50 dark:bg-white/5 rounded-[2rem] border border-slate-200 dark:border-white/10 backdrop-blur-xl group/pill hover:border-primary transition-all shadow-sm">
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] mb-2">Molecular Profile</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-2xl font-black">biotech</span>
                  Combination / Reactive
                </p>
              </div>
              <div className="px-8 py-5 bg-white/50 dark:bg-white/5 rounded-[2rem] border border-slate-200 dark:border-white/10 backdrop-blur-xl group/pill hover:border-secondary transition-all shadow-sm">
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] mb-2">Diagnostic Rank</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary text-2xl">workspace_premium</span>
                  Tier-1 Elite
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Laboratory Metrics Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-10 entrance-stagger" style={{ animationDelay: '100ms' }}>
          <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.4em] px-6 opacity-60">Session Engagement</h3>
          <div className="grid grid-cols-1 gap-6">
            {[
              { label: 'Neural Audits', value: '184', icon: 'center_focus_strong', color: 'text-primary', bg: 'bg-primary/10' },
              { label: 'System Uptime', value: '100%', icon: 'bolt', color: 'text-amber-500', bg: 'bg-amber-500/10' },
              { label: 'Bio-Matches', value: '52', icon: 'auto_awesome', color: 'text-secondary', bg: 'bg-secondary/10' },
            ].map((stat, i) => (
              <div key={i} className="glass-panel p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/5 flex items-center gap-8 hover:scale-[1.03] transition-all duration-500 cursor-default bg-white/50 dark:bg-white/5 shadow-lg">
                <div className={`size-20 rounded-3xl ${stat.bg} flex items-center justify-center ${stat.color} flex-shrink-0 shadow-inner`}>
                  <span className="material-symbols-outlined text-4xl font-black">{stat.icon}</span>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-black uppercase tracking-[0.3em] mb-2">{stat.label}</p>
                  <p className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-10 entrance-stagger" style={{ animationDelay: '200ms' }}>
           <h3 className="text-sm font-black text-slate-500 uppercase tracking-[0.4em] px-6 opacity-60">Objective Dermal Goals</h3>
           <div className="glass-panel p-16 rounded-[3.5rem] border border-slate-200 dark:border-white/5 bg-white/50 dark:bg-white/5 shadow-2xl space-y-12">
              {[
                { name: 'Texture Optimization', progress: 84, color: 'bg-primary', icon: 'texture' },
                { name: 'Redness Stabilization', progress: 56, color: 'bg-secondary', icon: 'flare' },
                { name: 'Barrier Restoration', progress: 98, color: 'bg-emerald-400', icon: 'shield_moon' },
              ].map((goal, i) => (
                <div key={i} className="space-y-6">
                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-5">
                      <div className={`size-12 rounded-2xl ${goal.color.replace('bg-', 'bg-')}/10 flex items-center justify-center ${goal.color.replace('bg-', 'text-')}`}>
                        <span className="material-symbols-outlined text-2xl font-black">{goal.icon}</span>
                      </div>
                      <p className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{goal.name}</p>
                    </div>
                    <p className="text-lg font-black text-primary">{goal.progress}%</p>
                  </div>
                  <div className="h-4 bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden p-1 shadow-inner">
                    <div 
                      className={`h-full ${goal.color} rounded-full transition-all duration-1000 ease-luxury shadow-[0_0_20px_rgba(19,200,236,0.4)]`} 
                      style={{ width: `${goal.progress}%`, transitionDelay: `${400 + i * 200}ms` }}
                    ></div>
                  </div>
                </div>
              ))}
              <div className="pt-10 border-t border-slate-200 dark:border-white/10">
                <button className="text-xs font-black uppercase tracking-[0.3em] text-primary hover:text-white transition-all flex items-center gap-3">
                  <span className="material-symbols-outlined text-xl">add_circle</span>
                  Establish New Protocol Cycle
                </button>
              </div>
           </div>
        </div>
      </div>

      {/* 3. Account Control Matrix */}
      <div className="glass-panel p-16 rounded-[4rem] border border-slate-200 dark:border-white/5 bg-white/50 dark:bg-white/5 shadow-2xl entrance-stagger" style={{ animationDelay: '300ms' }}>
        <h3 className="text-2xl font-black mb-12 text-slate-900 dark:text-white flex items-center gap-5 uppercase tracking-tight leading-none">
          <span className="material-symbols-outlined text-primary text-4xl">security</span>
          System Configurations
        </h3>
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { label: 'Public Alias', value: user.name, type: 'text' },
              { label: 'Primary Contact', value: user.email, type: 'email' },
              { label: 'Operational Zone', value: 'San Francisco Laboratory', type: 'text' },
              { label: 'Metric Standard', value: 'Clinical ISO-9001', type: 'text' },
            ].map((field, i) => (
              <div key={i} className="space-y-4 group">
                <label className="text-xs text-slate-500 font-black uppercase tracking-[0.3em] group-focus-within:text-primary transition-all opacity-70">{field.label}</label>
                <div className="relative">
                  <input 
                    type={field.type} 
                    defaultValue={field.value}
                    disabled
                    className="w-full bg-slate-100/50 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-[1.75rem] px-8 py-6 text-slate-400 dark:text-slate-500 font-bold outline-none cursor-not-allowed italic"
                  />
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-600 opacity-50">lock</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-slate-200 dark:border-white/10">
            <p className="text-xs text-slate-500 font-medium italic">Google Workspace identity is managed externally and synchronized on login.</p>
            <div className="flex gap-6">
              <button className="px-12 py-6 bg-slate-900 dark:bg-white text-white dark:text-background-dark rounded-[1.75rem] font-black text-xs uppercase tracking-[0.3em] shadow-2xl hover:scale-105 active:scale-95 transition-all">
                Sync with Google
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
