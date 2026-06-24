/**
 * Language Context
 * Manages app language state and provides language switching functionality
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { I18nManager } from 'react-native';
import RNRestart from 'react-native-restart';
import { setLanguage, getLanguage } from '../utils/storage';

const LanguageContext = createContext(null);

// Language options
export const LANGUAGES = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    isRTL: false,
  },
  ar: {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    isRTL: true,
  },
};

export const LanguageProvider = ({ children }) => {
  const { i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language || 'en');
  const [isRTL, setIsRTL] = useState(I18nManager.isRTL || false);

  // Load saved language on mount
  useEffect(() => {
    loadSavedLanguage();
  }, []);

  // Listen for language changes
  useEffect(() => {
    const handleLanguageChange = () => {
      setCurrentLanguage(i18n.language);
      setIsRTL(I18nManager.isRTL);
    };

    // Add listener for language changes
    i18n.on('languageChanged', handleLanguageChange);

    return () => {
      i18n.off('languageChanged', handleLanguageChange);
    };
  }, [i18n]);

  const loadSavedLanguage = async () => {
    try {
      const savedLanguage = await getLanguage();
      if (savedLanguage && LANGUAGES[savedLanguage]) {
        changeLanguage(savedLanguage);
      } else {
        // Set initial RTL state
        setIsRTL(I18nManager.isRTL);
      }
    } catch (error) {
      console.warn('Error loading saved language:', error);
    }
  };

  const changeLanguage = async languageCode => {
    try {
      const language = LANGUAGES[languageCode];
      if (!language) return;

      // Check if RTL needs to change
      const needsRTLChange = language.isRTL !== I18nManager.isRTL;

      // Update state immediately for instant UI feedback
      setCurrentLanguage(languageCode);
      setIsRTL(language.isRTL);

      // Update i18n
      await i18n.changeLanguage(languageCode);

      // Persist to storage (AsyncStorage for non-sensitive data)
      await setLanguage(languageCode);

      // Handle RTL - requires app restart for full effect
      if (needsRTLChange) {
        I18nManager.allowRTL(language.isRTL);
        I18nManager.forceRTL(language.isRTL);

        // Restart app after a brief delay to allow state to persist
        setTimeout(() => {
          RNRestart.restart();
        }, 300);
      }
    } catch (error) {
      console.warn('Error changing language:', error);
    }
  };

  const value = {
    currentLanguage,
    isRTL,
    languages: LANGUAGES,
    changeLanguage,
    refreshLanguage: loadSavedLanguage,
    t: i18n.t.bind(i18n),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;
