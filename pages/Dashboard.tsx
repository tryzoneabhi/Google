
import React from 'react';
import { MOCK_HISTORY } from '../constants';

interface DashboardProps {
  t: any;
}

const Dashboard: React.FC<DashboardProps> = ({ t }) => {
  const completionPercentage = 68;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-700 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 transition-colors leading-tight">{t.hiStudent}</h2>
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-1">Ready for today's goals?</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-3 rounded-[1.5rem] shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 flex items-center space-x-3 transition-all hover:scale-105">
            <div className="w-10 h-10 bg-orange-50 dark:bg-orange-950/40 rounded-xl flex items-center justify-center text-xl">🔥</div>
            <div className="text-xs">
                <p className="text-slate-400 dark:text-slate-500 font-bold uppercase tracking-tighter">{t.streak}</p>
                <p className="font-black text-orange-600 dark:text-orange-400 text-base leading-none">12 Days</p>
            </div>
        </div>
      </div>

      {/* Monthly Goal Progress Bar */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 space-y-4">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <h3 className="font-black text-slate-800 dark:text-slate-100 uppercase text-xs tracking-widest">Monthly Goal</h3>
            <p className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{completionPercentage}% <span className="text-sm font-bold text-slate-400">Achieved</span></p>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">18/25 Chapters</span>
          </div>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-4 rounded-full overflow-hidden p-1">
          <div 
            className="bg-indigo-600 h-full rounded-full shadow-lg shadow-indigo-200 dark:shadow-none transition-all duration-1000 ease-out animate-in fade-in"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Progress Section - Stats grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-indigo-600 p-6 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-200 dark:shadow-none transition-transform hover:scale-[1.02]">
            <div className="flex items-center space-x-2 mb-3">
                <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                </div>
                <span className="text-[10px] uppercase font-black tracking-widest opacity-80">{t.chapters}</span>
            </div>
            <p className="text-4xl font-black">24</p>
            <p className="text-[10px] mt-2 opacity-70 font-bold uppercase tracking-tight">{t.completed}</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm transition-transform hover:scale-[1.02]">
            <div className="flex items-center space-x-2 mb-3 text-rose-500">
                <div className="w-8 h-8 bg-rose-50 dark:bg-rose-950/40 rounded-xl flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                </div>
                <span className="text-[10px] uppercase font-black tracking-widest">{t.favorite}</span>
            </div>
            <p className="text-4xl font-black text-slate-800 dark:text-slate-100 transition-colors">8</p>
            <p className="text-[10px] mt-2 text-slate-400 dark:text-slate-500 font-bold uppercase tracking-tight">{t.saved}</p>
        </div>
      </div>

      {/* Search History */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
            <h3 className="font-black text-slate-800 dark:text-slate-300 text-sm uppercase tracking-wider">{t.recentStudy}</h3>
            <button className="text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:underline active:scale-95 transition-all">{t.clearAll}</button>
        </div>
        
        <div className="space-y-4">
          {MOCK_HISTORY.length > 0 ? MOCK_HISTORY.map((item, i) => (
            <div 
              key={item.id} 
              className="bg-white dark:bg-slate-900 p-5 rounded-[2rem] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between hover:border-indigo-300 dark:hover:border-indigo-800 transition-all group cursor-pointer active:scale-[0.98] animate-in fade-in slide-in-from-right-4"
              style={{ animationDelay: `${i * 100}ms` }}
            >
               <div className="flex items-center space-x-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                    item.subject === 'Science' ? 'bg-blue-50 dark:bg-blue-900/20' : item.subject === 'Maths' ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-orange-50 dark:bg-orange-900/20'
                  }`}>
                    {item.subject === 'Science' ? '🧪' : item.subject === 'Maths' ? '📐' : '🌍'}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 dark:text-slate-100 text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-tight">{item.topic}</h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-1">Class {item.grade} • {item.date}</p>
                  </div>
               </div>
               <div className="flex space-x-2">
                  <button className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                  </button>
               </div>
            </div>
          )) : (
            <div className="bg-white dark:bg-slate-900 rounded-[3rem] p-12 flex flex-col items-center justify-center text-center space-y-5 border-2 border-dashed border-slate-100 dark:border-slate-800 transition-colors">
              <div className="w-24 h-24 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-5xl shadow-inner">🔍</div>
              <div>
                  <p className="font-black text-xl text-slate-800 dark:text-slate-100">{t.noHistory}</p>
                  <p className="text-sm text-slate-400 dark:text-slate-500 font-medium mt-1">Start studying to see your progress here!</p>
              </div>
              <button className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 dark:shadow-none active:scale-95 transition-all">Search Now</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
