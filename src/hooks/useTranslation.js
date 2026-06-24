/**
 * useTranslation Hook
 * Custom hook providing translation function and language utilities
 */

import { useTranslation as useI18nTranslation } from 'react-i18next';
import { useLanguage } from '../context/LanguageContext';

export const useTranslation = namespace => {
  const { t: i18nT, i18n } = useI18nTranslation(namespace);
  const { isRTL, currentLanguage } = useLanguage();

  // Enhanced translation function with fallback
  const t = (key, options) => {
    return i18nT(key, { ...options, defaultValue: key });
  };

  return {
    t,
    i18n,
    isRTL,
    currentLanguage,
    dir: isRTL ? 'rtl' : 'ltr',
  };
};

export default useTranslation;
