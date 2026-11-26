import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { en, ta } from '@localconnect/translations';

const savedLang = typeof window !== 'undefined' ? localStorage.getItem('lc_lang') || 'en' : 'en';

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ta: { translation: ta },
  },
  lng: savedLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
