import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

export const LanguageToggle = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'ta' : 'en';
    i18n.changeLanguage(nextLang);
    localStorage.setItem('lc_lang', nextLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors border border-purple-200"
      title="Switch Language / மொழியை மாற்றுக"
    >
      <Globe className="w-3.5 h-3.5 text-purple-600" />
      <span>{i18n.language === 'en' ? 'தமிழ்' : 'English'}</span>
    </button>
  );
};

export default LanguageToggle;
