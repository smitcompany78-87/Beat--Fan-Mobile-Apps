/**
 * IconInput Component
 * Reusable text input with icon for full name, email, etc.
 */

import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { typography, colors, spacing, borderRadius } from '../../theme';

const IconInput = ({
  value,
  onChangeText,
  placeholder,
  icon: Icon,
  keyboardType = 'default',
  autoCapitalize = 'none',
  secureTextEntry = false,
  style,
  iconColor = colors.inputText,
  placeholderColor = colors.inputText,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.row}>
        {Icon && (
          <Icon
            size={20}
            variant="Bold"
            color={iconColor}
            style={styles.icon}
          />
        )}
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={placeholderColor}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          secureTextEntry={secureTextEntry}
          value={value}
          onChangeText={onChangeText}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.inputBackground,
    padding: spacing(15),
    borderRadius: borderRadius(10),
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: spacing(10),
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.inputText,
    padding: spacing(0),
    margin: spacing(0),
  },
});

export default IconInput;
