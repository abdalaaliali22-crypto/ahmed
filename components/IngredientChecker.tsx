
import React, { useState } from 'react';
import { analyzeIngredients } from '../services/gemini';
import { IngredientReport } from '../types';

const IngredientChecker: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [report, setReport] = useState<IngredientReport | null>(null);

  const handleAnalyze = async () => {
    if (!inputText.trim()) return;
    setAnalyzing(true);
    try {
      const result = await analyzeIngredients(inputText);
      setReport(result);
    } catch (error) {
      console.error(error);
    } finally {
      setAnalyzing(false);
    }
  };

  const getHazardColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-orange-400';
      default: return 'text-green-400';
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="entrance-stagger" style={{ animationDelay: '0ms' }}>
        <h2 className="text-4xl font-bold tracking-tight mb-3 text-white">Ingredient Intelligence Lab</h2>
        <p className="text-slate-400 font-medium">Molecular cross-referencing for safety and efficacy validation.</p>
      </div>

      <div className="glass-panel p-10 rounded-[2.5rem] border border-white/5 entrance-stagger shadow-2xl" style={{ animationDelay: '100ms' }}>
        <textarea 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste formula list here: Aqua, Niacinamide, Glycerin, Phenoxyethanol..."
          className="w-full h-48 bg-black/30 border border-white/10 rounded-[2rem] p-8 text-white placeholder-slate-600 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-all text-lg mb-8 no-scrollbar resize-none font-medium"
        />
        <div className="flex justify-between items-center">
          <div className="hidden sm:flex items-center gap-3 text-slate-500 text-xs font-bold uppercase tracking-widest">
             <span className="material-symbols-outlined text-sm">verified_user</span>
             Scanning 24,000+ Databases
          </div>
          <button 
            onClick={handleAnalyze}
            disabled={analyzing || !inputText.trim()}
            className="flex items-center gap-3 px-10 py-4 bg-primary text-background-dark font-extrabold rounded-2xl disabled:opacity-50 transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-primary/20"
          >
            {analyzing ? (
              <>
                <span className="material-symbols-outlined animate-spin text-lg">sync</span>
                Sequencing Formula...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-lg">science</span>
                Execute Lab Audit
              </>
            )}
          </button>
        </div>
      </div>

      {report && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-panel p-10 rounded-[2rem] border border-white/5 entrance-stagger" style={{ animationDelay: '100ms' }}>
              <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                 <span className="material-symbols-outlined text-primary">analytics</span>
                 Performance Scoring
              </h3>
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-primary/20 transition-all">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-3">Safety Index</p>
                  <div className="text-5xl font-bold text-primary">{report.safetyRating}<span className="text-sm text-slate-600 font-medium">/10</span></div>
                </div>
                <div className="text-center p-8 bg-white/5 rounded-3xl border border-white/5 hover:border-secondary/20 transition-all">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-3">Efficacy Rank</p>
                  <div className="text-5xl font-bold text-secondary">{report.efficacyRating}<span className="text-sm text-slate-600 font-medium">/10</span></div>
                </div>
              </div>
              <p className="mt-8 text-sm text-slate-400 leading-relaxed font-medium">{report.summary}</p>
            </div>

            <div className="glass-panel p-10 rounded-[2rem] border border-white/5 entrance-stagger" style={{ animationDelay: '200ms' }}>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-red-400">
                <span className="material-symbols-outlined">report_problem</span>
                Dermal Irritants
              </h3>
              <div className="flex flex-wrap gap-3">
                {report.irritants.length > 0 ? report.irritants.map((item, i) => (
                  <span key={i} className="px-5 py-2.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm font-bold shadow-sm">
                    {item}
                  </span>
                )) : (
                  <div className="flex items-center gap-3 text-green-400 font-bold">
                    <span className="material-symbols-outlined">check_circle</span>
                    Zero Common Irritants Detected
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-10 rounded-[2rem] border border-white/5 entrance-stagger h-full" style={{ animationDelay: '300ms' }}>
              <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">biotech</span>
                Molecular Breakdown
              </h3>
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-4 no-scrollbar">
                {report.keyIngredients.map((ing, i) => (
                  <div key={i} className="p-6 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-bold text-lg text-white group-hover:text-primary transition-colors">{ing.name}</p>
                      <span className={`text-[9px] uppercase font-extrabold px-3 py-1 rounded-lg ${getHazardColor(ing.hazardLevel)} bg-black/40 border border-white/5`}>
                        {ing.hazardLevel} Hazard
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 font-medium leading-relaxed">{ing.benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IngredientChecker;
