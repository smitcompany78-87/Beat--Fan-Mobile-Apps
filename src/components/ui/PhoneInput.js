/**
 * PhoneInput Component
 * Reusable phone input with country code dropdown
 */

import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { typography, colors, Call, ArrowDown2, spacing, borderRadius, wp, hp } from '../../theme';
import Button, { BUTTON_VARIANTS } from './Button';

const PhoneInput = ({
  value,
  onChangeText,
  countryCode = '+966',
  onCountryCodePress,
  placeholder = '0000-000-000',
  keyboardType = 'phone-pad',
  style,
}) => {
  return (
    <View style={[styles.input, style]}>
      <View style={styles.inputRow}>
        <Call
          size={20}
          variant="Bold"
          color={colors.inputText}
          style={styles.icon}
        />
        <Button
          variant={BUTTON_VARIANTS.LINK}
          title={countryCode}
          onPress={onCountryCodePress}
          style={styles.countryCodeButton}
          textStyle={styles.countryCodeText}
          icon={ArrowDown2}
          iconSize={16}
          iconColor={colors.inputText}
          iconPosition="right"
        />
        <View style={styles.divider} />
        <TextInput
          style={styles.inputField}
          placeholder={placeholder}
          placeholderTextColor={colors.inputText}
          keyboardType={keyboardType}
          value={value}
          onChangeText={onChangeText}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.inputBackground,
    padding: spacing(15),
    borderRadius: borderRadius(10),
    justifyContent: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: spacing(10),
  },
  countryCodeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'transparent',
  },
  countryCodeText: {
    ...typography.label,
    color: colors.inputText,
  },
  divider: {
    width: wp(1),
    height: hp(20),
    backgroundColor: colors.inputText,
    marginHorizontal: spacing(12),
  },
  inputField: {
    flex: 1,
    ...typography.body,
    color: colors.inputText,
    padding: spacing(0),
    margin: spacing(0),
  },
});

export default PhoneInput;
