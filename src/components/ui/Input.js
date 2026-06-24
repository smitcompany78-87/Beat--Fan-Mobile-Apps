/**
 * Input Component
 * Reusable input component for forms
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, hp, fontSize, borderRadius, spacing } from '../../theme';

const Input = ({ label }) => {
  return (
    <View style={styles.input}>
      <Text style={styles.inputText}>{label}</Text>
    </View>
  );
};

const TextArea = ({ label }) => {
  return (
    <View style={[styles.input, styles.textArea]}>
      <Text style={styles.inputText}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    height: hp(50),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    justifyContent: 'center',
    paddingHorizontal: spacing(12),
    marginBottom: spacing(14),
  },
  textArea: {
    height: hp(120),
    justifyContent: 'flex-start',
    paddingTop: spacing(10),
  },
  inputText: {
    fontSize: fontSize(14),
    color: colors.inputText,
    fontFamily: FontFamily.regular,
  },
});

export { Input, TextArea };
