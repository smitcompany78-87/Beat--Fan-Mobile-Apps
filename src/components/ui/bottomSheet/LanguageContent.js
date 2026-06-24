/**
 * Language Content Component
 * Language selection with flags
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing, TickCircle } from '../../../theme';
import { useTranslation } from '../../../hooks/useTranslation';
import { useLanguage, LANGUAGES } from '../../../context/LanguageContext';

// US Flag Component
const USFlag = () => (
  <View style={styles.flagContainer}>
    <View style={styles.flag}>
      {/* Red stripes */}
      <View style={[styles.stripe, styles.redStripe]} />
      <View style={[styles.stripe, styles.whiteStripe]} />
      <View style={[styles.stripe, styles.redStripe]} />
      <View style={[styles.stripe, styles.whiteStripe]} />
      <View style={[styles.stripe, styles.redStripe]} />
      <View style={[styles.stripe, styles.whiteStripe]} />
      <View style={[styles.stripe, styles.redStripe]} />
      {/* Blue canton */}
      <View style={styles.canton} />
    </View>
  </View>
);

// Arabic Flag Component
const ArabicFlag = () => (
  <View style={styles.flagContainer}>
    <View style={[styles.flag, styles.arabicFlag]}>
      <View style={styles.greenStripe} />
      <View style={styles.whiteStripe} />
      <View style={styles.redStripe} />
      <Text style={styles.arabicText}>لا إله إلا الله</Text>
    </View>
  </View>
);

const LanguageContent = ({ onClose }) => {
  const { t } = useTranslation();
  const { currentLanguage, changeLanguage } = useLanguage();

  const handleLanguageSelect = async languageCode => {
    await changeLanguage(languageCode);
    setTimeout(onClose, 200);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.backButton} />
        <Text style={styles.headerTitle}>{t('profile.language')}</Text>
        <View style={styles.headerRight} />
      </View>
      <View style={styles.languageOptions}>
        {Object.entries(LANGUAGES).map(([code, lang]) => (
          <TouchableOpacity
            key={code}
            style={[
              styles.languageCard,
              currentLanguage === code && styles.selectedCard,
            ]}
            onPress={() => handleLanguageSelect(code)}
          >
            <View>{code === 'en' ? <USFlag /> : <ArabicFlag />}</View>
            <Text style={styles.languageLabel}>{lang.label}</Text>
            {currentLanguage === code && (
              <TickCircle size={24} color={colors.secondary} variant="Bold" />
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(24),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing(24),
  },
  backButton: {
    width: 32,
    justifyContent: 'center',
  },
  backButtonText: {
    // No longer needed, but keeping for reference if text-based back button is re-added
    // ...typography.body,
    // color: colors.black,
  },
  headerTitle: {
    flex: 1,
    ...typography.h4,
    color: colors.loginBackground,
    textAlign: 'center',
  },
  headerRight: {
    width: 32, // Balance header
  },
  languageOptions: {
    // Container padding handled by parent
  },
  languageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.inputFieldBg, // #C5B293
    borderRadius: 20,
    paddingHorizontal: spacing(16),
    paddingVertical: spacing(16),
    marginBottom: spacing(16),
  },
  selectedCard: {
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  languageLabel: {
    ...typography.bodySmall,
    color: colors.secondary,
  },
  languageSelection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(8),
  },
  selectedLanguage: {
    ...typography.bodySmall,
    color: colors.secondary,
  },

  // Flag Styles
  flagContainer: {
    width: 24,
    height: 24,
  },
  flag: {
    width: 24,
    height: 24,
    position: 'relative',
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  stripe: {
    width: '100%',
    height: '14.28%',
  },
  redStripe: {
    backgroundColor: '#FF4B55',
  },
  whiteStripe: {
    backgroundColor: colors.white,
  },
  canton: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '46%',
    height: '53.8%',
    backgroundColor: '#41479B',
  },

  // Arabic Flag Styles
  arabicFlag: {
    backgroundColor: colors.white,
  },
  greenStripe: {
    width: '100%',
    height: '33.33%',
    backgroundColor: '#006C35',
  },
  arabicText: {
    position: 'absolute',
    top: '33%',
    left: 0,
    right: 0,
    textAlign: 'center',
    color: '#006C35',
    fontSize: 8,
    ...typography.bold,
  },
});

export default LanguageContent;
