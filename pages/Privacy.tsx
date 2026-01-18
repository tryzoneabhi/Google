
import React from 'react';

interface PrivacyProps {
  onBack: () => void;
  t: any;
}

const Privacy: React.FC<PrivacyProps> = ({ onBack, t }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <button onClick={onBack} className="flex items-center text-indigo-600 dark:text-indigo-400 font-semibold space-x-1 text-sm">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        <span>{t.back}</span>
      </button>
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.privacy}</h2>
        <div className="text-sm text-slate-600 dark:text-slate-400 space-y-3 leading-relaxed">
          <p>Your privacy is important to us. This policy explains how we collect and use your data.</p>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">1. Data Collection</h3>
          <p>We collect your email and name to provide a personalized dashboard experience.</p>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">2. Usage History</h3>
          <p>Your search history is stored locally to help you track your study progress.</p>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">3. Security</h3>
          <p>We use industry-standard encryption to keep your credentials safe.</p>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">4. Contact</h3>
          <p>For any privacy concerns, contact chatxapp on Instagram.</p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
