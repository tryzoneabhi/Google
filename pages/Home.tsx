
import React, { useState, useEffect, useRef } from 'react';
import { SUBJECTS, COMMON_TOPICS } from '../constants';
import { Grade, Subject, Language } from '../types';

interface HomeProps {
  onSearch: (grade: Grade, subject: Subject, query: string) => void;
  t: any;
  language: Language;
}

const Home: React.FC<HomeProps> = ({ onSearch, t, language }) => {
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim().length > 1) {
      const filtered = COMMON_TOPICS.filter(topic => 
        topic.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [query]);

  // Handle clicking outside of suggestions to close them
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = () => {
    if (selectedGrade && selectedSubject && query.trim()) {
      setShowSuggestions(false);
      onSearch(selectedGrade, selectedSubject, query);
    }
  };

  const handleSelectSuggestion = (suggestion: string) => {
    setQuery(suggestion);
    setShowSuggestions(false);
  };

  const isSearchDisabled = !selectedGrade || !selectedSubject || !query.trim();

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-10">
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-black text-slate-800 dark:text-slate-100 transition-colors leading-tight">
          {t.greeting}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium opacity-80">{t.tagline}</p>
      </div>

      {/* Class Selector - Toggle pill style */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 ml-1">
          <div className="w-1 h-4 bg-indigo-600 rounded-full"></div>
          <p className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">{t.selectClass}</p>
        </div>
        <div className="flex bg-white dark:bg-slate-900 p-1.5 rounded-[2rem] shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
          {['9', '10'].map((grade) => (
            <button
              key={grade}
              onClick={() => setSelectedGrade(grade as Grade)}
              className={`flex-1 py-4 rounded-[1.75rem] font-black text-lg transition-all duration-300 active:scale-95 ${
                selectedGrade === grade 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                : 'text-slate-400 dark:text-slate-600 hover:text-indigo-400'
              }`}
            >
              Class {grade}
            </button>
          ))}
        </div>
      </div>

      {/* Subject Selector - Grid style */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 ml-1">
          <div className="w-1 h-4 bg-indigo-600 rounded-full"></div>
          <p className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">{t.selectSubject}</p>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {SUBJECTS.map((sub) => (
            <button
              key={sub.id}
              onClick={() => setSelectedSubject(sub.id as Subject)}
              className={`group flex items-center p-5 rounded-[2rem] border-2 transition-all duration-300 text-left space-x-5 active:scale-[0.98] ${
                selectedSubject === sub.id 
                ? 'bg-indigo-50 border-indigo-600 text-indigo-700 dark:bg-indigo-950/40 dark:border-indigo-500 dark:text-indigo-300 shadow-lg shadow-indigo-100/50 dark:shadow-none' 
                : 'bg-white border-transparent text-slate-600 dark:bg-slate-900 dark:text-slate-400 hover:border-slate-200 dark:hover:border-slate-800 shadow-sm'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm transition-all duration-300 ${
                selectedSubject === sub.id ? 'bg-white dark:bg-slate-800 scale-110' : 'bg-slate-50 dark:bg-slate-800'
              }`}>
                {sub.icon}
              </div>
              <div className="flex-1">
                <span className="font-black text-lg block">{language === 'en' ? sub.enName : sub.hiName}</span>
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">Ready to study</span>
              </div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                selectedSubject === sub.id ? 'bg-indigo-600 text-white rotate-0' : 'bg-slate-100 dark:bg-slate-800 text-slate-300 -rotate-45'
              }`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Search Input - Elevated card with Autocomplete */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 ml-1">
          <div className="w-1 h-4 bg-indigo-600 rounded-full"></div>
          <p className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">{t.writeTopic}</p>
        </div>
        <div className="relative group" ref={suggestionRef}>
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[2.25rem] blur opacity-25 group-focus-within:opacity-50 transition duration-1000 group-focus-within:duration-200"></div>
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => query.trim().length > 1 && suggestions.length > 0 && setShowSuggestions(true)}
              placeholder={t.placeholder}
              className="w-full bg-white dark:bg-slate-950 p-6 pr-16 rounded-[2rem] shadow-xl border-none focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900/30 transition-all text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 font-medium"
            />
            <button 
              onClick={handleSearch}
              disabled={isSearchDisabled}
              className={`absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-2xl transition-all duration-300 active:scale-90 ${
                isSearchDisabled 
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-700' 
                : 'bg-indigo-600 text-white shadow-xl shadow-indigo-300 dark:shadow-none hover:scale-105'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </button>
          </div>

          {/* Autocomplete Suggestions */}
          {showSuggestions && (
            <div className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
              {suggestions.map((suggestion, index) => (
                <button
                  key={suggestion}
                  onClick={() => handleSelectSuggestion(suggestion)}
                  className={`w-full text-left px-6 py-4 flex items-center space-x-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                    index !== suggestions.length - 1 ? 'border-b border-slate-100 dark:border-slate-800' : ''
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-slate-400"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* Chips with subtle animation */}
        <div className="flex flex-wrap gap-2 pt-2 px-1">
          {['Laws of Motion', 'Trigonometry', 'Nazism in Europe'].map((chip, i) => (
             <button 
                key={chip} 
                onClick={() => {
                  setQuery(chip);
                  setShowSuggestions(false);
                }} 
                className="px-4 py-2 bg-white dark:bg-slate-900 text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 transition-all shadow-sm active:scale-95 animate-in fade-in slide-in-from-bottom-2"
                style={{ animationDelay: `${i * 100}ms` }}
             >
               {chip}
             </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
