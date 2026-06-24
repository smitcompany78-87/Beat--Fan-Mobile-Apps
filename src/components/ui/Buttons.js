/**
 * Button Components (Backward Compatibility Layer)
 * Re-exports from unified Button component for backward compatibility
 *
 * This file maintains the existing API while using the new unified Button component
 *
 * Recommended: Use the unified Button component directly:
 * import Button, { BUTTON_VARIANTS, BUTTON_SIZES } from './Button';
 */

import React from 'react';
import Button, { BUTTON_VARIANTS, BUTTON_SIZES } from './Button';

/**
 * Primary Button - Solid secondary background, white text
 * @deprecated Use Button with variant="primary" instead
 */
export const PrimaryButton = ({
  title,
  onPress,
  style,
  textStyle,
  disabled = false,
  loading = false,
  activeOpacity = 0.8,
}) => {
  return (
    <Button
      title={title}
      onPress={onPress}
      variant={BUTTON_VARIANTS.PRIMARY}
      size={BUTTON_SIZES.LARGE}
      disabled={disabled}
      loading={loading}
      activeOpacity={activeOpacity}
      style={[{ marginBottom: 16 }, style]}
      textStyle={textStyle}
    />
  );
};

/**
 * Secondary Button - Outlined border, secondary text
 * @deprecated Use Button with variant="secondary" instead
 */
export const SecondaryButton = ({
  title,
  onPress,
  style,
  textStyle,
  disabled = false,
  loading = false,
  activeOpacity = 0.8,
}) => {
  return (
    <Button
      title={title}
      onPress={onPress}
      variant={BUTTON_VARIANTS.SECONDARY}
      size={BUTTON_SIZES.LARGE}
      disabled={disabled}
      loading={loading}
      activeOpacity={activeOpacity}
      style={[{ marginBottom: 16 }, style]}
      textStyle={textStyle}
    />
  );
};

/**
 * Google Authentication Button - Social login with Google icon
 * @deprecated Use Button with variant="social" and iconSource instead
 */
export const GoogleButton = ({
  title,
  onPress,
  style,
  textStyle,
  disabled = false,
  loading = false,
  activeOpacity = 0.8,
}) => {
  return (
    <Button
      title={title}
      onPress={onPress}
      variant={BUTTON_VARIANTS.SOCIAL}
      size={BUTTON_SIZES.LARGE}
      disabled={disabled}
      loading={loading}
      activeOpacity={activeOpacity}
      iconSource={require('../../assets/google_logo.png')}
      iconPosition="left"
      style={[ style]}
      textStyle={textStyle}
    />
  );
};

/**
 * Link Button - Text only, no container
 * @deprecated Use Button with variant="link" instead
 */
export const LinkButton = ({
  title,
  onPress,
  style,
  textStyle,
  disabled = false,
  activeOpacity = 0.8,
  size = BUTTON_SIZES.MEDIUM, // Default to medium for smaller text
}) => {
  return (
    <Button
      title={title}
      onPress={onPress}
      variant={BUTTON_VARIANTS.LINK}
      size={size}
      disabled={disabled}
      activeOpacity={activeOpacity}
      style={style}
      textStyle={textStyle}
    />
  );
};

// Re-export the unified Button component and constants
export { default as Button, BUTTON_VARIANTS, BUTTON_SIZES } from './Button';
