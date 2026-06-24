/**
 * Card Component
 * Reusable card component for displaying items with image overlay text and favorite icon
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { colors, typography, wp, hp, fontSize, borderRadius, spacing } from '../../theme';

const Card = React.memo(({
  image,
  title,
  subtitle,
  onPress,
  style,
  width = wp(161),
  height = hp(215),
  showFavorite = true,
  onFavoritePress,
  isFavorite: externalFavorite,
  discount,
  favoriteIconColor = colors.white,
  favoriteButtonBgColor = 'rgba(0, 0, 0, 0.3)',
  userType = 'customer',
}) => {
  const [internalFavorite, setInternalFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Use external favorite state if provided, otherwise use internal state
  const isFavorite =
    externalFavorite !== undefined ? externalFavorite : internalFavorite;

  const handleFavoritePress = () => {
    const newFavoriteState = !isFavorite;
    if (externalFavorite !== undefined) {
      // If external favorite is controlled, just call the callback
      onFavoritePress?.(newFavoriteState);
    } else {
      // If not controlled, update internal state
      setInternalFavorite(newFavoriteState);
      onFavoritePress?.(newFavoriteState);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  // Fallback image if the main image fails to load
  const imageSource = imageError ? require('../../assets/app-logo.png') : image;

  const content = (
    <View style={[styles.container, { width, height }, style]}>
      <FastImage
        source={imageSource}
        style={styles.image}
        resizeMode={FastImage.resizeMode.cover}
        onError={handleImageError}
      />
      <View style={styles.overlay}>
        {showFavorite && (
          <TouchableOpacity
            onPress={handleFavoritePress}
            style={[
              styles.favoriteButton,
              { backgroundColor: favoriteButtonBgColor },
            ]}
          >
            <FastImage
              source={require('../../assets/heart.png')}
              style={{
                width: wp(20),
                height: wp(20),
                tintColor: isFavorite
                  ? userType === 'provider'
                    ? colors.secondary
                    : colors.white
                  : colors.white,
              }}
            />
          </TouchableOpacity>
        )}
        <LinearGradient
          colors={[
            'rgba(0, 0, 0, 0)',
            'rgba(0, 0, 0, 0)',
            'rgba(0, 0, 0, 0)',
            'rgba(0, 0, 0, 0)',
            'rgba(0, 0, 0, 0)',
            'rgba(0, 0, 0, 0)',
            'rgba(0, 0, 0, 0)',
            'rgba(0, 0, 0, 0)',
            'rgba(0, 0, 0, 0.2)',
            'rgba(0, 0, 0, 0.6)',
            colors.black,
          ]}
          locations={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.8995, 1]}
          style={styles.gradientOverlay}
        />
        {discount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{discount}</Text>
          </View>
        )}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
});

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius(18),
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing(12),
    right: spacing(12),
    width: wp(32),
    height: wp(32),
    borderRadius: wp(16),
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: hp(100),
  },
  discountBadge: {
    position: 'absolute',
    left: 0,
    bottom: hp(50),
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing(8),
    paddingVertical: spacing(4),
    borderTopRightRadius: borderRadius(8),
    borderBottomRightRadius: borderRadius(8),
    zIndex: 1,
  },
  discountText: {
    ...typography.bold,
    fontSize: fontSize(8),
    color: colors.white,
    letterSpacing: 0.2,
    lineHeight: hp(12),
  },
  textContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing(16),
    paddingBottom: spacing(16),
    paddingTop: spacing(16),
  },
  title: {
    ...typography.cardTitle,
    color: colors.white,
    height: hp(20),
    marginBottom: 0,
  },
  subtitle: {
    ...typography.caption,
    fontSize: fontSize(10),
    color: colors.white,
    lineHeight: hp(12),
    height: hp(12),
  },
});

export default Card;
