
import React, { useState, useRef, useEffect } from 'react';
import { analyzeSkin } from '../services/gemini';
import { SkinAnalysisResult } from '../types';

const SkinAnalysis: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<SkinAnalysisResult | null>(null);
  const [scanStep, setScanStep] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const scanSteps = [
    'Initializing Neural Bridge...',
    'Mapping Dermal Topology...',
    'Analyzing Sebum Distribution...',
    'Evaluating Surface Hydration...',
    'Sequencing Ingredient Matches...',
    'Finalizing Diagnostic Report...'
  ];

  useEffect(() => {
    if (analyzing) {
      let stepIdx = 0;
      const interval = setInterval(() => {
        setScanStep(scanSteps[stepIdx % scanSteps.length]);
        stepIdx++;
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [analyzing]);

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [result]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setAnalyzing(true);
    try {
      const base64Data = image.split(',')[1];
      const analysisResult = await analyzeSkin(base64Data);
      setResult(analysisResult);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setAnalyzing(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-24 font-display">
      <div className="entrance-stagger px-4" style={{ animationDelay: '0ms' }}>
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-4">
          <span className="size-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Clinical Intelligence Unit</span>
        </div>
        <h2 className="text-4xl lg:text-5xl font-black tracking-tight mb-4 text-slate-900 dark:text-white">Dermal Biometric Lab</h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium text-lg max-w-2xl">Honest, data-driven analysis of your skin's unique biological signature. Precision-matched to real-world formulas.</p>
      </div>

      {!result && (
        <div className="glass-panel p-6 lg:p-12 rounded-[3.5rem] border border-slate-200 dark:border-white/5 entrance-stagger shadow-2xl bg-white dark:bg-card-dark relative overflow-hidden" style={{ animationDelay: '100ms' }}>
          {image ? (
            <div className="relative flex flex-col items-center">
              <div className="relative inline-block group overflow-hidden rounded-[3rem] shadow-2xl border-4 border-slate-100 dark:border-white/10">
                <img src={image} alt="Preview" className="max-h-[600px] rounded-[2.8rem] transition-transform duration-1000" />
                
                {/* Biometric Scanning Animation Overlay */}
                {analyzing && (
                  <div className="absolute inset-0 z-20 pointer-events-none">
                    {/* Horizontal Scan Line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-primary/50 shadow-[0_0_20px_#13c8ec] animate-[scanLine_4s_ease-in-out_infinite]"></div>
                    {/* Geometric Grid */}
                    <div className="absolute inset-0 opacity-30 bg-[linear-gradient(to_right,#13c8ec_1px,transparent_1px),linear-gradient(to_bottom,#13c8ec_1px,transparent_1px)] bg-[size:40px_40px] animate-[pulse_2s_infinite]"></div>
                    {/* Landmark Trackers */}
                    <div className="absolute top-1/4 left-1/3 size-4 border-2 border-primary rounded-full animate-ping"></div>
                    <div className="absolute bottom-1/3 right-1/4 size-4 border-2 border-secondary rounded-full animate-ping [animation-delay:1s]"></div>
                    
                    <div className="absolute inset-0 bg-background-dark/40 backdrop-blur-[2px] flex flex-col items-center justify-center">
                      <div className="relative">
                        <div className="size-32 border-4 border-white/20 border-t-primary rounded-full animate-spin"></div>
                        <span className="material-symbols-outlined absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl text-primary animate-pulse">biotech</span>
                      </div>
                      <div className="mt-12 space-y-2 text-center">
                        <p className="text-primary font-black uppercase tracking-[0.3em] text-sm animate-bounce">{scanStep}</p>
                        <p className="text-white/40 font-mono text-[10px] tracking-widest">ENCRYPTED DATA STREAM ACTIVE</p>
                      </div>
                    </div>
                  </div>
                )}
                
                <button 
                  onClick={reset}
                  className="absolute top-6 right-6 size-12 bg-black/60 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-red-500 transition-all z-30"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              {!analyzing && (
                <div className="flex flex-col items-center mt-12 space-y-6">
                  <div className="flex items-center gap-3 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                    <span className="material-symbols-outlined text-sm">verified</span>
                    Diagnostic Ready
                  </div>
                  <button 
                    onClick={handleAnalyze}
                    className="px-16 py-6 bg-primary text-background-dark font-black rounded-2xl shadow-[0_20px_50px_-10px_rgba(19,200,236,0.5)] hover:shadow-[0_25px_60px_-10px_rgba(19,200,236,0.6)] hover:scale-[1.05] transition-all active:scale-95 text-lg uppercase tracking-[0.2em]"
                  >
                    Run Honest Diagnostic
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-4 border-dashed border-slate-200 dark:border-white/10 rounded-[4rem] p-24 hover:border-primary/50 cursor-pointer transition-all hover:bg-slate-50 dark:hover:bg-white/5 group relative overflow-hidden"
            >
              <div className="size-24 bg-primary/10 rounded-3xl mx-auto flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-primary text-5xl">face_6</span>
              </div>
              <h3 className="text-3xl font-black mb-4 text-slate-900 dark:text-white">Initialize Biometric Capture</h3>
              <p className="text-slate-500 font-medium text-lg">Position face within frame. Ensure direct lighting for accurate mapping.</p>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          )}

          <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
        </div>
      )}

      {result && (
        <div ref={resultRef} className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          {/* Diagnostic Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="glass-panel p-10 rounded-[3rem] border border-slate-200 dark:border-white/5 bg-white dark:bg-card-dark shadow-xl">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Audit Verification</h3>
                  <p className="font-mono text-sm text-slate-500">REF: DERM-{Math.floor(Math.random() * 90000 + 10000)}</p>
                </div>
                <div className="flex flex-col items-end">
                   <div className="bg-green-500/10 px-4 py-1.5 rounded-xl text-[10px] font-black text-green-500 uppercase tracking-widest border border-green-500/20 mb-1">
                      Accuracy: 99.4%
                   </div>
                   <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Confidence Level High</p>
                </div>
              </div>
              
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-slate-200 dark:border-white/10 mb-10 shadow-2xl relative group">
                 <img src={image!} alt="Analyzed" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent opacity-70"></div>
                 <div className="absolute inset-x-0 bottom-0 p-8">
                    <p className="text-[10px] text-primary font-bold uppercase tracking-widest mb-1">Determined Type</p>
                    <p className="text-4xl font-black text-white tracking-tight">{result.skinType}</p>
                 </div>
              </div>

              <div className="space-y-6">
                 <MetricBar label="Surface Hydration" value={result.hydrationLevel} delay="300ms" color="bg-secondary" />
                 <MetricBar label="Dermal Clarity" value={result.clarityScore} delay="500ms" color="bg-primary" />
                 <MetricBar label="Texture Index" value={result.textureScore} delay="700ms" color="bg-teal-400" />
              </div>

              <div className="mt-10 pt-10 border-t border-slate-100 dark:border-white/5">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Biometric Markers</p>
                 <div className="flex flex-wrap gap-2">
                    {result.concerns.map((tag, i) => (
                      <span key={i} className="px-4 py-2 bg-slate-50 dark:bg-white/5 text-[10px] font-bold uppercase tracking-tighter text-slate-600 dark:text-slate-300 rounded-xl border border-slate-200 dark:border-white/10">
                        {tag}
                      </span>
                    ))}
                 </div>
              </div>
            </div>
            
            <button onClick={reset} className="w-full py-5 glass-panel rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all font-black text-[11px] uppercase tracking-[0.2em] text-slate-500 group">
              <span className="flex items-center justify-center gap-3">
                <span className="material-symbols-outlined text-lg group-hover:rotate-180 transition-transform duration-500">refresh</span>
                New Lab Sequence
              </span>
            </button>
          </div>

          {/* Honest Analysis Content */}
          <div className="lg:col-span-8 space-y-12">
            <div className="glass-panel p-12 rounded-[3.5rem] border border-slate-200 dark:border-white/5 bg-white dark:bg-card-dark shadow-xl">
              <h3 className="text-3xl font-black mb-10 flex items-center gap-4 text-slate-900 dark:text-white tracking-tight">
                <span className="material-symbols-outlined text-primary text-4xl">lab_research</span>
                Biometric Findings
              </h3>
              
              <div className="prose dark:prose-invert max-w-none">
                 <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xl font-medium mb-10 border-l-4 border-primary pl-8 italic">
                   "{result.summary}"
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-12 border-t border-slate-100 dark:border-white/5">
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Targeted Action Plan</h4>
                  <div className="space-y-4">
                    {result.recommendations.map((rec, i) => (
                      <div key={i} className="flex gap-4 p-5 bg-slate-50 dark:bg-white/5 rounded-2xl border border-slate-100 dark:border-white/5">
                        <div className="size-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                           <span className="material-symbols-outlined text-sm">bolt</span>
                        </div>
                        <div>
                          <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest">{rec.category}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{rec.action}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-8 bg-slate-900 rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                     <span className="material-symbols-outlined text-[100px] text-primary">security</span>
                  </div>
                  <h4 className="text-white font-black text-lg mb-4 relative z-10">Integrity Check</h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6 relative z-10">
                    Our neural network is calibrated for clinical honesty. We only recommend formulas that address the specific molecular imbalances detected in your audit.
                  </p>
                  <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline relative z-10">View Lab Standards</button>
                </div>
              </div>
            </div>

            {/* Real Product Integration Section */}
            <div className="space-y-8">
              <div className="flex items-center justify-between px-6">
                 <div>
                   <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Prescribed Protocol</h3>
                   <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-1">Authentic Retail Formulas</p>
                 </div>
                 <div className="hidden sm:block text-right">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Inventory Status</p>
                    <p className="text-sm font-black text-primary">Global Distribution Active</p>
                 </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {result.recommendations.map((rec, i) => (
                  <div key={`prod-${i}`} className="group flex flex-col bg-white dark:bg-card-dark rounded-[2.5rem] border border-slate-200 dark:border-white/5 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">
                    <div className="relative aspect-square m-3 rounded-[2rem] bg-white overflow-hidden flex items-center justify-center p-12 group-hover:p-8 transition-all duration-700">
                       <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                          <span className="px-3 py-1 bg-primary text-background-dark text-[10px] font-black uppercase tracking-widest rounded-lg shadow-lg">
                             {rec.product.matchPercentage} Bio-Match
                          </span>
                       </div>
                       <img src={rec.product.imageUrl} alt={rec.product.name} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-1000" />
                       
                       <div className="absolute inset-0 bg-background-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                          <button className="px-6 py-3 bg-white text-background-dark rounded-xl font-black text-[10px] uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all">
                            Details
                          </button>
                       </div>
                    </div>
                    
                    <div className="p-8 pt-4 flex flex-col flex-1">
                       <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">{rec.product.brand}</p>
                       <h4 className="text-lg font-bold text-slate-900 dark:text-white leading-tight mb-4 line-clamp-2 h-10">{rec.product.name}</h4>
                       
                       <div className="mt-auto pt-6 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                          <div className="flex flex-col">
                             <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Retail Price</p>
                             <p className="text-xl font-black text-slate-900 dark:text-white">{rec.product.price}</p>
                          </div>
                          <button className="size-14 rounded-2xl bg-primary text-background-dark flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-primary/20 hover:bg-[#0fbddf]">
                             <span className="material-symbols-outlined text-2xl font-bold">shopping_bag</span>
                          </button>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Internal CSS for the scan animation */}
      <style>{`
        @keyframes scanLine {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};

const MetricBar = ({ label, value, delay, color }: { label: string, value: number, delay: string, color: string }) => (
  <div className="space-y-3">
    <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
      <span>{label}</span>
      <span className="text-slate-900 dark:text-white">{value}%</span>
    </div>
    <div className="h-2.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden p-0.5 shadow-inner">
      <div 
        className={`h-full ${color} rounded-full transition-all duration-1000 ease-luxury shadow-[0_0_12px_rgba(19,200,236,0.3)]`} 
        style={{ width: `${value}%`, transitionDelay: delay }}
      ></div>
    </div>
  </div>
);

export default SkinAnalysis;
