/**
 * FormField Component
 * Reusable input field with label and error handling
 */

import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, typography, spacing, borderRadius, hp } from '../../theme';

const FormField = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  editable = true,
  multiline = false,
  numberOfLines = 1,
  maxLength,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={[
          styles.input,
          multiline && styles.multiline,
          error && styles.inputError,
          !editable && styles.disabled,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        editable={editable}
        multiline={multiline}
        numberOfLines={numberOfLines}
        maxLength={maxLength}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    ...typography.label,
    color: colors.black,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.bgGray,
    borderRadius: borderRadius(12),
    paddingHorizontal: spacing(16),
    paddingVertical: spacing(16),
    ...typography.body,
    color: colors.black,
    borderWidth: 1,
    borderColor: colors.border,
  },
  multiline: {
    minHeight: hp(100),
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: colors.error,
  },
  disabled: {
    backgroundColor: colors.bgLight,
    color: colors.gray,
  },
  error: {
    ...typography.caption,
    color: colors.error,
    marginTop: 4,
  },
});

export default FormField;
