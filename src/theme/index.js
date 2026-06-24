/*
 * Global Theme Configuration
 * Single source of truth for colors, typography, and icons
 */

// ============================================
// RESPONSIVE UTILITIES
// ============================================
import {
  wp,
  hp,
  fontSize,
  spacing,
  borderRadius,
  screenWidth,
  screenHeight,
  isSmallDevice,
  isLargeDevice,
} from '../utils/responsive';

// Diagnostic log to help confirm runtime availability of responsive helpers
try {
  // eslint-disable-next-line no-console
  console.log('[theme] responsive helpers:', {
    wp: typeof wp,
    hp: typeof hp,
    fontSize: typeof fontSize,
    spacing: typeof spacing,
    borderRadius: typeof borderRadius,
  });
} catch (e) {
  // eslint-disable-next-line no-console
  console.warn('[theme] failed to log responsive helpers', e);
}

export {
  wp,
  hp,
  fontSize,
  spacing,
  borderRadius,
  screenWidth,
  screenHeight,
  isSmallDevice,
  isLargeDevice,
};

// ============================================
// COLORS (Consolidated - duplicates merged)
// ============================================
export const colors = {
  // Brand colors (from Figma)
  secondary: '#861B21',

  // Neutral colors (from Figma)
  white: '#FFFFFF',
  gray: '#B1B1B1',
  darkGray: '#898989',
  black: '#000000',

  // Background colors (from Figma)
  bgCream: '#EFE4CC',

  // Input colors (from Figma)
  inputBackground: '#C5B293',
  inputFieldBg: '#C5B293', // Legacy alias
  inputText: '#204342',

  // Status colors (keep for UI states)
  success: '#329118',
  error: '#EF4444',
  warning: '#FACC15',
  info: '#3B82F6',
  starRating: '#E4A70A',

  // Utility colors (keep for overlays, borders)
  border: '#E5E7EB',
  disabled: '#C0C0C0',
  overlayDark: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(255, 255, 255, 0.3)',

  // Gradients (keep for specific UI elements)
  gradient: ['#0F4551', '#061f26'],

  // Legacy colors (for backward compatibility - will be deprecated)
  primary: 'rgba(50, 57, 86, 1)',
  accent: 'rgba(245, 145, 63, 1)',
  grey: 'rgba(0, 0, 0, 0.4)',
  lightGray: '#9CA3AF',
  bgLight: '#F8FAFB',
  bgGray: '#F3F4F6',
  bgDark: '#0B1C2C',
  bgCard: '#FFFFFF',
  loginBackground: '#2E2E2E',
};

// Legacy alias for backward compatibility
export const Colors = colors;

// ============================================
// TYPOGRAPHY - Comprehensive Preset System
// Each preset includes both fontFamily AND fontWeight
// No manual fontWeight needed in components
// ============================================

// Font family variants (kept for backward compatibility)
export const FontFamily = {
  regular: 'Montserrat-Regular',
  medium: 'Montserrat-Medium',
  semibold: 'Montserrat-SemiBold',
  bold: 'Montserrat-Bold',
};

// Complete text style presets
// Use these directly in components: style={typography.h1} or style={[typography.semibold, {fontSize: 14}]}
export const typography = {
  // Headers hierarchy - use for screen titles, section headers
  h1: {
    fontFamily: 'Montserrat-Bold',
    fontWeight: '700',
    fontSize: 32,
    lineHeight: 38,
  },
  h2: {
    fontFamily: 'Montserrat-Bold',
    fontWeight: '700',
    fontSize: 28,
    lineHeight: 34,
  },
  h3: {
    fontFamily: 'Montserrat-SemiBold',
    fontWeight: '600',
    fontSize: 24,
    lineHeight: 30,
  },
  h4: {
    fontFamily: 'Montserrat-SemiBold',
    fontWeight: '600',
    fontSize: 20,
    lineHeight: 26,
  },
  h5: {
    fontFamily: 'Montserrat-SemiBold',
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 24,
  },
  h6: {
    fontFamily: 'Montserrat-Medium',
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 22,
  },

  // Body text - use for paragraphs, descriptions, content
  bodyLarge: {
    fontFamily: 'Montserrat-Regular',
    fontWeight: '400',
    fontSize: 18,
    lineHeight: 26,
  },
  body: {
    fontFamily: 'Montserrat-Regular',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 24,
  },
  bodySmall: {
    fontFamily: 'Montserrat-Regular',
    fontWeight: '400',
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontFamily: 'Montserrat-Regular',
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 16,
  },

  // Weight variants - use for custom sizes with specific weights
  // Example: style={[typography.semibold, {fontSize: 14}]}
  regular: { fontFamily: 'Montserrat-Regular', fontWeight: '400' },
  medium: { fontFamily: 'Montserrat-Medium', fontWeight: '500' },
  semibold: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600' },
  bold: { fontFamily: 'Montserrat-Bold', fontWeight: '700' },

  // Specialized presets - common UI patterns
  button: {
    fontFamily: 'Montserrat-SemiBold',
    fontWeight: '600',
    fontSize: 18,
  },
  buttonSmall: {
    fontFamily: 'Montserrat-SemiBold',
    fontWeight: '600',
    fontSize: 14,
  },
  label: { fontFamily: 'Montserrat-Medium', fontWeight: '500', fontSize: 14 },
  labelSmall: {
    fontFamily: 'Montserrat-Medium',
    fontWeight: '500',
    fontSize: 12,
  },
  price: { fontFamily: 'Montserrat-SemiBold', fontWeight: '600', fontSize: 20 },
  priceSmall: {
    fontFamily: 'Montserrat-SemiBold',
    fontWeight: '600',
    fontSize: 16,
  },
  screenTitle: {
    fontFamily: 'Montserrat-SemiBold',
    fontWeight: '600',
    fontSize: 30,
    lineHeight: 36,
  },
  sectionTitle: {
    fontFamily: 'Montserrat-SemiBold',
    fontWeight: '600',
    fontSize: 18,
    lineHeight: 24,
  },
  cardTitle: {
    fontFamily: 'Montserrat-SemiBold',
    fontWeight: '600',
    fontSize: 16,
    lineHeight: 22,
  },
};

// ============================================
// ICONS (Iconsax)
// ============================================
export * from 'iconsax-react-native';

import * as IconsaxIcons from 'iconsax-react-native';

export const iconDefaults = {
  size: {
    small: 16,
    medium: 24,
    large: 32,
    xlarge: 48,
    default: 24,
  },
  variant: {
    linear: 'Linear',
    outline: 'Outline',
    bold: 'Bold',
    bulk: 'Bulk',
    broken: 'Broken',
    twoTone: 'TwoTone',
    default: 'Linear',
  },
};

export const getIconByName = iconName => {
  if (!iconName || typeof iconName !== 'string') return null;
  return IconsaxIcons[iconName] || null;
};

export const createIconProps = ({ size, variant, color }) => ({
  size: size || iconDefaults.size.default,
  variant: variant || iconDefaults.variant.default,
  ...(color && { color }),
});

// ============================================
// LEGACY EXPORTS (Deprecated - for backward compatibility)
// ============================================

// Legacy font sizes
export const Fonts = {
  xs: fontSize(11),
  sm: fontSize(12),
  md: fontSize(14),
  base: fontSize(16),
  lg: fontSize(18),
  xl: fontSize(22),
  xxl: fontSize(26),
  title: fontSize(32),
};

// Legacy spacing
export const Spacing = {
  xs: spacing(4),
  sm: spacing(8),
  md: spacing(16),
  lg: spacing(24),
  xl: spacing(32),
  xxl: spacing(48),
};

// Legacy text styles
export const Text = {
  screenTitle: {
    fontSize: fontSize(32),
    fontFamily: FontFamily.semibold,
    color: colors.bgDark,
  },
  body: {
    fontSize: fontSize(14),
    fontFamily: FontFamily.regular,
    color: colors.gray,
  },
  caption: {
    fontSize: fontSize(12),
    fontFamily: FontFamily.regular,
    color: colors.lightGray,
  },
  button: {
    fontSize: fontSize(18),
    fontFamily: FontFamily.semibold,
    color: colors.white,
  },
};

// Legacy button styles
export const ButtonStyles = {
  primary: {
    backgroundColor: colors.secondary,
    height: 50,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  secondary: {
    borderWidth: 1,
    borderColor: colors.secondary,
    height: 50,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  google: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
};

// Legacy input styles
export const InputStyles = {
  base: {
    backgroundColor: colors.inputBackground,
    padding: 15,
    borderRadius: 10,
    justifyContent: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: 10,
  },
  inputField: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: Fonts.base,
    color: colors.inputText,
    padding: 0,
    margin: 0,
  },
};

// Legacy auth layout styles
export const AuthLayoutStyles = {
  container: {
    flex: 1,
    minHeight: 800,
  },
  baseBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 350,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.overlayDark,
  },
  cardWrapper: {
    flex: 1,
    marginTop: 120,
  },
  cardBackground: {
    flex: 1,
  },
  formContainer: {
    flex: 1,
    padding: 20,
    paddingBottom: 30,
  },
};

// Legacy helper
export const getFontFamily = fontWeight => {
  if (!fontWeight) return FontFamily.regular;
  const weight = String(fontWeight).toLowerCase();
  if (weight === '400' || weight === 'normal') return FontFamily.regular;
  if (weight === '500') return FontFamily.medium;
  if (weight === '600') return FontFamily.semibold;
  if (weight === '700' || weight === '800' || weight === 'bold')
    return FontFamily.bold;
  return FontFamily.regular;
};

// Icons wrapper
export const icons = {
  iconDefaults,
  getIconByName,
  createIconProps,
};

// ============================================
// MAIN THEME OBJECT
// ============================================
export const theme = {
  // Core
  colors,
  typography,
  FontFamily,

  // Legacy helpers & aliases
  Fonts,
  Spacing,
  Text,
  ButtonStyles,
  InputStyles,
  AuthLayoutStyles,

  // Icons
  icons,
  getIconByName,
  createIconProps,
  iconDefaults,

  // Helpers
  getFontFamily,

  // Responsive utilities (added to default export for compatibility)
  wp,
  hp,
  fontSize,
  spacing,
  borderRadius,
  screenWidth,
  screenHeight,
  isSmallDevice,
  isLargeDevice,
};

export default theme;
