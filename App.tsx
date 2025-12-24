
import React, { useState, useEffect } from 'react';
import { User, ViewState } from './types';
import Layout from './components/Layout';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import SkinAnalysis from './components/SkinAnalysis';
import IngredientChecker from './components/IngredientChecker';
import Regimen from './components/Regimen';
import Catalog from './components/Catalog';
import Profile from './components/Profile';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<ViewState>('dashboard');
  const [isInitializing, setIsInitializing] = useState(true);

  // Secure session restoration
  useEffect(() => {
    const session = localStorage.getItem('glow_session_v3');
    if (session) {
      try {
        const parsed = JSON.parse(session);
        // Ensure strictly authenticated status
        if (parsed.isAuthenticated) {
          setUser(parsed);
        }
      } catch (e) {
        localStorage.removeItem('glow_session_v3');
      }
    }
    setIsInitializing(false);
  }, []);

  const handleLogin = (userData: { email: string; name: string; picture: string }) => {
    const newUser: User = { 
      ...userData,
      isAuthenticated: true 
    };
    setUser(newUser);
    localStorage.setItem('glow_session_v3', JSON.stringify(newUser));
    setView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('glow_session_v3');
    setView('dashboard');
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-background-dark flex items-center justify-center">
        <div className="size-16 border-4 border-white/5 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  // Mandatory Authentication Gate: No User = No Access
  if (!user) {
    return (
      <div className="min-h-screen relative bg-background-dark overflow-hidden selection:bg-primary/30">
        <Auth onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <Layout 
      user={user} 
      activeView={view} 
      onViewChange={setView} 
      onLogout={handleLogout}
    >
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 ease-luxury">
        {view === 'dashboard' && <Dashboard />}
        {view === 'analysis' && <SkinAnalysis />}
        {view === 'ingredients' && <IngredientChecker />}
        {view === 'regimen' && <Regimen />}
        {view === 'catalog' && <Catalog />}
        {view === 'profile' && <Profile />}
      </div>
    </Layout>
  );
};

export default App;
