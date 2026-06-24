/**
 * ProfileImageUpload Component
 * Reusable component for profile image upload
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../../theme';

const ProfileImageUpload = ({
  size = 120,
  onPress,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity onPress={onPress} style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
        <Text style={styles.cameraIcon}>📷</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatar: {
    backgroundColor: colors.inputBackground,
    borderWidth: 1,
    borderColor: colors.inputText,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraIcon: {
    fontSize: 24,
  },
});

export default ProfileImageUpload;
