/**
 * RTL Utilities
 * Helper functions for handling RTL layout
 */

import { I18nManager, StyleSheet } from 'react-native';
import { useLanguage } from '../context/LanguageContext';

// Hook for RTL-aware styles
export const useRTL = () => {
  const { isRTL } = useLanguage();

  return {
    isRTL,
    rtlStyle: isRTL ? styles.rtl : null,
    ltrStyle: isRTL ? null : styles.ltr,
    textAlign: isRTL ? 'right' : 'left',
    flexDirection: isRTL ? 'row-reverse' : 'row',
    flexDirectionRow: isRTL ? 'row-reverse' : 'row',
    alignItems: isRTL ? 'flex-end' : 'flex-start',
  };
};

// Helper to flip values for RTL
export const flipRTL = (ltrValue, rtlValue, isRTL) => {
  return isRTL ? rtlValue : ltrValue;
};

const styles = StyleSheet.create({
  rtl: {
    flexDirection: 'row-reverse',
    textAlign: 'right',
  },
  ltr: {
    flexDirection: 'row',
    textAlign: 'left',
  },
});
