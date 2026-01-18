
import React from 'react';
import { Language } from '../types';

interface SettingsProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  language: Language;
  onToggleLanguage: () => void;
  onNavigate: (tab: string) => void;
  t: any;
}

const Settings: React.FC<SettingsProps> = ({ isDarkMode, onToggleDarkMode, language, onToggleLanguage, onNavigate, t }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center text-4xl text-white font-bold shadow-xl shadow-indigo-100 dark:shadow-indigo-950/50">
                S
            </div>
            <button className="absolute -bottom-2 -right-2 bg-white dark:bg-slate-800 p-2 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 text-indigo-600 dark:text-indigo-400 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            </button>
        </div>
        <div className="text-center">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 transition-colors">Student Name</h2>
            <p className="text-sm text-slate-400 dark:text-slate-500">Class 10 | CBSE</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-1">{t.preferences}</h3>
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
            {/* Dark Mode */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 transition-colors">
                        {isDarkMode ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364-.707.707M6.343 17.657l-.707.707m12.728 0-.707-.707M6.343 6.343l-.707-.707"/><circle cx="12" cy="12" r="4"/></svg>
                        )}
                    </div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors">{t.darkMode}</span>
                </div>
                <button 
                  onClick={onToggleDarkMode}
                  className={`w-12 h-6 rounded-full relative transition-colors duration-300 p-1 ${isDarkMode ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                >
                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
                </button>
            </div>
            {/* Language Selection */}
            <div 
              onClick={onToggleLanguage}
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 font-bold text-xs transition-colors uppercase">{language}</div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 transition-colors">{t.language}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{language === 'en' ? 'English' : 'Hindi'}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
                </div>
            </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-1">{t.account}</h3>
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors">
            <button className="w-full flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-left transition-colors">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.changePass}</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-300 dark:text-slate-600"><path d="m9 18 6-6-6-6"/></svg>
            </button>
            <button 
                onClick={() => onNavigate('terms')}
                className="w-full flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-left transition-colors">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.terms}</span>
                </div>
            </button>
            <button 
                onClick={() => onNavigate('privacy')}
                className="w-full flex items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-left transition-colors">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-400 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{t.privacy}</span>
                </div>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-red-50 dark:hover:bg-red-950/20 text-left group transition-colors">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-50 dark:bg-red-950/30 rounded-lg flex items-center justify-center text-red-500 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg></div>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">{t.deleteAcc}</span>
                </div>
            </button>
        </div>
      </div>

      <button className="w-full py-4 bg-slate-800 dark:bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-slate-200 dark:shadow-indigo-950/50 active:scale-95 transition-all">
        {t.logout}
      </button>
      
      <div className="text-center space-y-2">
        <p className="text-[10px] text-slate-400 dark:text-slate-600 font-bold uppercase tracking-widest">{t.createdBy}</p>
        <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold">{t.instagram}</p>
        <p className="text-[10px] text-slate-400 dark:text-slate-600 font-medium">{t.footer}</p>
      </div>
    </div>
  );
};

export default Settings;
