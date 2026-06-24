import { Dimensions, PixelRatio } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions for design (iPhone 11 Pro)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 812;

/**
 * Convert design width to responsive width
 * @param {number} size - Size in pixels from design
 * @returns {number} - Scaled size
 */
export const wp = size => {
  return (SCREEN_WIDTH / BASE_WIDTH) * size;
};

/**
 * Convert design height to responsive height
 * @param {number} size - Size in pixels from design
 * @returns {number} - Scaled size
 */
export const hp = size => {
  return (SCREEN_HEIGHT / BASE_HEIGHT) * size;
};

/**
 * Responsive font size
 * @param {number} size - Font size from design
 * @returns {number} - Scaled font size
 */
export const fontSize = size => {
  const scale = SCREEN_WIDTH / BASE_WIDTH;
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

/**
 * Get responsive spacing
 * @param {number} size - Spacing size from design
 * @returns {number} - Scaled spacing
 */
export const spacing = size => {
  return wp(size);
};

/**
 * Get screen dimensions
 */
export const screenWidth = SCREEN_WIDTH;
export const screenHeight = SCREEN_HEIGHT;

/**
 * Check if device is small (width < 375)
 */
export const isSmallDevice = SCREEN_WIDTH < 375;

/**
 * Check if device is large (width >= 414)
 */
export const isLargeDevice = SCREEN_WIDTH >= 414;

/**
 * Responsive border radius
 * @param {number} size - Border radius from design
 * @returns {number} - Scaled border radius
 */
export const borderRadius = size => {
  return wp(size);
};
