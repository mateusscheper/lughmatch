import { ref } from 'vue';
import enTranslations from '@/locales/en.json';
import ptTranslations from '@/locales/pt.json';

const translations = {
  en: enTranslations,
  pt: ptTranslations,
};

const currentLanguage = ref('pt');

const getDeviceLanguage = () => {
  const lang = navigator.language || navigator.userLanguage;
  if (lang.startsWith('pt')) return 'pt';
  return 'en';
};

const loadLanguage = () => {
  const saved = localStorage.getItem('language');
  if (saved && translations[saved]) {
    currentLanguage.value = saved;
  } else {
    currentLanguage.value = getDeviceLanguage();
    localStorage.setItem('language', currentLanguage.value);
  }
};

const setLanguage = (lang) => {
  if (translations[lang]) {
    currentLanguage.value = lang;
    localStorage.setItem('language', currentLanguage.value);
  }
};

const t = (key, params = {}) => {
  const keys = key.split('.');
  let value = translations[currentLanguage.value];
  for (const k of keys) {
    value = value?.[k];
  }
  if (!value) return key;
  return Object.keys(params).reduce((str, param) => {
    return str.replace(new RegExp(`{{${param}}}`, 'g'), params[param]);
  }, value);
};

export { currentLanguage, loadLanguage, setLanguage, t };
