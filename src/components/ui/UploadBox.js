/**
 * UploadBox Component
 * Reusable component for file/media uploads
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, spacing, borderRadius, hp } from '../../theme';

const UploadBox = ({
  title = 'Attach Media',
  buttonText = 'Upload',
  onPress,
  style,
}) => {
  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress}>
      <Text style={styles.uploadText}>{title}</Text>
      <Text style={styles.uploadBtn}>{buttonText}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  uploadText: {
    ...typography.bodySmall,
    color: colors.inputText,
  },
  uploadBtn: {
    ...typography.label,
    color: colors.inputText,
    textDecorationLine: 'underline',
  },
});

export default UploadBox;
