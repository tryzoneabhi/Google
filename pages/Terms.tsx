
import React from 'react';

interface TermsProps {
  onBack: () => void;
  t: any;
}

const Terms: React.FC<TermsProps> = ({ onBack, t }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <button onClick={onBack} className="flex items-center text-indigo-600 dark:text-indigo-400 font-semibold space-x-1 text-sm">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        <span>{t.back}</span>
      </button>
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.terms}</h2>
        <div className="text-sm text-slate-600 dark:text-slate-400 space-y-3 leading-relaxed">
          <p>Welcome to YOUX. By using our application, you agree to these terms.</p>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">1. Usage</h3>
          <p>YOUX is an educational tool designed for Class 9 and 10 students. Please use it responsibly for your studies.</p>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">2. Privacy</h3>
          <p>Your data is handled according to our Privacy Policy. We do not sell your personal information to third parties.</p>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">3. Organization</h3>
          <p>YOUX is maintained by chatxapp. Follow us on Instagram for updates.</p>
          <h3 className="font-bold text-slate-800 dark:text-slate-200">4. Disclaimer</h3>
          <p>The AI explanations are provided as a study aid. Always refer to your official school textbooks for exams.</p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
