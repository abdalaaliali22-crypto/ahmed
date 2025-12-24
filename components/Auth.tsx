
import React, { useState } from 'react';

interface AuthProps {
  onLogin: (userData: { email: string; name: string; picture: string }) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const handleGoogleSignIn = async () => {
    if (!privacyAccepted) return;

    setIsAuthenticating(true);
    // Simulated Google OAuth 2.0 handshake delay
    await new Promise(r => setTimeout(r, 1800));
    
    onLogin({
      email: 'alex.vance@gmail.com',
      name: 'Alex Vance',
      picture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=AlexVance'
    });
    setIsAuthenticating(false);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center px-8 bg-background-dark font-body selection:bg-primary/30">
      {/* High-Fidelity Ambient Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/5 rounded-full blur-[160px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/5 rounded-full blur-[140px] animate-pulse [animation-delay:3s]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(19,200,236,0.03)_0%,transparent_70%)]"></div>
      </div>

      <div className="relative z-10 w-full max-w-[580px] space-y-16 animate-in fade-in slide-in-from-bottom-12 duration-1000">
        {/* Brand Identity */}
        <div className="text-center space-y-8">
          <div className="inline-flex p-5 rounded-[2.5rem] bg-gradient-to-br from-primary to-secondary shadow-[0_30px_60px_-15px_rgba(19,200,236,0.4)] group hover:scale-110 transition-transform duration-700">
            <span className="material-symbols-outlined text-background-dark text-5xl font-black group-hover:rotate-12 transition-transform">spa</span>
          </div>
          <div className="space-y-4">
            <h1 className="text-6xl font-black text-white tracking-tighter uppercase leading-none">Glow AI</h1>
            <p className="text-slate-500 text-xl font-medium tracking-[0.3em] uppercase opacity-60">Master Laboratory Console</p>
          </div>
        </div>

        {/* Auth Gate Card */}
        <div className="glass-panel p-16 rounded-[4rem] border border-white/5 shadow-[0_80px_160px_-40px_rgba(0,0,0,0.7)] space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-black text-white tracking-tight">Identity Verification</h2>
            <p className="text-slate-500 text-lg leading-relaxed max-w-sm mx-auto">
              Access to the Dermal Scanning environment requires a secure Google workspace session.
            </p>
          </div>

          <div className="space-y-10">
            {/* Privacy Checkpoint */}
            <div 
              onClick={() => setPrivacyAccepted(!privacyAccepted)}
              className={`group flex items-start gap-6 p-6 rounded-[2rem] border transition-all duration-500 cursor-pointer
                ${privacyAccepted ? 'bg-primary/5 border-primary/20' : 'bg-white/5 border-white/5 hover:border-white/10'}`}
            >
              <div className="relative flex items-center shrink-0 mt-1">
                <div className={`size-7 rounded-xl border-2 transition-all flex items-center justify-center
                  ${privacyAccepted ? 'bg-primary border-primary shadow-[0_0_15px_rgba(19,200,236,0.5)]' : 'border-slate-700 bg-transparent group-hover:border-slate-500'}`}>
                  {privacyAccepted && <span className="material-symbols-outlined text-background-dark text-lg font-black">check</span>}
                </div>
              </div>
              <div className="space-y-1.5">
                <p className={`text-sm font-black uppercase tracking-widest transition-colors ${privacyAccepted ? 'text-primary' : 'text-slate-400'}`}>
                  Agreement Required
                </p>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  I consent to the <span className="text-white hover:underline cursor-help">Global Data Privacy Standards</span> and the encrypted processing of dermal biometric markers for clinical analysis.
                </p>
              </div>
            </div>

            {/* Exclusive Login Action */}
            <button 
              onClick={handleGoogleSignIn}
              disabled={!privacyAccepted || isAuthenticating}
              className={`relative w-full h-20 rounded-[2.25rem] font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-5 overflow-hidden
                ${privacyAccepted && !isAuthenticating 
                  ? 'bg-white text-background-dark shadow-[0_25px_50px_-12px_rgba(255,255,255,0.2)] hover:scale-[1.03] active:scale-95' 
                  : 'bg-slate-800 text-slate-600 cursor-not-allowed grayscale'}`}
            >
              {isAuthenticating ? (
                <div className="flex items-center gap-4">
                  <div className="size-5 border-3 border-background-dark/20 border-t-background-dark rounded-full animate-spin"></div>
                  <span>Syncing Workspace...</span>
                </div>
              ) : (
                <>
                  <div className="size-8 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-full h-full">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                  </div>
                  <span>Secure Google Entrance</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Security Footer */}
        <div className="flex flex-col items-center gap-4 text-center opacity-40">
           <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-sm">lock</span>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">End-to-End Encryption Enabled</p>
           </div>
           <p className="text-[9px] font-medium text-slate-600 max-w-xs leading-relaxed">
             Glow AI enforces strict OAuth 2.0 standards. Your molecular data is never stored without explicit session-based authorization.
           </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
