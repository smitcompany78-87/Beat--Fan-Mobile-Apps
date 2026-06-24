/**
 * PasswordInput Component
 * Reusable password input with lock icon and visibility toggle
 */

import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { typography, colors, Lock, EyeSlash, Eye, spacing, borderRadius } from '../../theme';
import Button, { BUTTON_VARIANTS } from './Button';

const PasswordInput = ({
  value,
  onChangeText,
  placeholder = '*********',
  style,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={[styles.input, style]}>
      <View style={styles.inputRow}>
        <Lock
          size={20}
          variant="Bold"
          color={colors.inputText}
          style={styles.icon}
        />
        <TextInput
          style={styles.inputField}
          placeholder={placeholder}
          placeholderTextColor={colors.inputText}
          secureTextEntry={!showPassword}
          value={value}
          onChangeText={onChangeText}
        />
        <Button
          variant={BUTTON_VARIANTS.ICON}
          icon={showPassword ? Eye : EyeSlash}
          iconSize={20}
          iconColor={colors.inputText}
          onPress={() => setShowPassword(!showPassword)}
          size="small"
          style={styles.eyeIcon}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.inputBackground,
    padding: spacing(15),
    borderRadius: borderRadius(8),
    justifyContent: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: spacing(10),
  },
  inputField: {
    flex: 1,
    ...typography.body,
    color: colors.inputText,
    padding: spacing(0),
    margin: spacing(0),
  },
  eyeIcon: {
    padding: spacing(4),
  },
});

export default PasswordInput;
