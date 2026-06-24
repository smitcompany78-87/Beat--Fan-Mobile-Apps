/**
 * EventCarousel Component
 * Reusable carousel component for displaying events with swiper and pagination
 */

import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import FastImage from 'react-native-fast-image';
import Swiper from 'react-native-swiper';
import { colors, typography, wp, hp, fontSize, borderRadius, spacing } from '../../theme';
import { useTranslation } from '../../hooks/useTranslation';
import Button, { BUTTON_VARIANTS } from './Button';

const { width: screenWidth } = Dimensions.get('window');

const EventCarousel = ({
  data,
  onBuyTicketPress,
  onViewDetailsPress,
  style,
  height = hp(261),
  autoplay = true,
  autoplayTimeout = 3,
  showPagination = true,
}) => {
  const { t } = useTranslation();
  const [activeSlide, setActiveSlide] = useState(0);
  const swiperRef = useRef(null);

  const renderCarouselItem = ({ item }) => (
    <View style={[styles.carouselItem, { height }]}>
      <FastImage
        source={item.image}
        style={styles.carouselImage}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View style={styles.carouselOverlay}>
        <Text style={styles.carouselDate}>{item.date}</Text>
        <Text style={styles.carouselTitle}>{item.title}</Text>
        <View style={styles.carouselButtons}>
          <Button
            variant={BUTTON_VARIANTS.SECONDARY}
            title={t('events.buyTicket')}
            onPress={() => onBuyTicketPress?.(item)}
            size="medium"
            style={styles.buyTicketBtn}
          />
          <Button
            variant={BUTTON_VARIANTS.PRIMARY}
            title={t('events.viewDetails')}
            onPress={() => onViewDetailsPress?.(item)}
            size="medium"
            style={styles.viewDetailsBtn}
          />
        </View>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, style]}>
      <Swiper
        ref={swiperRef}
        showsPagination={false}
        autoplay={autoplay}
        autoplayTimeout={autoplayTimeout}
        loop={true}
        onIndexChanged={index => setActiveSlide(index)}
        style={[styles.swiper, { height }]}
      >
        {data.map(item => renderCarouselItem({ item }))}
      </Swiper>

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
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing(30),
    position: 'relative',
  },
  swiper: {
    height: hp(261),
  },
  carouselItem: {
    width: screenWidth - wp(48),
    height: hp(261),
    borderRadius: borderRadius(12),
    overflow: 'hidden',
    marginHorizontal: spacing(24),
  },
  carouselImage: {
    width: '100%',
    height: '100%',
  },
  carouselOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing(20),
  },
  carouselDate: {
    ...typography.body,
    color: colors.white,
    marginBottom: spacing(8),
  },
  carouselTitle: {
    ...typography.h1,
    color: colors.white,
    textAlign: 'center',
    marginBottom: spacing(20),
  },
  carouselButtons: {
    flexDirection: 'row',
    gap: spacing(12),
  },
  buyTicketBtn: {
    backgroundColor: colors.white,
    paddingVertical: spacing(10),
    paddingHorizontal: spacing(24),
    borderRadius: borderRadius(12),
    minWidth: wp(120),
    alignItems: 'center',
  },
  buyTicketText: {
    ...typography.label,
    color: colors.loginBackground,
  },
  viewDetailsBtn: {
    backgroundColor: colors.secondary,
    paddingVertical: spacing(10),
    paddingHorizontal: spacing(24),
    borderRadius: borderRadius(12),
    minWidth: wp(120),
    alignItems: 'center',
  },
  viewDetailsText: {
    ...typography.label,
    color: colors.white,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing(16),
    gap: spacing(8),
  },
  paginationDot: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
    backgroundColor: 'rgba(46, 46, 46, 0.3)',
  },
  paginationDotActive: {
    backgroundColor: colors.secondary,
  },
});

export default EventCarousel;
