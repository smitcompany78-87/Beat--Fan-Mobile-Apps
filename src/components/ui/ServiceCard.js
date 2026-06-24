import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  colors,
  typography,
  wp,
  hp,
  fontSize,
  borderRadius,
  spacing,
} from '../../theme';
import KebabMenu, { KebabMenuButton } from './KebabMenu';
import { useTranslation } from '../../hooks/useTranslation';
import { secureImageUri } from '../../utils/helpers';

/**
 * ServiceCard Component
 * A card for displaying provider services with labeled info (Service Name, Category, Status)
 *
 * @param {Object} item - Service data object (API shape)
 * @param {string} item.title - Name/title of the service
 * @param {string} item.category_name - Category name (e.g., Artists)
 * @param {string} item.status - Status of the service (e.g., active, inactive)
 * @param {Array} item.attachments - Array of attachment objects with `attachment_url`
 * @param {Function} onPress - Callback when card is pressed
 * @param {Function} onEdit - Callback when edit is selected from menu
 * @param {Function} onDeactivate - Callback when deactivate is selected from menu
 * @param {Function} onDelete - Callback when delete is selected from menu
 */
// ──────────────────────────────────────────────
// Skeleton Block (static style like SubscriptionScreen)
// ──────────────────────────────────────────────
const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

// ──────────────────────────────────────────────
// ServiceCard Skeleton (exported for use in screens)
// ──────────────────────────────────────────────
export const ServiceCardSkeleton = () => (
  <View style={styles.skeletonCardContainer}>
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <SkeletonBlock style={styles.skeletonImage} />
      </View>

      <View style={styles.cardInfo}>
        <View style={styles.infoColumn}>
          <SkeletonBlock style={styles.skeletonLabel} />
          <SkeletonBlock style={styles.skeletonValuePrimary} />
        </View>

        <View style={styles.infoColumn}>
          <SkeletonBlock style={styles.skeletonLabel} />
          <SkeletonBlock style={styles.skeletonValueSecondary} />
        </View>

        <View style={styles.infoColumn}>
          <SkeletonBlock style={styles.skeletonLabel} />
          <SkeletonBlock style={styles.skeletonValueTertiary} />
        </View>

        <View style={styles.skeletonMenuColumn}>
          <SkeletonBlock style={styles.skeletonMenuDot} />
        </View>
      </View>
    </View>
  </View>
);

// ──────────────────────────────────────────────
// ServiceCard Component
// ──────────────────────────────────────────────
const ServiceCard = ({ item, onPress, onEdit, onDeactivate, onDelete }) => {
  const { t } = useTranslation();
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPosition, setMenuPosition] = useState({});

  const handleMenuPress = buttonPosition => {
    setMenuPosition({
      top: buttonPosition.y + buttonPosition.height,
      right: wp(14),
    });
    setMenuVisible(true);
  };

  const handleCloseMenu = () => {
    setMenuVisible(false);
  };

  const menuItems = [
    {
      label: t('provider.serviceDetail.edit'),
      onPress: () => onEdit?.(item),
    },
    {
      label: t('provider.serviceDetail.deactivate'),
      onPress: () => onDeactivate?.(item),
    },
    {
      label: t('provider.serviceDetail.delete'),
      onPress: () => onDelete?.(item),
    },
  ];

  return (
    <View style={styles.cardContainer}>
      <TouchableOpacity
        style={styles.card}
        onPress={() => onPress && onPress(item)}
        activeOpacity={0.9}
      >
        {/* Service Image */}
        <View style={styles.imageContainer}>
          <FastImage
            source={
              item?.attachments && item.attachments.length > 0
                ? { uri: secureImageUri(item.attachments[0].attachment_url) }
                : require('../../assets/login-bg.png')
            }
            style={styles.cardImage}
            resizeMode={FastImage.resizeMode.cover}
          />
          <View style={styles.imageOverlay} />
        </View>

        {/* Card Info */}
        <View style={styles.cardInfo}>
          {/* Service Name Column */}
          <View style={styles.infoColumn}>
            <Text style={styles.label}>
              {t('provider.serviceDetail.serviceName')}
            </Text>
            <Text style={styles.value}>{item.title || item.serviceName}</Text>
          </View>

          {/* Category Column */}
          <View style={styles.infoColumn}>
            <Text style={styles.label}>
              {t('provider.serviceDetail.category')}
            </Text>
            <Text style={styles.value}>
              {item.category_name || item.category}
            </Text>
          </View>

          {/* Status Column */}
          <View style={styles.infoColumnLast}>
            <Text style={styles.label}>{t('filter.status')}</Text>
            <Text style={styles.value}>{item.status}</Text>
          </View>

          {/* Menu Button (Kebab) */}
          <KebabMenuButton onPress={handleMenuPress} />
        </View>
      </TouchableOpacity>

      {/* Kebab Menu Dropdown */}
      <KebabMenu
        visible={menuVisible}
        onClose={handleCloseMenu}
        items={menuItems}
        position={menuPosition}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    position: 'relative',
  },
  skeletonCardContainer: {
    position: 'relative',
    marginBottom: hp(16),
  },
  card: {
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(10),
    overflow: 'hidden',
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.11,
    shadowRadius: 7,
    elevation: 5,
  },
  imageContainer: {
    width: '100%',
    height: hp(140),
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: borderRadius(10),
    borderTopRightRadius: borderRadius(10),
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderTopLeftRadius: borderRadius(10),
    borderTopRightRadius: borderRadius(10),
  },
  cardInfo: {
    flexDirection: 'row',
    paddingHorizontal: wp(14),
    paddingVertical: hp(16),
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  infoColumn: {
    flex: 1,
    marginRight: wp(12),
  },
  infoColumnLast: {
    flex: 1,
    marginRight: 0,
  },
  label: {
    ...typography.medium,
    fontSize: fontSize(14),
    lineHeight: hp(17),
    color: colors.secondary,
    marginBottom: hp(4),
  },
  value: {
    ...typography.medium,
    fontSize: fontSize(14),
    lineHeight: hp(17),
    color: colors.loginBackground,
  },
  menuColumn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  skeletonBlock: {
    backgroundColor: 'rgba(239, 228, 204, 0.22)',
    borderRadius: borderRadius(12),
  },
  skeletonImage: {
    width: '100%',
    height: '100%',
    borderTopLeftRadius: borderRadius(10),
    borderTopRightRadius: borderRadius(10),
  },
  skeletonLabel: {
    width: wp(56),
    height: hp(12),
    marginBottom: hp(6),
  },
  skeletonValuePrimary: {
    width: wp(74),
    height: hp(16),
    borderRadius: borderRadius(4),
  },
  skeletonValueSecondary: {
    width: wp(64),
    height: hp(16),
    borderRadius: borderRadius(4),
  },
  skeletonValueTertiary: {
    width: wp(50),
    height: hp(16),
    borderRadius: borderRadius(4),
  },
  skeletonMenuColumn: {
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginLeft: wp(8),
    paddingTop: hp(2),
  },
  skeletonMenuDot: {
    width: wp(18),
    height: hp(18),
    borderRadius: borderRadius(9),
  },
});

export default ServiceCard;
