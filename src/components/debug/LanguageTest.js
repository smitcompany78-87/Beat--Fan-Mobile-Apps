/**
 * Language Test Component
 * Simple component to test language switching functionality
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing, borderRadius, wp } from '../../../theme';
import { useTranslation } from '../../hooks/useTranslation';
import { useLanguage, LANGUAGES } from '../../context/LanguageContext';

const LanguageTest = () => {
  const { t } = useTranslation();
  const { currentLanguage, changeLanguage, isRTL } = useLanguage();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Language Test Component</Text>

      <Text style={styles.currentLang}>
        Current Language: {currentLanguage} (
        {LANGUAGES[currentLanguage]?.nativeName})
      </Text>

      <Text style={styles.rtlStatus}>RTL: {isRTL ? 'Yes' : 'No'}</Text>

      <Text style={styles.sampleText}>{t('auth.welcomeBack')}</Text>

      <Text style={styles.sampleText}>{t('home.featuredEvents')}</Text>

      <Text style={styles.sampleText}>{t('profile.title')}</Text>

      <View style={styles.buttonContainer}>
        {Object.values(LANGUAGES).map(lang => (
          <TouchableOpacity
            key={lang.code}
            style={[
              styles.languageButton,
              currentLanguage === lang.code && styles.selectedButton,
            ]}
            onPress={() => changeLanguage(lang.code)}
          >
            <Text style={styles.buttonText}>{lang.nativeName}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing(20),
    backgroundColor: colors.bgCream,
    margin: spacing(10),
    borderRadius: borderRadius(10),
  },
  title: {
    ...typography.sectionTitle,
    marginBottom: spacing(10),
    textAlign: 'center',
  },
  currentLang: {
    ...typography.bodySmall,
    marginBottom: spacing(5),
    color: colors.gray,
  },
  rtlStatus: {
    ...typography.bodySmall,
    marginBottom: spacing(15),
    color: colors.gray,
  },
  sampleText: {
    ...typography.body,
    marginBottom: spacing(8),
    color: colors.black,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: spacing(15),
  },
  languageButton: {
    padding: spacing(10),
    backgroundColor: colors.lightGray,
    borderRadius: borderRadius(5),
    minWidth: wp(80),
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: colors.primary,
  },
  buttonText: {
    ...typography.bodySmall,
    color: colors.black,
  },
});

export default LanguageTest;
