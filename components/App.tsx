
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

  // Simple Mock Auth handling
  useEffect(() => {
    const savedUser = localStorage.getItem('glow_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (email: string) => {
    const newUser = { email, isAuthenticated: true };
    setUser(newUser);
    localStorage.setItem('glow_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('glow_user');
  };

  if (!user) {
    return (
      <div className="min-h-screen relative bg-background-dark overflow-hidden font-display">
        {/* Background Image/Texture for Visual Interest */}
        <div className="absolute inset-0 z-0">
          <img 
            alt="Background texture" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay" 
            src="https://picsum.photos/seed/skincare/1920/1080" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-background-dark/80"></div>
        </div>
        <Auth onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <Layout activeView={view} onViewChange={setView} onLogout={handleLogout}>
      {view === 'dashboard' && <Dashboard />}
      {view === 'analysis' && <SkinAnalysis />}
      {view === 'ingredients' && <IngredientChecker />}
      {view === 'regimen' && <Regimen />}
      {view === 'catalog' && <Catalog />}
      {view === 'profile' && <Profile />}
    </Layout>
  );
};

export default App;
