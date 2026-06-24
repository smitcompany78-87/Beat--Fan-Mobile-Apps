/**
 * ProviderCard Component
 * Reusable card for displaying provider information in browse screen
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import {
  colors,
  typography,
  createIconProps,
  iconDefaults,
  getIconByName,
  wp,
  hp,
  fontSize,
  borderRadius,
  Location,
  Global,
  spacing,
} from '../../theme';

import Button, { BUTTON_VARIANTS } from './Button';
import { useTranslation } from '../../hooks/useTranslation';

// ──────────────────────────────────────────────
// Skeleton Block (static style like SubscriptionScreen)
// ──────────────────────────────────────────────
const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

// ──────────────────────────────────────────────
// ProviderCard Skeleton (exported for use in screens)
// ──────────────────────────────────────────────
export const ProviderCardSkeleton = () => (
  <View style={styles.skeletonCardWrap}>
    <View style={[styles.card, { minHeight: hp(189) }]}>
      <View style={styles.cardContent}>
        <View style={styles.avatarContainer}>
          <SkeletonBlock style={styles.skeletonAvatarFrame} />
          <SkeletonBlock style={styles.skeletonAvatarCircle} />
        </View>
        <View style={styles.infoContainer}>
          <SkeletonBlock style={styles.skeletonTypeBadge} />
          <SkeletonBlock style={styles.skeletonName} />
          <SkeletonBlock style={styles.skeletonCategory} />
          <SkeletonBlock style={styles.skeletonLocation} />
          <SkeletonBlock style={styles.skeletonActivity} />
        </View>
      </View>
    </View>
  </View>
);

// ──────────────────────────────────────────────
// ProviderCard Component
// ──────────────────────────────────────────────
const ProviderCard = ({
  name,
  type,
  category,
  location,
  activity,
  style,
  provider,
  onViewProfile,
}) => {
  const navigation = useNavigation();
  const { t } = useTranslation();

  const handleViewProfile = () => {
    const providerData = provider || {
      name,
      type,
      category,
      location,
      activity,
    };
    navigation.navigate('ProviderProfileDetails', {
      providerId: providerData.id,
      provider: providerData,
    });
  };

  const Camera = getIconByName('Camera');

  const toImageUri = val => {
    if (!val) return null;
    if (typeof val === 'string') return val;
    if (val?.uri) return val.uri;
    return null;
  };

  const imageUrl =
    toImageUri(provider?.user_detail?.image) || toImageUri(provider?.image);

  return (
    <View style={[styles.card, style]}>
      <View style={styles.cardContent}>
        {/* Left - Avatar */}
        <View style={styles.avatarContainer}>
          <View style={[styles.avatar, { overflow: 'hidden' }]}>
            {imageUrl ? (
              <FastImage
                source={{ uri: imageUrl, priority: FastImage.priority.normal }}
                style={{ width: '100%', height: '100%' }}
                resizeMode={FastImage.resizeMode.cover}
              />
            ) : Camera ? (
              <Camera
                {...createIconProps({
                  size: iconDefaults.size.large,
                  variant: iconDefaults.variant.bold,
                  color: colors.inputText,
                })}
              />
            ) : null}
          </View>
        </View>

        {/* Right - Info */}
        <View style={styles.infoContainer}>
          <View style={styles.textBlockContainer}>
            {/* Type Badge */}
            <View style={styles.typeBadge}>
              <Text style={styles.typeBadgeText}>{type}</Text>
            </View>

            {/* Name */}
            {!!name && <Text style={styles.providerName}>{name}</Text>}

            {/* Meta */}
            <View style={styles.metaContainer}>
              {!!location && <Text style={styles.location}>{location}</Text>}
              {!!activity && <Text style={styles.activity}>{activity}</Text>}
            </View>
          </View>

          {/* View Profile Button */}
          <Button
            title={t('provider.serviceDetail.viewProfile')}
            onPress={handleViewProfile}
            variant={BUTTON_VARIANTS.PRIMARY}
            size="small"
            style={styles.viewProfileButton}
            textStyle={styles.viewProfileText}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  skeletonCardWrap: {
    marginBottom: hp(16),
  },
  card: {
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(12),
    padding: spacing(16),
    minHeight: hp(189),
  },
  cardContent: {
    flexDirection: 'row',
    gap: spacing(16),
  },
  avatarContainer: {
    width: wp(165),
    height: hp(157),
    backgroundColor: 'rgba(239, 228, 204, 0.2)',
    borderRadius: borderRadius(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: wp(114),
    height: wp(114),
    borderRadius: wp(57),
    backgroundColor: colors.inputBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  textBlockContainer: {
    paddingHorizontal: spacing(4),
  },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingVertical: spacing(6),
    paddingHorizontal: spacing(12),
    borderRadius: borderRadius(7.7),
    borderWidth: 1,
    borderColor: colors.inputText,
    backgroundColor: 'transparent',
    marginBottom: spacing(8),
  },
  typeBadgeText: {
    fontFamily: typography.medium.fontFamily,
    fontWeight: typography.medium.fontWeight,
    fontSize: fontSize(8.8),
    color: colors.inputText,
  },
  providerName: {
    fontFamily: typography.medium.fontFamily,
    fontWeight: typography.medium.fontWeight,
    fontSize: typography.bodySmall.fontSize,
    color: colors.black,
    textAlign: 'left',
    marginTop: spacing(10),
  },
  metaContainer: {},
  location: {
    fontFamily: typography.medium.fontFamily,
    fontWeight: typography.medium.fontWeight,
    fontSize: typography.bodySmall.fontSize,
    color: colors.black,
    textAlign: 'left',
    marginTop: spacing(10),
  },
  activity: {
    fontFamily: typography.medium.fontFamily,
    fontWeight: typography.medium.fontWeight,
    fontSize: typography.bodySmall.fontSize,
    color: colors.black,
    textAlign: 'left',
    marginTop: spacing(10),
  },
  viewProfileButton: {
    alignSelf: 'flex-start',
    height: hp(32),
    paddingVertical: spacing(8),
    paddingHorizontal: spacing(16),
    borderRadius: borderRadius(10.76),
    marginTop: spacing(16),
  },
  viewProfileText: {
    fontFamily: typography.medium.fontFamily,
    fontWeight: typography.medium.fontWeight,
    fontSize: fontSize(12.3),
  },
  skeletonBlock: {
    backgroundColor: 'rgba(239, 228, 204, 0.22)',
    borderRadius: borderRadius(12),
  },
  skeletonAvatarFrame: {
    width: '100%',
    height: '100%',
    borderRadius: borderRadius(10),
    position: 'absolute',
  },
  skeletonAvatarCircle: {
    width: wp(114),
    height: wp(114),
    borderRadius: wp(57),
  },
  skeletonTypeBadge: {
    width: wp(70),
    height: hp(22),
    borderRadius: borderRadius(7.7),
    marginBottom: hp(8),
  },
  skeletonName: {
    width: '82%',
    height: hp(16),
    marginBottom: hp(12),
  },
  skeletonCategory: {
    width: '58%',
    height: hp(14),
    marginBottom: hp(12),
  },
  skeletonLocation: {
    width: '66%',
    height: hp(14),
    marginBottom: hp(12),
  },
  skeletonActivity: {
    width: '72%',
    height: hp(14),
    marginBottom: hp(12),
  },
});

export default ProviderCard;
