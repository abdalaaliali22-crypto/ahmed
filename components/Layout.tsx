
import React, { useState, useEffect, useRef } from 'react';
import { ViewState, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  activeView: ViewState;
  onViewChange: (view: ViewState) => void;
  onLogout: () => void;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'warning' | 'success';
  read: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, user, activeView, onViewChange, onLogout }) => {
  const [isDark, setIsDark] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Protocol Trigger',
      message: 'Alex, your PM cellular restoration cycle begins now.',
      time: 'Just now',
      type: 'info',
      read: false,
    },
    {
      id: '2',
      title: 'Lab Verified',
      message: 'New Bio-Match formula identified: Vitamin B3 Booster.',
      time: '4 hours ago',
      type: 'success',
      read: false,
    }
  ]);

  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { id: 'dashboard' as const, label: 'Analytics', icon: 'dashboard' },
    { id: 'analysis' as const, label: 'Skin Scan', icon: 'center_focus_strong' },
    { id: 'catalog' as const, label: 'Shop Lab', icon: 'storefront' },
    { id: 'ingredients' as const, label: 'Ingredient Check', icon: 'biotech' },
    { id: 'regimen' as const, label: 'My Regimen', icon: 'spa' },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex h-screen bg-[#F9FAFB] dark:bg-background-dark overflow-hidden font-body transition-colors duration-700">
      {/* Desktop Sidebar - Luxury Breathable Design */}
      <aside className="hidden lg:flex w-[340px] flex-col bg-white dark:bg-card-dark border-r border-slate-200 dark:border-white/5 h-full transition-all shrink-0">
        <div className="p-16 flex items-center gap-6">
          <div className="size-14 bg-primary rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-primary/30 group cursor-pointer hover:rotate-12 transition-transform duration-500">
            <span className="material-symbols-outlined text-background-dark font-black text-3xl">spa</span>
          </div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-none">Glow AI</h2>
        </div>

        <nav className="flex-1 px-10 space-y-4 overflow-y-auto no-scrollbar">
          <div className="mb-8">
             <p className="px-6 text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mb-8 opacity-50">Main Laboratory</p>
             {navItems.map((item) => (
               <button
                 key={item.id}
                 onClick={() => onViewChange(item.id)}
                 className={`w-full flex items-center gap-6 px-6 py-6 rounded-[1.75rem] font-bold transition-all duration-500 group relative ${
                   activeView === item.id 
                     ? 'bg-primary/10 text-primary shadow-inner' 
                     : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5'
                 }`}
               >
                 {activeView === item.id && (
                   <div className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-1.5 h-8 bg-primary rounded-full shadow-[0_0_15px_#13c8ec]"></div>
                 )}
                 <span className={`material-symbols-outlined transition-transform group-hover:scale-110 text-2xl ${activeView === item.id ? 'fill-1' : ''}`}>
                   {item.icon}
                 </span>
                 <span className="text-[15px] tracking-tight">{item.label}</span>
               </button>
             ))}
          </div>
          
          <div className="pt-12 mt-12 border-t border-slate-200 dark:border-white/5">
            <p className="px-6 text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mb-8 opacity-50">Secure Profile</p>
            <button 
              onClick={() => onViewChange('profile')}
              className={`w-full flex items-center gap-6 px-6 py-6 rounded-[1.75rem] font-bold transition-all group ${
                activeView === 'profile' ? 'bg-primary/10 text-primary' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5'
              }`}
            >
              <span className={`material-symbols-outlined transition-transform group-hover:scale-110 text-2xl ${activeView === 'profile' ? 'fill-1' : ''}`}>account_circle</span>
              <span className="text-[15px] tracking-tight">Identity Center</span>
            </button>
          </div>
        </nav>

        <div className="p-12">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-4 py-6 rounded-[1.75rem] border border-slate-200 dark:border-white/10 text-slate-400 hover:text-red-500 hover:border-red-500/30 hover:bg-red-500/5 transition-all font-black text-[11px] uppercase tracking-[0.3em]"
          >
            <span className="material-symbols-outlined text-xl">logout</span>
            Terminate Session
          </button>
        </div>
      </aside>

      {/* Main Framework Area */}
      <main className="flex-1 relative flex flex-col h-full overflow-hidden">
        {/* Superior Header */}
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-background-dark/95 backdrop-blur-3xl px-16 py-8 flex justify-between items-center border-b border-slate-200 dark:border-white/5">
          <div className="lg:hidden flex items-center gap-5">
             <span className="material-symbols-outlined text-primary text-4xl font-black">spa</span>
             <h1 className="font-black text-2xl text-slate-900 dark:text-white uppercase tracking-tighter">Glow AI</h1>
          </div>
          
          <div className="hidden lg:flex items-center gap-5 bg-slate-100 dark:bg-white/5 px-8 py-4 rounded-[1.5rem] border border-slate-200 dark:border-white/10 w-[500px] transition-all group focus-within:w-[600px] focus-within:ring-2 focus-within:ring-primary/20">
            <span className="material-symbols-outlined text-slate-400 text-2xl">search</span>
            <input 
              type="text" 
              placeholder="Query molecular database, brand protocols, or symptoms..." 
              className="bg-transparent border-none text-sm focus:ring-0 text-slate-900 dark:text-white placeholder-slate-500 w-full font-bold"
            />
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4">
               <button 
                 onClick={() => setIsDark(!isDark)}
                 className="p-4 rounded-2xl border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/10 transition-all shadow-sm"
               >
                 <span className="material-symbols-outlined text-2xl">
                   {isDark ? 'light_mode' : 'dark_mode'}
                 </span>
               </button>

               <div className="relative" ref={notificationRef}>
                 <button 
                   onClick={() => setShowNotifications(!showNotifications)}
                   className={`p-4 rounded-2xl border transition-all group ${
                     showNotifications 
                       ? 'bg-primary/20 border-primary text-primary' 
                       : 'bg-white dark:bg-white/5 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/10'
                   }`}
                 >
                   {unreadCount > 0 && (
                     <span className="absolute top-3.5 right-4 size-2.5 bg-primary rounded-full animate-pulse border-2 border-background-dark"></span>
                   )}
                   <span className="material-symbols-outlined text-2xl transition-colors">notifications</span>
                 </button>

                 {showNotifications && (
                   <div className="absolute right-0 mt-8 w-[440px] glass-panel rounded-[3rem] border border-slate-200 dark:border-white/10 shadow-[0_60px_120px_-30px_rgba(0,0,0,0.6)] z-50 overflow-hidden animate-in fade-in zoom-in duration-500">
                     <div className="p-10 border-b border-slate-200 dark:border-white/5 flex items-center justify-between bg-white/5">
                       <h3 className="font-black text-xl text-slate-900 dark:text-white tracking-tight">Diagnostic Feed</h3>
                       <button className="text-[11px] font-black uppercase tracking-[0.3em] text-primary hover:underline">Flush Buffer</button>
                     </div>
                     <div className="max-h-[550px] overflow-y-auto no-scrollbar">
                       {notifications.map((n) => (
                         <div key={n.id} className="p-10 flex gap-6 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer border-b border-slate-200 dark:border-white/5 last:border-0">
                           <div className={`size-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${
                             n.type === 'info' ? 'bg-blue-500/10 text-blue-500' :
                             n.type === 'warning' ? 'bg-amber-500/10 text-amber-500' :
                             'bg-green-500/10 text-green-500'
                           }`}>
                             <span className="material-symbols-outlined text-2xl font-bold">{n.type === 'info' ? 'info' : n.type === 'warning' ? 'warning' : 'check_circle'}</span>
                           </div>
                           <div className="space-y-2 flex-1">
                             <p className="text-base font-black text-slate-900 dark:text-white tracking-tight">{n.title}</p>
                             <p className="text-sm text-slate-500 leading-relaxed font-medium">{n.message}</p>
                             <p className="text-[10px] font-black uppercase text-slate-400 mt-4 tracking-[0.2em]">{n.time}</p>
                           </div>
                         </div>
                       ))}
                     </div>
                   </div>
                 )}
               </div>
            </div>
            
            <div className="h-12 w-px bg-slate-200 dark:bg-white/10 mx-2"></div>

            {/* Google Profile Badge */}
            <button 
              onClick={() => onViewChange('profile')}
              className="flex items-center gap-5 p-1.5 pr-8 rounded-[1.75rem] border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-all group"
            >
               <div className="size-12 rounded-[1rem] overflow-hidden group-hover:scale-110 transition-transform shadow-2xl border-2 border-white/10">
                 <img src={user.picture} alt={user.name} className="w-full h-full object-cover" />
               </div>
               <div className="hidden xl:block text-left">
                  <p className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-widest leading-none mb-1">{user.name}</p>
                  <p className="text-[10px] text-primary font-bold uppercase tracking-tighter opacity-70">Verified Google User</p>
               </div>
            </button>
          </div>
        </header>

        {/* Dynamic Content Container */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-16 lg:p-24 selection:bg-primary/20">
          <div className="max-w-[1500px] mx-auto space-y-20">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
