/**
 * i18n Configuration
 * Internationalization setup using i18next
 */

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as RNLocalize from 'react-native-localize';
import { getLanguage } from '../utils/storage';

import en from './locales/en.json';
import ar from './locales/ar.json';

// Language resources
const resources = {
  en: { translation: en },
  ar: { translation: ar },
};

// Detect user's preferred language
const detectLanguage = async () => {
  try {
    // First check storage for saved preference (non-sensitive data)
    const savedLanguage = await getLanguage();
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
      return savedLanguage;
    }

    // Fall back to device locale
    const locales = RNLocalize.getLocales();
    if (locales && locales.length > 0) {
      const deviceLanguage = locales[0].languageCode;
      if (deviceLanguage.startsWith('ar')) {
        return 'ar';
      }
    }

    return 'en'; // Default fallback
  } catch (error) {
    console.warn('Error detecting language:', error);
    return 'en';
  }
};

// Initialize i18n
const initI18n = async () => {
  const detectedLanguage = await detectLanguage();

  i18n.use(initReactI18next).init({
    resources,
    lng: detectedLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes
    },
    react: {
      useSuspense: false, // Don't use Suspense for React Native
    },
  });
};

initI18n();

export default i18n;
