/**
 * ProfileImagePicker Component
 * Reusable component for picking profile images
 */

import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image';
import { colors, Camera as CameraIcon, wp } from '../../theme';

const ProfileImagePicker = ({
  imageSource,
  onImagePress,
  size = 121,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      {/* Profile Image */}
      <TouchableOpacity onPress={onImagePress} style={styles.imageContainer}>
        {imageSource ? (
          <FastImage source={imageSource} style={[styles.image, { width: size, height: size }]} />
        ) : (
          <View style={[styles.placeholder, { width: size, height: size, borderRadius: size / 2 }]}>
            <CameraIcon size={24} color={colors.inputText} variant="Bold" />
          </View>
        )}
      </TouchableOpacity>

      {/* Camera Icon */}
      <TouchableOpacity onPress={onImagePress} style={styles.cameraIcon}>
        <CameraIcon size={24} color={colors.inputText} variant="Bold" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    position: 'relative',
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    borderRadius: wp(60.5),
    borderWidth: 1,
    borderColor: colors.inputText,
  },
  placeholder: {
    backgroundColor: colors.inputBackground,
    borderWidth: 1,
    borderColor: colors.inputText,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: wp(24),
    height: wp(24),
  },
});

export default ProfileImagePicker;
