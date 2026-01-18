
import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { Grade, Subject, SearchResult, ExplanationData } from '../types';

interface ResultsProps {
  grade: Grade;
  subject: Subject;
  query: string;
  onBack: () => void;
  t: any;
}

const Skeleton: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`skeleton rounded-2xl ${className}`}></div>
);

const Results: React.FC<ResultsProps> = ({ grade, subject, query, onBack, t }) => {
  const [loading, setLoading] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<SearchResult | null>(null);
  const [activeTab, setActiveTab] = useState<'simple' | 'examples' | 'tips' | 'mistakes'>('simple');
  const [error, setError] = useState<string | null>(null);

  const steps = [
    "Topic ko analyse kar rahe hain...",
    "Finding the best study material...",
    "AI is explaining concepts in simple Hinglish...",
    "Aapke liye examples taiyar ho rahe hain...",
    "Almost done! Exam tips pack kar rahe hain..."
  ];

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setLoadingStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 800);

    const fetchAIExplanation = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `Explain the topic "${query}" for a Class ${grade} student studying ${subject}. 
                     Provide the explanation in a student-friendly Hinglish (mix of Hindi and English) tone.
                     Return the data in the following JSON format:
                     {
                       "simple": "A brief and easy to understand explanation",
                       "examples": ["example 1", "example 2", "example 3"],
                       "tips": ["exam tip 1", "exam tip 2"],
                       "mistakes": ["common mistake 1", "common mistake 2"]
                     }`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                simple: { type: Type.STRING },
                examples: { type: Type.ARRAY, items: { type: Type.STRING } },
                tips: { type: Type.ARRAY, items: { type: Type.STRING } },
                mistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ['simple', 'examples', 'tips', 'mistakes']
            }
          }
        });

        const data: ExplanationData = JSON.parse(response.text || '{}');
        
        setResult({
          videoId: 'dQw4w9WgXcQ', // Placeholder for now
          title: `${query} | Class ${grade} ${subject}`,
          channel: 'YOUX Smart Assistant',
          views: 'Exclusive AI Content',
          explanation: data
        });
        
        setLoading(false);
      } catch (err) {
        console.error("AI Fetch Error:", err);
        setError("Kuch galat ho gaya! AI thoda busy hai, dobara koshish karein.");
        setLoading(false);
      }
    };

    fetchAIExplanation();

    return () => clearInterval(stepInterval);
  }, [query, grade, subject]);

  if (loading) {
    return (
      <div className="space-y-6 animate-in fade-in duration-500 pb-10">
        <button onClick={onBack} className="flex items-center text-slate-400 space-x-1 text-sm font-bold uppercase tracking-widest">
           <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
           <span>{t.back}</span>
        </button>

        {/* Dynamic Loading Header */}
        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 text-center space-y-5 shadow-xl shadow-slate-200/50 dark:shadow-none">
            <div className="relative inline-block">
                <div className="w-20 h-20 border-4 border-indigo-50 dark:border-indigo-950 border-t-indigo-600 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center font-black text-indigo-600 text-xl">YX</div>
            </div>
            <div className="space-y-2">
                <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">{steps[loadingStep]}</h3>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-[0.2em] animate-pulse">AI IS EXPLAINING...</p>
            </div>
            <div className="w-full bg-slate-50 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                    className="bg-indigo-600 h-full transition-all duration-700 ease-in-out shadow-lg shadow-indigo-200" 
                    style={{ width: `${((loadingStep + 1) / steps.length) * 100}%` }}
                ></div>
            </div>
        </div>

        {/* Content Skeletons */}
        <div className="space-y-4 opacity-50">
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 p-2">
                <Skeleton className="aspect-video w-full rounded-[2rem]" />
                <div className="p-5 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/4" />
                </div>
            </div>
            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 border border-slate-100 dark:border-slate-800 space-y-6">
                <div className="flex space-x-2">
                    {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-10 w-24 rounded-2xl" />)}
                </div>
                <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-4/6" />
                </div>
            </div>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
        <div className="text-6xl">😅</div>
        <p className="text-lg font-bold text-slate-800 dark:text-slate-100 max-w-xs">{error || "Kuch galat ho gaya."}</p>
        <button onClick={onBack} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-indigo-100 dark:shadow-none">{t.back}</button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-10">
      <button 
        onClick={onBack} 
        className="group flex items-center text-indigo-600 dark:text-indigo-400 font-bold space-x-2 text-sm active:scale-90 transition-transform"
      >
        <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </div>
        <span>{t.back}</span>
      </button>

      {/* Video Section */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-100 dark:shadow-none ring-1 ring-slate-200 dark:ring-slate-800 transition-all">
        <div className="aspect-video bg-slate-900 flex items-center justify-center relative group cursor-pointer">
           <img src={`https://picsum.photos/seed/${query}/640/360`} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="Study Thumbnail" />
           <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-125 transition-all duration-300">
               <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
             </div>
           </div>
           <div className="absolute top-4 right-4">
              <span className="bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Recommended</span>
           </div>
        </div>
        <div className="p-6">
          <h3 className="font-black text-xl text-slate-800 dark:text-slate-100 leading-tight">{result.title}</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-1 uppercase tracking-widest">Watch & Learn faster</p>
        </div>
      </div>

      {/* AI Explanation Section */}
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-6 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center text-indigo-600 text-xl animate-pulse">✨</div>
              <h4 className="text-base font-black text-slate-800 dark:text-indigo-300 tracking-tight uppercase">{t.aiExplanation}</h4>
          </div>
          <span className="text-[10px] font-black bg-indigo-600 text-white px-3 py-1 rounded-full uppercase tracking-tighter">Live Gen</span>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto no-scrollbar space-x-2 pb-1">
          {[
            { id: 'simple', label: t.simple, icon: '💡' },
            { id: 'examples', label: t.examples, icon: '📝' },
            { id: 'tips', label: t.tips, icon: '🎯' },
            { id: 'mistakes', label: t.mistakes, icon: '⚠️' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-xs font-black whitespace-nowrap transition-all active:scale-90 ${
                activeTab === tab.id 
                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 dark:shadow-none' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-slate-50 dark:bg-slate-800/40 rounded-3xl p-6 text-slate-700 dark:text-slate-300 text-base leading-relaxed border border-slate-100 dark:border-slate-800/50 min-h-[220px]">
          {activeTab === 'simple' && (
            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
               <p className="font-black text-indigo-600 dark:text-indigo-400 text-xs mb-4 uppercase tracking-[0.2em]">{t.simple}</p>
               <p className="font-medium text-lg leading-relaxed text-slate-800 dark:text-slate-200">{result.explanation.simple}</p>
            </div>
          )}
          {activeTab === 'examples' && (
            <ul className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-500">
              <p className="font-black text-indigo-600 dark:text-indigo-400 text-xs mb-1 uppercase tracking-[0.2em]">{t.examples}</p>
              {result.explanation.examples.map((ex, i) => (
                <li key={i} className="flex space-x-4 p-4 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/40">
                  <div className="w-8 h-8 shrink-0 bg-indigo-50 dark:bg-indigo-950/40 rounded-full flex items-center justify-center font-black text-indigo-600 text-xs">{i + 1}</div>
                  <span className="font-medium text-slate-700 dark:text-slate-200">{ex}</span>
                </li>
              ))}
            </ul>
          )}
          {activeTab === 'tips' && (
            <ul className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-500">
              <p className="font-black text-indigo-600 dark:text-indigo-400 text-xs mb-1 uppercase tracking-[0.2em]">{t.tips}</p>
              {result.explanation.tips.map((tip, i) => (
                <li key={i} className="flex space-x-4 items-start bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/30">
                  <span className="text-xl">🎯</span>
                  <span className="font-bold text-emerald-900 dark:text-emerald-200">{tip}</span>
                </li>
              ))}
            </ul>
          )}
          {activeTab === 'mistakes' && (
            <ul className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-500">
              <p className="font-black text-indigo-600 dark:text-indigo-400 text-xs mb-1 uppercase tracking-[0.2em]">{t.mistakes}</p>
              {result.explanation.mistakes.map((mistake, i) => (
                <li key={i} className="flex space-x-4 items-start bg-rose-50 dark:bg-rose-950/20 p-4 rounded-2xl border border-rose-100 dark:border-rose-900/30">
                  <span className="text-xl">❌</span>
                  <span className="font-bold text-rose-900 dark:text-rose-200">{mistake}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Results;
