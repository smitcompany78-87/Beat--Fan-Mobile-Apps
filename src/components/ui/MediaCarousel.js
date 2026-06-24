/**
 * MediaCarousel Component
 * Carousel component for displaying mixed media (images and videos)
 * Uses react-native-reanimated-carousel for smooth 60fps animations
 */

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import Carousel from 'react-native-reanimated-carousel';
import { useSharedValue, runOnJS } from 'react-native-reanimated';
import { colors, typography, wp, hp, spacing, borderRadius, fontSize } from '../../theme';

// Import Video conditionally to prevent crashes
let Video = null;
try {
  Video = require('react-native-video').default;
} catch (error) {
  console.log('Video component not available:', error);
}

const { width: screenWidth } = Dimensions.get('window');

const MediaCarousel = React.memo(({
  data,
  style,
  height = hp(261),
  showPagination = true,
  autoPlay = false,
  autoPlayInterval = 3000,
  loop = false,
  userType = 'customer',
  onFavoritePress,
  isFavorite = false,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [playingStates, setPlayingStates] = useState({});
  const progressValue = useSharedValue(0);

  // Update active slide index when carousel progresses
  const onProgressChange = useCallback((_, absoluteProgress) => {
    progressValue.value = absoluteProgress;
    const index = Math.round(absoluteProgress);
    if (index !== activeSlide && index >= 0 && index < data.length) {
      runOnJS(setActiveSlide)(index);
    }
  }, [activeSlide, data.length, progressValue]);

  const handlePlayVideo = useCallback(index => {
    if (Video) {
      setPlayingStates(prev => ({
          ...prev,
          [index]: true,
      }));
    }
  }, []);

  const handleVideoEnd = useCallback(index => {
    setPlayingStates(prev => ({
      ...prev,
      [index]: false,
    }));
  }, []);

  const handleVideoError = useCallback((index, error) => {
    console.log('Video error:', error);
    setPlayingStates(prev => ({
      ...prev,
      [index]: false,
    }));
  }, []);

  const renderMediaItem = useCallback(({ item, index }) => {
    const isPlaying = playingStates[index];
    const isVideo = item.type === 'video';

    return (
      <View style={[styles.mediaItem, { height }]}>
        {/* Media Content with Gradient Overlays */}
        <View style={styles.mediaWrapper}>
          {isVideo && isPlaying && Video ? (
            <Video
              source={item.source}
              style={styles.mediaContent}
              controls={true}
              resizeMode="cover"
              onEnd={() => handleVideoEnd(index)}
              onError={error => handleVideoError(index, error)}
            />
          ) : (
            <FastImage
              source={item.source}
              style={styles.mediaContent}
              resizeMode={FastImage.resizeMode.cover}
            />
          )}
          
          {/* Gradient Overlays - Top and Bottom */}
          <LinearGradient
            colors={['rgba(0, 0, 0, 0.65)', 'transparent']}
            style={styles.gradientTop}
          />
          <LinearGradient
            colors={['transparent', 'rgba(0, 0, 0, 0.65)']}
            style={styles.gradientBottom}
          />
        </View>

        {/* Top overlay buttons - only show when not playing video */}
        {(!isVideo || !isPlaying) && (
          <View style={styles.topOverlay}>
            <TouchableOpacity
              style={styles.overlayButton}
              activeOpacity={0.7}
              onPress={() => onFavoritePress?.(item)}
            >
              <FastImage
                source={require('../../assets/heart.png')}
                style={{
                  width: 14,
                  height: 14,
                  tintColor: isFavorite
                    ? userType === 'provider'
                      ? colors.secondary
                      : colors.white
                    : colors.white,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.overlayButton} activeOpacity={0.7}>
              <FastImage
                source={require('../../assets/share.png')}
                style={{ width: 14, height: 14, tintColor: colors.white }}
              />
            </TouchableOpacity>
          </View>
        )}

        {/* Play button overlay - only show for videos when not playing */}
        {isVideo && !isPlaying && (
          <TouchableOpacity
            style={styles.playButtonContainer}
            onPress={() => handlePlayVideo(index)}
            activeOpacity={0.8}
          >
            <View style={styles.playButton}>
              <Text style={styles.playIcon}>▶</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>
    );
  }, [playingStates, height, handleVideoEnd, handleVideoError, handlePlayVideo, isFavorite, userType, onFavoritePress]);

  return (
    <View style={[styles.container, style]}>
      <Carousel
        width={screenWidth - wp(48)} // Full width minus padding (24px each side)
        height={height}
        data={data}
        renderItem={renderMediaItem}
        onProgressChange={onProgressChange}
        autoPlay={autoPlay}
        autoPlayInterval={autoPlayInterval}
        loop={loop}
        pagingEnabled={true}
        snapEnabled={true}
        style={styles.carousel}
        panGestureHandlerProps={{
          activeOffsetX: [-10, 10],
        }}
      />

      {showPagination && (
        <View style={styles.pagination}>
          {data.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                index === activeSlide && styles.paginationDotActive,
              ]}
            />
          ))}
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing(16),
    alignItems: 'center',
  },
  carousel: {
    alignSelf: 'center',
  },
  mediaItem: {
    width: screenWidth - wp(48),
    height: hp(261),
    justifyContent: 'center',
    alignItems: 'center',
  },
  mediaWrapper: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius(12),
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  mediaContent: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius(12),
  },
  gradientTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: hp(60),
    borderTopLeftRadius: borderRadius(12),
    borderTopRightRadius: borderRadius(12),
  },
  gradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: hp(60),
    borderBottomLeftRadius: borderRadius(12),
    borderBottomRightRadius: borderRadius(12),
  },
  topOverlay: {
    position: 'absolute',
    top: spacing(10),
    right: spacing(10),
    flexDirection: 'row',
    gap: spacing(8),
    zIndex: 10,
  },
  overlayButton: {
    width: wp(28),
    height: wp(28),
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: borderRadius(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayIcon: {
    fontSize: fontSize(14),
    color: colors.white,
  },
  playButtonContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [
      { translateX: -wp(33.5) },
      { translateY: -wp(33.5) },
    ],
    zIndex: 10,
  },
  playButton: {
    width: wp(67),
    height: wp(67),
    borderRadius: wp(67) / 2,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderWidth: 1,
    borderColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    ...typography.bold,
    fontSize: fontSize(28),
    color: colors.white,
    marginLeft: spacing(4),
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing(16),
    gap: spacing(8),
  },
  paginationDot: {
    width: wp(7.27),
    height: wp(7.27),
    borderRadius: wp(7.27) / 2,
    backgroundColor: 'rgba(46, 46, 46, 0.3)',
  },
  paginationDotActive: {
    backgroundColor: colors.secondary, // #861B21
    width: wp(7.27),
    height: wp(7.27),
  },
});

export default MediaCarousel;
