
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Results from './pages/Results';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Auth from './pages/Auth';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import { Grade, Subject, Language } from './types';
import { TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [searchParams, setSearchParams] = useState<{ grade: Grade; subject: Subject; query: string } | null>(null);
  
  // Dark mode state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  // Language state
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('language') as Language) || 'en';
    }
    return 'en';
  });

  const t = TRANSLATIONS[language];

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const handleSearch = (grade: Grade, subject: Subject, query: string) => {
    setSearchParams({ grade, subject, query });
    setActiveTab('results');
  };

  const handleBack = () => {
    setSearchParams(null);
    setActiveTab('home');
  };

  const handleTermsBack = () => {
    setActiveTab(isAuthenticated ? 'settings' : 'auth');
  };

  if (!isAuthenticated && activeTab !== 'terms' && activeTab !== 'privacy') {
    return <Auth language={language} t={t} onAuthComplete={() => setIsAuthenticated(true)} onNavigate={setActiveTab} />;
  }

  return (
    <Layout activeTab={activeTab === 'results' ? 'home' : activeTab} setActiveTab={setActiveTab} t={t}>
      {activeTab === 'home' && <Home onSearch={handleSearch} t={t} language={language} />}
      {activeTab === 'results' && searchParams && (
        <Results 
          grade={searchParams.grade} 
          subject={searchParams.subject} 
          query={searchParams.query} 
          onBack={handleBack} 
          t={t}
        />
      )}
      {activeTab === 'dashboard' && <Dashboard t={t} />}
      {activeTab === 'history' && <Dashboard t={t} />}
      {activeTab === 'settings' && (
        <Settings 
          isDarkMode={isDarkMode} 
          onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} 
          language={language}
          onToggleLanguage={() => setLanguage(language === 'en' ? 'hi' : 'en')}
          onNavigate={setActiveTab}
          t={t}
        />
      )}
      {activeTab === 'terms' && (
        <Terms onBack={handleTermsBack} t={t} />
      )}
      {activeTab === 'privacy' && (
        <Privacy onBack={handleTermsBack} t={t} />
      )}
    </Layout>
  );
};

export default App;
