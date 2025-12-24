
import React, { useState } from 'react';

interface Product {
  id: number;
  brand: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  match: string;
  category: string;
  concern: string;
  img: string;
  tags: string[];
  description: string;
  colorTheme: string;
}

const PRODUCTS: Product[] = [
  { 
    id: 1, 
    brand: 'SkinCeuticals', 
    name: 'C E Ferulic with 15% L-Ascorbic Acid', 
    price: 182.00, 
    rating: 4.9, 
    reviews: 2450,
    match: '99%', 
    category: 'Antioxidant Serum',
    concern: 'Photo-damage',
    img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    tags: ['Gold Standard', 'Neural Match'],
    description: 'A synergistic antioxidant combination of 15% pure vitamin C, 1% vitamin E, and 0.5% ferulic acid.',
    colorTheme: 'from-amber-500/10 to-transparent'
  },
  { 
    id: 2, 
    brand: 'La Roche-Posay', 
    name: 'Hyalu B5 Pure Hyaluronic Acid Serum', 
    price: 39.99, 
    rating: 4.8, 
    reviews: 1240,
    match: '96%', 
    category: 'Hydration Booster',
    concern: 'Fine Lines',
    img: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=800',
    tags: ['Sensitive Skin', 'Hydration'],
    description: 'Dermatologist-tested anti-aging serum with pure hyaluronic acid, madecassoside and vitamin B5.',
    colorTheme: 'from-blue-500/10 to-transparent'
  },
  { 
    id: 3, 
    brand: 'CeraVe', 
    name: 'Moisturizing Cream with Ceramides', 
    price: 19.49, 
    rating: 4.7, 
    reviews: 8900,
    match: '94%', 
    category: 'Barrier Repair',
    concern: 'Dryness',
    img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800',
    tags: ['Clinical Staple', 'Essential'],
    description: 'Developed with dermatologists, this non-greasy cream provides 24-hour hydration with 3 essential ceramides.',
    colorTheme: 'from-emerald-500/10 to-transparent'
  },
  { 
    id: 4, 
    brand: 'The Ordinary', 
    name: 'Retinol 0.5% in Squalane', 
    price: 9.80, 
    rating: 4.6, 
    reviews: 3500,
    match: '92%', 
    category: 'Retinoid Protocol',
    concern: 'Texture',
    img: 'https://images.unsplash.com/photo-1631730359585-38a4935ccbb2?auto=format&fit=crop&q=80&w=800',
    tags: ['Pure Actives', 'Budget-Friendly'],
    description: 'Highly-stable, water-free solution of 0.5% pure Retinol to reduce the look of aging.',
    colorTheme: 'from-purple-500/10 to-transparent'
  },
  { 
    id: 5, 
    brand: 'EltaMD', 
    name: 'UV Clear Broad-Spectrum SPF 46', 
    price: 43.00, 
    rating: 4.9, 
    reviews: 5200,
    match: '98%', 
    category: 'Photo-Protection',
    concern: 'Hyperpigmentation',
    img: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=800',
    tags: ['Derm Recommended', 'Non-Comedogenic'],
    description: 'Oil-free zinc oxide sunscreen that calms and protects acne-prone and sensitive skin.',
    colorTheme: 'from-yellow-500/10 to-transparent'
  },
  { 
    id: 6, 
    brand: 'Drunk Elephant', 
    name: 'Protini Polypeptide Cream', 
    price: 68.00, 
    rating: 4.5, 
    reviews: 2100,
    match: '91%', 
    category: 'Peptide Support',
    concern: 'Loss of Firmness',
    img: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=800',
    tags: ['Biocompatible', 'Vegan'],
    description: 'Breakthrough protein moisturizer that combines signal peptides and growth factors for visible firming.',
    colorTheme: 'from-slate-500/10 to-transparent'
  },
];

const Catalog: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeFilters, setActiveFilters] = useState<string[]>(['Neural Match', 'Combination Skin']);

  const removeFilter = (filter: string) => {
    setActiveFilters(prev => prev.filter(f => f !== filter));
  };

  return (
    <div className="flex-1 flex flex-col items-center font-display animate-in fade-in duration-700 pb-24">
      <div className="w-full max-w-[1400px] space-y-16 px-4">
        
        {/* 1. SECTION: PRODUCTS YOU NEED (Prescribed Hero) */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
                 <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
                 <span className="text-[10px] font-black text-primary uppercase tracking-widest">Neural Diagnostic Active</span>
              </div>
              <h1 className="text-white tracking-tight text-4xl lg:text-5xl font-black leading-tight">Products You Need</h1>
              <p className="text-slate-400 max-w-2xl text-lg font-medium">Based on your recent Dermal Scan <span className="text-white font-bold">#PX-9284</span>, our AI suggests these priority formulas from verified laboratory sources.</p>
            </div>
            <button className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs font-black uppercase tracking-widest text-white hover:bg-white/10 transition-all">
              <span className="material-symbols-outlined text-lg">description</span>
              Full Prescription Report
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.slice(0, 3).map((product) => (
              <div key={`priority-${product.id}`} className="group relative bg-card-dark rounded-[2.5rem] p-1 border border-primary/20 hover:border-primary transition-all duration-500 shadow-2xl shadow-primary/5">
                <div className="bg-background-dark/50 rounded-[2.4rem] p-8 space-y-6 overflow-hidden relative">
                  {/* Decorative Glow */}
                  <div className={`absolute top-0 right-0 size-48 blur-3xl opacity-20 pointer-events-none bg-gradient-to-br ${product.colorTheme}`}></div>
                  
                  <div className="flex justify-between items-start relative z-10">
                    <div className="size-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary border border-primary/20">
                      <span className="material-symbols-outlined text-3xl">verified</span>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Bio-Match Score</p>
                      <p className="text-2xl font-black text-white">{product.match}</p>
                    </div>
                  </div>

                  <div className="aspect-square bg-white rounded-3xl p-10 flex items-center justify-center relative z-10 overflow-hidden group-hover:shadow-2xl transition-all duration-500 shadow-xl border border-white/5">
                    <img src={product.img} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700" alt={product.name} />
                  </div>

                  <div className="space-y-4 relative z-10">
                    <div>
                      <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">{product.brand}</p>
                      <h4 className="text-xl font-bold text-white leading-tight h-14 line-clamp-2">{product.name}</h4>
                    </div>
                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className="w-full py-4 bg-primary text-background-dark rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-primary/10 hover:scale-[1.02] active:scale-95 transition-all"
                    >
                      Add to Protocol
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Full Catalog Header & Advanced Filters */}
        <section className="space-y-10 pt-16 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight">Clinical Catalog</h2>
              <p className="text-slate-400 mt-2 text-sm font-medium">Explore our complete library of authenticated clinical-grade skincare solutions.</p>
            </div>
            <div className="text-right">
               <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Global Inventory</p>
               <p className="text-2xl font-black text-white">425 <span className="text-sm text-slate-600 font-medium">Formulas</span></p>
            </div>
          </div>

          {/* Advanced Filter Bar (Sticky) */}
          <div className="sticky top-4 z-40 bg-card-dark/80 backdrop-blur-xl border border-white/10 rounded-[2rem] p-3 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto">
              {['Category', 'Skin Type', 'Concerns', 'Price Range', 'Lab Series'].map((label, idx) => (
                <button key={label} className={`px-5 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${idx === 1 ? 'bg-primary text-background-dark' : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}`}>
                  {label}
                  <span className="material-symbols-outlined text-sm ml-2">expand_more</span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
               <div className="relative flex-1 md:w-64">
                 <input type="text" placeholder="Search brands or ingredients..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-xs text-white placeholder-slate-600 focus:ring-1 focus:ring-primary focus:border-primary outline-none" />
                 <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 text-lg">search</span>
               </div>
               <button className="size-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                  <span className="material-symbols-outlined">tune</span>
               </button>
            </div>
          </div>

          {/* Active Filter Chips */}
          <div className="flex flex-wrap items-center gap-3 px-2">
             <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest mr-2">Applied:</span>
             {activeFilters.map(filter => (
               <div key={filter} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:border-primary/30 transition-all group">
                  <span className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter">{filter}</span>
                  <button onClick={() => removeFilter(filter)} className="text-slate-600 group-hover:text-red-400 transition-colors">
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
               </div>
             ))}
             <button className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">Clear All</button>
          </div>
        </section>

        {/* 3. Main Product Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className="group flex flex-col bg-white dark:bg-card-dark rounded-[2.5rem] border border-slate-200 dark:border-white/5 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2"
            >
              {/* Image Area */}
              <div className="relative aspect-square m-3 rounded-[2rem] bg-slate-50 dark:bg-white overflow-hidden flex items-center justify-center p-12">
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                  {product.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-900/90 text-white text-[9px] font-black uppercase tracking-widest rounded-lg shadow-lg border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="absolute top-4 right-4 z-10">
                  <button className="size-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-lg">favorite</span>
                  </button>
                </div>

                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-1000" 
                />
                
                <div className="absolute inset-x-4 bottom-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm">shopping_bag</span>
                    Secure Order
                  </button>
                </div>
              </div>

              {/* Info Area */}
              <div className="p-8 pt-4 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{product.brand}</p>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-yellow-500 text-xs fill-1">star</span>
                    <span className="text-[10px] font-black text-slate-900 dark:text-white">{product.rating}</span>
                    <span className="text-[10px] font-medium text-slate-500">({product.reviews})</span>
                  </div>
                </div>
                
                <h4 className="text-xl font-bold text-slate-900 dark:text-white leading-tight mb-4 group-hover:text-primary transition-colors cursor-pointer h-12 line-clamp-2">
                  {product.name}
                </h4>
                
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-2 mb-6 leading-relaxed">
                  {product.description}
                </p>

                <div className="mt-auto pt-6 border-t border-slate-100 dark:border-white/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Clinic Pricing</p>
                    <p className="text-2xl font-black text-slate-900 dark:text-white">${product.price.toFixed(2)}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="size-12 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-background-dark transition-all"
                  >
                    <span className="material-symbols-outlined">visibility</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* 4. Pagination / Load More */}
        <section className="flex flex-col items-center py-10 space-y-6">
           <button className="px-16 py-5 rounded-2xl border-2 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-black text-[10px] uppercase tracking-[0.3em] hover:bg-white dark:hover:bg-white/5 hover:border-primary transition-all shadow-xl">
             Sequence More Formulas
           </button>
        </section>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-background-dark/90 backdrop-blur-xl" onClick={() => setSelectedProduct(null)}></div>
           <div className="relative glass-panel w-full max-w-5xl rounded-[3.5rem] overflow-hidden flex flex-col md:flex-row shadow-2xl border border-white/10">
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-8 right-8 size-12 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-primary hover:text-background-dark transition-all z-20"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              
              <div className="md:w-1/2 bg-white p-12 lg:p-20 flex items-center justify-center relative">
                 <img src={selectedProduct.img} className="w-full h-full object-contain mix-blend-multiply" alt={selectedProduct.name} />
              </div>
              
              <div className="md:w-1/2 p-12 lg:p-20 space-y-8 flex flex-col justify-center">
                 <div className="space-y-2">
                   <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{selectedProduct.brand}</p>
                   <h2 className="text-4xl font-black text-white tracking-tight leading-tight">{selectedProduct.name}</h2>
                 </div>
                 
                 <div className="flex items-center gap-6">
                    <div className="text-3xl font-black text-white">${selectedProduct.price.toFixed(2)}</div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-secondary/10 text-secondary rounded-lg text-[10px] font-black uppercase tracking-widest">
                       {selectedProduct.match} Bio-Match
                    </div>
                 </div>
                 
                 <p className="text-lg text-slate-400 font-medium leading-relaxed">
                   {selectedProduct.description} Authenticated and lab-tested formula. This specific product is prioritized by our neural engine for its ability to stabilize {selectedProduct.concern.toLowerCase()} conditions without compromising barrier integrity.
                 </p>
                 
                 <div className="space-y-4 pt-4">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Clinical Attributes</p>
                    <div className="flex flex-wrap gap-3">
                       {['Dermatologist-Tested', 'Non-Comedogenic', 'Phthalate-Free', 'Fragrance-Free'].map(v => (
                         <span key={v} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-slate-300">{v}</span>
                       ))}
                    </div>
                 </div>
                 
                 <div className="pt-8 flex gap-4">
                    <button className="flex-1 py-5 bg-primary text-background-dark rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 transition-all">
                       Initialize Checkout
                    </button>
                    <button className="size-16 rounded-2xl border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-all">
                       <span className="material-symbols-outlined">bookmark</span>
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Catalog;
