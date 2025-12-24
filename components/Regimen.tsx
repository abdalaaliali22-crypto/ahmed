
import React, { useState } from 'react';

const Regimen: React.FC = () => {
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  const toggleStep = (key: string) => {
    setCompletedSteps(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="entrance-stagger" style={{ animationDelay: '0ms' }}>
        <div className="flex items-center gap-4 mb-3">
           <div className="size-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-3xl">spa</span>
           </div>
           <div>
              <h2 className="text-4xl font-bold tracking-tight">Active Regimen</h2>
              <p className="text-slate-400 font-medium">Precision-matched to Diagnosis #DERM-AI-40912</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Morning Block */}
        <div className="glass-panel overflow-hidden rounded-[2.5rem] border border-white/5 entrance-stagger shadow-2xl" style={{ animationDelay: '100ms' }}>
          <div className="bg-primary/5 px-10 py-8 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl">light_mode</span>
              </div>
              <div>
                 <h3 className="text-xl font-bold">Morning Protocol</h3>
                 <p className="text-[10px] text-primary uppercase font-bold tracking-widest mt-1">Focus: Dermal Defense</p>
              </div>
            </div>
            <div className="text-right">
               <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Active Products</p>
               <p className="text-lg font-bold">04</p>
            </div>
          </div>
          <div className="p-10 space-y-8">
            {[
              { id: 'am1', step: 1, title: 'pH Balance Cleanse', product: 'Ceramide Foaming Wash', desc: 'Preserve natural acid mantle integrity.', status: 'In Stock' },
              { id: 'am2', step: 2, title: 'Anti-Oxidant Load', product: 'Vitamin C Serum (15%)', desc: 'Neutralize free radicals from UV exposure.', status: 'Low Stock' },
              { id: 'am3', step: 3, title: 'Hydration Seal', product: 'Hyaluronic Acid Complex', desc: 'Bind moisture to epidermal layers.', status: 'In Stock' },
              { id: 'am4', step: 4, title: 'UV Shield', product: 'SPF 50+ Invisible Fluid', desc: 'Critical step for preventing photo-aging.', status: 'In Stock' },
            ].map((item, i) => (
              <div key={item.id} className="flex gap-6 group cursor-pointer" onClick={() => toggleStep(item.id)}>
                <div className={`flex-shrink-0 size-10 rounded-2xl border transition-all duration-300 flex items-center justify-center font-bold text-sm ${completedSteps[item.id] ? 'bg-primary border-primary text-background-dark scale-90' : 'bg-white/5 border-white/10 text-slate-400 group-hover:border-primary/50'}`}>
                  {completedSteps[item.id] ? <span className="material-symbols-outlined text-sm">check</span> : item.step}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                     <h4 className={`font-bold text-lg transition-all ${completedSteps[item.id] ? 'text-slate-500 line-through' : 'text-white'}`}>
                        {item.title}
                     </h4>
                     <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-tighter ${item.status === 'Low Stock' ? 'bg-orange-500/10 text-orange-400' : 'bg-green-500/10 text-green-400'}`}>
                        {item.status}
                     </span>
                  </div>
                  <p className="text-xs font-bold text-primary mb-1 opacity-80">{item.product}</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evening Block */}
        <div className="glass-panel overflow-hidden rounded-[2.5rem] border border-white/5 entrance-stagger shadow-2xl" style={{ animationDelay: '200ms' }}>
          <div className="bg-secondary/5 px-10 py-8 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-3xl">nights_stay</span>
              </div>
              <div>
                 <h3 className="text-xl font-bold">Evening Protocol</h3>
                 <p className="text-[10px] text-secondary uppercase font-bold tracking-widest mt-1">Focus: Cellular Repair</p>
              </div>
            </div>
            <div className="text-right">
               <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Active Products</p>
               <p className="text-lg font-bold">04</p>
            </div>
          </div>
          <div className="p-10 space-y-8">
            {[
              { id: 'pm1', step: 1, title: 'Pollutant Removal', product: 'Dual-Phase Cleansing Balm', desc: 'Emulsify makeup and environmental particles.', status: 'In Stock' },
              { id: 'pm2', step: 2, title: 'Cellular Turnover', product: 'Retinol Complex (0.5%)', desc: 'Stimulate collagen synthesis overnight.', status: 'Low Stock' },
              { id: 'pm3', step: 3, title: 'Barrier Fortification', product: 'Niacinamide B3 Booster', desc: 'Support lipid barrier synthesis.', status: 'In Stock' },
              { id: 'pm4', step: 4, title: 'Occlusive Recovery', product: 'Deep Repair Night Cream', desc: 'Seal active ingredients for sustained absorption.', status: 'In Stock' },
            ].map((item, i) => (
              <div key={item.id} className="flex gap-6 group cursor-pointer" onClick={() => toggleStep(item.id)}>
                <div className={`flex-shrink-0 size-10 rounded-2xl border transition-all duration-300 flex items-center justify-center font-bold text-sm ${completedSteps[item.id] ? 'bg-secondary border-secondary text-background-dark scale-90' : 'bg-white/5 border-white/10 text-slate-400 group-hover:border-secondary/50'}`}>
                  {completedSteps[item.id] ? <span className="material-symbols-outlined text-sm">check</span> : item.step}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                     <h4 className={`font-bold text-lg transition-all ${completedSteps[item.id] ? 'text-slate-500 line-through' : 'text-white'}`}>
                        {item.title}
                     </h4>
                     <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-tighter ${item.status === 'Low Stock' ? 'bg-orange-500/10 text-orange-400' : 'bg-green-500/10 text-green-400'}`}>
                        {item.status}
                     </span>
                  </div>
                  <p className="text-xs font-bold text-secondary mb-1 opacity-80">{item.product}</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-panel p-10 rounded-[2.5rem] border border-white/5 flex flex-col md:flex-row items-center gap-10 entrance-stagger hover:shadow-primary/5 transition-all duration-500" style={{ animationDelay: '300ms' }}>
        <div className="size-24 bg-primary/10 rounded-[2rem] flex items-center justify-center flex-shrink-0 border border-primary/20 shadow-inner">
          <span className="material-symbols-outlined text-primary text-5xl">inventory_2</span>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl font-bold mb-3">Supply Management Intelligence</h3>
          <p className="text-slate-400 font-medium leading-relaxed max-w-2xl">
            Based on your application frequency, your <span className="text-primary font-bold">Vitamin C Serum</span> is projected to deplete in 6 days. We have synchronized local availability for express replenishment.
          </p>
        </div>
        <button className="px-10 py-5 bg-white text-background-dark rounded-2xl font-extrabold text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all">
          Manage Cart & Subscriptions
        </button>
      </div>
    </div>
  );
};

export default Regimen;
