
import React, { useState } from 'react';
import { Language } from '../types';

interface AuthProps {
  onAuthComplete: () => void;
  language: Language;
  t: any;
  onNavigate: (tab: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onAuthComplete, t, onNavigate }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Add a slight delay for better UX feel
    setTimeout(() => {
      onAuthComplete();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-6 animate-in fade-in duration-1000 transition-colors py-12">
      <div className="w-full max-w-sm space-y-10">
        <div className="text-center space-y-4">
          <div className="relative inline-block group">
            <div className="absolute -inset-4 bg-indigo-600/20 rounded-[3rem] blur-2xl group-hover:bg-indigo-600/40 transition duration-1000"></div>
            <div className="relative w-20 h-20 bg-indigo-600 rounded-[2.5rem] mx-auto flex items-center justify-center text-white font-black text-3xl shadow-2xl shadow-indigo-200 dark:shadow-indigo-950/50 hover:scale-105 transition-transform cursor-pointer">
              YX
            </div>
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">YOUX</h1>
            <p className="text-slate-500 dark:text-slate-500 text-sm font-bold uppercase tracking-[0.2em]">{t.smartWay}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-[3.5rem] shadow-2xl shadow-indigo-100/50 dark:shadow-black/50 border border-slate-100 dark:border-slate-800 space-y-8 transition-all duration-500">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100">
              {isLogin ? t.login : t.signup}
            </h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest leading-none">Enter your details</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 ml-2 uppercase tracking-widest">{t.fullName}</label>
                <input 
                  type="text" 
                  placeholder="Rahul Kumar" 
                  className="w-full p-5 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-transparent focus:border-indigo-500 dark:focus:border-indigo-400 focus:bg-white dark:focus:bg-slate-900 outline-none transition-all text-sm font-bold text-slate-800 dark:text-slate-100 dark:placeholder:text-slate-700 shadow-inner"
                  required
                />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 ml-2 uppercase tracking-widest">{t.email}</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@school.com" 
                className="w-full p-5 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-transparent focus:border-indigo-500 dark:focus:border-indigo-400 focus:bg-white dark:focus:bg-slate-900 outline-none transition-all text-sm font-bold text-slate-800 dark:text-slate-100 dark:placeholder:text-slate-700 shadow-inner"
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-2 mr-1">
                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{t.password}</label>
                {isLogin && <button type="button" className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Forgot?</button>}
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full p-5 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-transparent focus:border-indigo-500 dark:focus:border-indigo-400 focus:bg-white dark:focus:bg-slate-900 outline-none transition-all text-sm font-bold text-slate-800 dark:text-slate-100 dark:placeholder:text-slate-700 shadow-inner"
                required
              />
            </div>
            
            <button 
              type="submit" 
              disabled={isLoading}
              className={`group relative w-full py-5 bg-indigo-600 text-white rounded-3xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-indigo-200 dark:shadow-none active:scale-[0.98] transition-all overflow-hidden ${isLoading ? 'opacity-90' : 'hover:scale-[1.02]'}`}
            >
              <span className={`transition-all duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
                {isLogin ? t.login : t.signup}
              </span>
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin"></div>
                </div>
              )}
            </button>
          </form>

          <div className="text-center pt-2">
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest hover:text-indigo-600 transition-colors"
            >
              {isLogin ? "New to YOUX? Create Account" : "Already have account? Sign In"}
            </button>
          </div>
        </div>

        <div className="text-center space-y-6">
          <div className="flex flex-col items-center space-y-2">
            <p className="text-slate-400 dark:text-slate-600 text-[9px] font-bold uppercase tracking-widest leading-relaxed">
              By joining, you agree to our <br/>
              <button onClick={() => onNavigate('terms')} className="text-indigo-600 dark:text-indigo-400 font-black hover:underline">{t.terms}</button> & <button onClick={() => onNavigate('privacy')} className="text-indigo-600 dark:text-indigo-400 font-black hover:underline">{t.privacy}</button>
            </p>
          </div>
          
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col items-center space-y-3">
             <div className="flex items-center space-x-3">
               <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
               <p className="text-[10px] text-slate-400 dark:text-slate-600 font-black uppercase tracking-[0.2em]">{t.createdBy}</p>
               <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
             </div>
             <a href="https://instagram.com/chatxapp" target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 bg-indigo-50 dark:bg-indigo-950/20 px-4 py-2 rounded-xl transition-all hover:scale-105 active:scale-95 group">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-indigo-600 dark:text-indigo-400"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-widest">chatxapp</span>
             </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
