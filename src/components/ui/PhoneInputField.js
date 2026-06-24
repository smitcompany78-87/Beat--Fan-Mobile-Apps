/**
 * PhoneInputField Component
 * Reusable phone input component with country code
 */

import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, hp, fontSize, FontFamily } from '../../theme';

const PhoneInputField = ({
  countryCode = '+966',
  placeholder = '0000-000-000',
  value,
  onChangeText,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.countryCode}>{countryCode}</Text>
      <TextInput
        style={styles.phoneInput}
        placeholder={placeholder}
        placeholderTextColor={colors.inputText}
        value={value}
        onChangeText={onChangeText}
        keyboardType="phone-number"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    paddingHorizontal: spacing(12),
    height: hp(50),
    marginBottom: spacing(14),
  },
  countryCode: {
    marginRight: spacing(10),
    color: colors.inputText,
    fontSize: fontSize(14),
    fontFamily: FontFamily.regular,
  },
  phoneInput: {
    flex: 1,
    color: colors.inputText,
    fontFamily: FontFamily.regular,
    fontSize: fontSize(14),
  },
});

export default PhoneInputField;
