/**
 * Unified Button Component
 * A comprehensive button component with multiple variants and sizes
 * Consolidates all button patterns across the BeatFan app
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  ActivityIndicator,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { colors, typography, hp, wp, fontSize, borderRadius, spacing } from '../../theme';

// Variant types
export const BUTTON_VARIANTS = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  TERTIARY: 'tertiary',
  LINK: 'link',
  SOCIAL: 'social',
  ICON: 'icon',
  TOGGLE: 'toggle',
};

// Size types
export const BUTTON_SIZES = {
  SMALL: 'small',
  MEDIUM: 'medium',
  LARGE: 'large',
};

/**
 * Unified Button Component
 */
const Button = ({
  title,
  onPress,
  variant = BUTTON_VARIANTS.PRIMARY,
  size = BUTTON_SIZES.LARGE,
  disabled = false,
  loading = false,
  selected = false,
  icon: IconComponent,
  iconVariant = 'Bold', // 'Linear' or 'Bold'
  iconColor, // Custom icon color
  iconSource,
  iconPosition = 'left',
  style,
  textStyle,
  activeOpacity = 0.8,
  accessibilityLabel,
  accessibilityHint,
  showCheckbox = true,
  underline = 'always',
}) => {
  const isDisabled = disabled || loading;

  // Get typography values directly (not spreading)
  const getFontFamily = () => {
    if (
      variant === BUTTON_VARIANTS.LINK ||
      variant === BUTTON_VARIANTS.SOCIAL
    ) {
      return typography.regular.fontFamily;
    }
    if (variant === BUTTON_VARIANTS.TOGGLE) {
      return selected
        ? typography.medium.fontFamily
        : typography.regular.fontFamily;
    }
    return typography.semibold.fontFamily;
  };

  const getFontWeight = () => {
    if (
      variant === BUTTON_VARIANTS.LINK ||
      variant === BUTTON_VARIANTS.SOCIAL
    ) {
      return typography.regular.fontWeight;
    }
    if (variant === BUTTON_VARIANTS.TOGGLE) {
      return selected
        ? typography.medium.fontWeight
        : typography.regular.fontWeight;
    }
    return typography.semibold.fontWeight;
  };

  // Get simple values
  const getHeight = () => {
    if (variant === BUTTON_VARIANTS.ICON) {
      return size === BUTTON_SIZES.SMALL
        ? wp(24)
        : size === BUTTON_SIZES.MEDIUM
        ? wp(40)
        : wp(32);
    }
    return size === BUTTON_SIZES.SMALL
      ? wp(24)
      : size === BUTTON_SIZES.MEDIUM
      ? hp(45)
      : hp(50);
  };

  const getBackgroundColor = () => {
    if (variant === BUTTON_VARIANTS.SECONDARY) return 'transparent';
    if (variant === BUTTON_VARIANTS.LINK) return 'transparent';
    if (variant === BUTTON_VARIANTS.SOCIAL) return 'transparent';
    if (variant === BUTTON_VARIANTS.TERTIARY) return colors.inputBackground;
    if (variant === BUTTON_VARIANTS.ICON) return 'transparent';
    if (variant === BUTTON_VARIANTS.TOGGLE) return colors.inputBackground;
    return colors.secondary;
  };

  const getTextColor = () => {
    if (variant === BUTTON_VARIANTS.SECONDARY) return colors.secondary;
    if (variant === BUTTON_VARIANTS.LINK) return colors.secondary;
    if (variant === BUTTON_VARIANTS.SOCIAL) return colors.secondary;
    if (variant === BUTTON_VARIANTS.TOGGLE) return colors.loginBackground;
    return colors.white;
  };

  const getFontSize = () => {
    if (variant === BUTTON_VARIANTS.LINK) {
      // LINK uses size prop: small=12, medium=14, large=16
      return size === BUTTON_SIZES.SMALL
        ? fontSize(12)
        : size === BUTTON_SIZES.MEDIUM
        ? fontSize(14)
        : fontSize(16);
    }
    if (variant === BUTTON_VARIANTS.SOCIAL) {
      return fontSize(14); // Social button size
    }
    return size === BUTTON_SIZES.SMALL
      ? fontSize(9)
      : size === BUTTON_SIZES.MEDIUM
      ? fontSize(16)
      : typography.button.fontSize;
  };

  const getBorderRadius = () => {
    if (variant === BUTTON_VARIANTS.ICON) {
      return size === BUTTON_SIZES.SMALL
        ? borderRadius(12)
        : size === BUTTON_SIZES.MEDIUM
        ? borderRadius(20)
        : borderRadius(16);
    }
    if (variant === BUTTON_VARIANTS.TOGGLE) return borderRadius(12);
    return borderRadius(15);
  };

  const getIconSize = () => {
    return size === BUTTON_SIZES.SMALL
      ? wp(16)
      : size === BUTTON_SIZES.MEDIUM
      ? wp(20)
      : wp(24);
  };

  // Base styles object
  const getBaseStyles = () => ({
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:
      variant === BUTTON_VARIANTS.TOGGLE ? 'space-between' : 'center',
    height:
      variant === BUTTON_VARIANTS.LINK || variant === BUTTON_VARIANTS.SOCIAL
        ? 'auto'
        : getHeight(),
    backgroundColor: getBackgroundColor(),
    borderRadius: getBorderRadius(),
    borderWidth:
      variant === BUTTON_VARIANTS.SECONDARY
        ? 1
        : variant === BUTTON_VARIANTS.TOGGLE
        ? 0.5
        : 0,
    borderColor:
      variant === BUTTON_VARIANTS.SECONDARY
        ? colors.secondary
        : variant === BUTTON_VARIANTS.TOGGLE
        ? selected
          ? colors.secondary
          : 'rgba(138, 138, 138, 0.16)'
        : 'transparent',
    opacity: disabled ? 0.5 : 1,
    paddingVertical:
      variant === BUTTON_VARIANTS.LINK || variant === BUTTON_VARIANTS.SOCIAL
        ? 4
        : 0,
    paddingHorizontal:
      variant === BUTTON_VARIANTS.ICON
        ? 0
        : variant === BUTTON_VARIANTS.LINK || variant === BUTTON_VARIANTS.SOCIAL
        ? 0
        : size === BUTTON_SIZES.SMALL
        ? 8
        : size === BUTTON_SIZES.MEDIUM
        ? 16
        : 24,
  });

  // Render loading indicator
  if (loading) {
    const spinnerColor =
      variant === BUTTON_VARIANTS.PRIMARY ? colors.white : colors.secondary;
    return (
      <TouchableOpacity
        style={[getBaseStyles(), style]}
        disabled={true}
        activeOpacity={activeOpacity}
      >
        <ActivityIndicator size="small" color={spinnerColor} />
      </TouchableOpacity>
    );
  }

  // Get icon color based on variant and props
  const getIconColor = () => {
    if (iconColor) return iconColor; // Use custom color if provided
    if (variant === BUTTON_VARIANTS.ICON) return colors.black; // Default for icon buttons
    return colors.secondary;
  };

  // Get icon variant (Bold or Linear)
  const getIconVariant = () => {
    return iconVariant; // Use the prop directly
  };

  // Icon-only button
  if (variant === BUTTON_VARIANTS.ICON && IconComponent) {
    return (
      <TouchableOpacity
        style={[
          {
            width: getHeight(),
            height: getHeight(),
            borderRadius: getBorderRadius(),
            backgroundColor: style?.backgroundColor || 'transparent', // Use style background or transparent
            justifyContent: 'center',
            alignItems: 'center',
            opacity: disabled ? 0.5 : 1,
          },
          style,
        ]}
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={activeOpacity}
      >
        <IconComponent
          size={getIconSize()}
          color={getIconColor()}
          variant={getIconVariant()}
        />
      </TouchableOpacity>
    );
  }

  // Regular button
  return (
    <TouchableOpacity
      style={[getBaseStyles(), style]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={activeOpacity}
    >
      {/* Icon on left */}
      {iconPosition === 'left' && IconComponent && (
        <View style={{ marginRight: 8 }}>
          <IconComponent
            size={getIconSize()}
            color={colors.secondary}
            variant={selected ? 'Bold' : 'Linear'}
          />
        </View>
      )}

      {/* Image icon */}
      {iconSource && (
        <FastImage
          source={iconSource}
          style={{ width: wp(20), height: wp(20), marginRight: spacing(8) }}
          resizeMode={FastImage.resizeMode.contain}
        />
      )}

      {/* Title */}
      {title && (
        <Text
          style={{
            fontFamily: getFontFamily(),
            fontSize: getFontSize(),
            fontWeight: getFontWeight(),
            color: getTextColor(),
            textAlign:
              variant === BUTTON_VARIANTS.LINK ||
              variant === BUTTON_VARIANTS.SOCIAL
                ? 'center'
                : 'left',
            textDecorationLine:
              variant === BUTTON_VARIANTS.LINK &&
              underline === 'always' &&
              typeof title === 'string'
                ? 'underline'
                : 'none',
            flex: variant === BUTTON_VARIANTS.TOGGLE ? 1 : 0,
          }}
          numberOfLines={1}
        >
          {title}
        </Text>
      )}

      {/* Icon on right */}
      {iconPosition === 'right' && IconComponent && (
        <View style={{ marginLeft: spacing(8) }}>
          <IconComponent
            size={getIconSize()}
            color={colors.secondary}
            variant={selected ? 'Bold' : 'Linear'}
          />
        </View>
      )}

      {/* Toggle checkbox */}
      {variant === BUTTON_VARIANTS.TOGGLE && showCheckbox && (
        <View
          style={{
            width: wp(20),
            height: wp(20),
            borderRadius: wp(10),
            borderWidth: 1,
            borderColor: colors.secondary,
            backgroundColor: selected
              ? colors.secondary
              : colors.inputBackground,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {selected && (
            <Text
              style={{
                color: colors.white,
                fontSize: fontSize(12),
                fontFamily: typography.bold.fontFamily,
              }}
            >
              ✓
            </Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

export default Button;
