/**
 * ProviderProfileDetailsScreen Component
 * Shows detailed profile information when clicking "View Profile" on a provider card
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Linking,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  colors,
  typography,
  wp,
  hp,
  fontSize,
  spacing,
  borderRadius,
  Profile2User,
  Music,
  Location,
  VoiceCricle,
  Call,
  Sms,
  InfoCircle,
  Link,
} from '../../../theme';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { useTranslation } from '../../../hooks/useTranslation';
import { useGetProviderDetailsQuery } from '../../../features/provider/providerApi';
import { useAuth } from '../../../context/AuthContext';
import { secureImageUri } from '../../../utils/helpers';

const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

const ProviderProfileDetailsSkeleton = ({ t }) => (
  <>
    <AutoScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.coverContainer}>
        <SkeletonBlock style={styles.skeletonCover} />
      </View>

      <View style={styles.avatarContainer}>
        <SkeletonBlock style={styles.skeletonAvatar} />
      </View>

      <SkeletonBlock style={styles.skeletonProviderName} />

      <View style={styles.infoCard}>
        <View style={styles.infoGrid}>
          {[
            {
              key: 'type',
              Icon: Profile2User,
              label: t('provider.profileDetails.providerType'),
            },
            {
              key: 'city',
              Icon: Location,
              label: t('provider.profileDetails.city'),
            },
            {
              key: 'activity',
              Icon: Music,
              label: t('provider.profileDetails.activityType'),
            },
            {
              key: 'instrument',
              Icon: VoiceCricle,
              label: t('provider.profileDetails.instrument'),
            },
          ].map(({ key, Icon, label }) => (
            <View key={key} style={styles.infoItem}>
              <Icon size={22} color={colors.secondary} variant="Bold" />
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>{label}</Text>
                <SkeletonBlock style={styles.skeletonInfoValue} />
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <InfoCircle size={22} color={colors.secondary} variant="Bold" />
          <Text style={styles.sectionTitle}>
            {t('provider.profileDetails.about')}
          </Text>
        </View>
        <SkeletonBlock style={styles.skeletonSectionLine} />
        <SkeletonBlock
          style={[styles.skeletonSectionLine, styles.skeletonSectionLineShort]}
        />
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { marginLeft: 0 }]}>
            {t('provider.profileDetails.previousWork')}
          </Text>
        </View>
        <SkeletonBlock style={styles.skeletonSectionLine} />
        <SkeletonBlock
          style={[styles.skeletonSectionLine, styles.skeletonSectionLineMedium]}
        />
      </View>

      <View style={styles.mediaTabsContainer}>
        <View style={styles.mediaTabs}>
          {['images', 'videos', 'audio'].map((tab, index) => (
            <View
              key={tab}
              style={[styles.mediaTab, index === 0 && styles.activeMediaTab]}
            >
              <Text
                style={[
                  styles.mediaTabText,
                  index === 0 && styles.activeMediaTabText,
                ]}
              >
                {t(`provider.profileDetails.mediaTabs.${tab}`)}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.mediaGallery}>
          <SkeletonBlock style={styles.skeletonMediaItem} />
          <SkeletonBlock style={styles.skeletonMediaItem} />
          <SkeletonBlock style={styles.skeletonMediaItem} />
        </View>
      </View>

      <View style={styles.contactCard}>
        <View style={styles.contactRow}>
          <View style={styles.contactItem}>
            <Call size={18} color={colors.secondary} variant="Bold" />
            <SkeletonBlock style={styles.skeletonContactText} />
          </View>
          <View style={styles.contactItem}>
            <Sms size={18} color={colors.secondary} variant="Bold" />
            <SkeletonBlock style={styles.skeletonContactText} />
          </View>
        </View>
        <View style={styles.contactDivider} />
        <SkeletonBlock style={styles.skeletonSocialLine} />
      </View>

      <View style={styles.bottomSpacer} />
    </AutoScrollView>

    <View style={styles.bottomBar}>
      <Button
        title={t('provider.profileDetails.whatsappContact')}
        variant={BUTTON_VARIANTS.PRIMARY}
        onPress={() => { }}
        style={styles.confirmButton}
      />
    </View>
  </>
);

const ProviderProfileDetailsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { t } = useTranslation();
  const [activeMediaTab, setActiveMediaTab] = useState('images');

  // Track when images have finished loading for granular skeleton
  const [coverLoaded, setCoverLoaded] = useState(false);
  const [avatarLoaded, setAvatarLoaded] = useState(false);
  const [mediaLoaded, setMediaLoaded] = useState({});

  // Safety timeout — force images to show after 3s even if onLoad never fires
  useEffect(() => {
    if (!provider) return;
    const timeout = setTimeout(() => {
      if (!coverLoaded) {
        setCoverLoaded(true);
      }
      if (!avatarLoaded) {
        setAvatarLoaded(true);
      }
    }, 3000);
    return () => clearTimeout(timeout);
  }, [provider, coverLoaded, avatarLoaded]);

  // Get provider ID and local media from route params
  const providerId = route.params?.providerId || route.params?.provider?.id;
  const localMedia = route.params?.localMedia || {};

  const { user } = useAuth();

  // RTK Query - get provider details by ID (detailed endpoint)
  const {
    data: providerResponse,
    isLoading,
    isFetching,
    error,
  } = useGetProviderDetailsQuery(providerId, {
    skip: !providerId,
  });

  // Transform API provider data to match the screen's expected format
  const transformProviderData = (apiProvider, localMedia = {}) => {
    if (!apiProvider) return null;

    // API returns a top-level object under `data` — ensure we handle both shapes
    const p = apiProvider.user_detail ? apiProvider : apiProvider;
    const userDetail = apiProvider.user_detail || apiProvider.userDetail || {};

    const name =
      apiProvider.name ||
      apiProvider.provider_name ||
      apiProvider.user_detail?.name ||
      '';

    const rawType = (
      userDetail.provider_type ||
      apiProvider.provider_type ||
      apiProvider.type ||
      ''
    ).toString();
    const type = rawType
      ? rawType === 'individual'
        ? t('provider.browse.individualShort')
        : rawType === 'band'
          ? t('provider.browse.band')
          : t('provider.browse.companyShort')
      : '';

    const city =
      userDetail.city || apiProvider.city || apiProvider.location || '';

    const activityType =
      userDetail.activity_type || apiProvider.activity_type || '';

    const instrument = Array.isArray(userDetail.instruments)
      ? userDetail.instruments.join(', ')
      : userDetail.instruments || apiProvider.instruments || '';

    const about =
      userDetail.bio || apiProvider.bio || apiProvider.description || '';

    const previousWork =
      userDetail.previous_work ||
      userDetail.previousWork ||
      apiProvider.previous_work ||
      '';

    const phone = userDetail.phone || apiProvider.phone || '';
    const email = userDetail.email || apiProvider.email || '';

    const socialLinks = Array.isArray(userDetail.social_links)
      ? userDetail.social_links
      : userDetail.social_links
        ? [userDetail.social_links]
        : [];

    const attachments = Array.isArray(userDetail.attachments)
      ? userDetail.attachments
        .map(a => secureImageUri(a.attachment_url || a.url))
        .filter(Boolean)
      : [];

    const toImageUri = val => {
      if (!val) return null;
      if (typeof val === 'string') {
        // Pass through the URL as-is — FastImage handles both http and https
        return val;
      }
      if (val?.uri) return val.uri;
      return null;
    };

    const avatarUri = toImageUri(userDetail.image);
    const coverUri = toImageUri(apiProvider.image);

    // Merge local media with fetched data
    const mergedAttachments = localMedia.attachments
      ? [...localMedia.attachments, ...attachments]
      : attachments;

    return {
      name,
      type,
      city,
      activityType,
      instrument,
      about,
      previousWork,
      phone,
      email,
      socialLinks,
      avatar: localMedia.avatar || avatarUri,
      coverImage: localMedia.coverImage || coverUri,
      defaultCoverNeeded: !apiProvider.image && !localMedia.coverImage,
      attachments: mergedAttachments,
    };
  };

  // Prefer API data, fall back to route params ONLY if API has failed, then if the logged-in user is a provider use their profile details
  let rawProvider = providerResponse?.data || null;

  // Only use route params fallback when API has errored and we have no data yet
  if (!rawProvider && error && route.params?.provider) {
    rawProvider = route.params?.provider;
  }

  if (!rawProvider && !isLoading && !isFetching && user?.role === 'provider') {
    // shape a provider-like object from user.user_detail plus user fields
    rawProvider = {
      id: user.id,
      name: user.name,
      type: user.user_detail?.provider_type || user.type,
      location: user.user_detail?.city || '',
      category: user.user_detail?.activity_type || '',
      description: user.user_detail?.bio || '',
      socialMedia: {
        phone: user.user_detail?.phone || user.phone,
        email: user.email,
        instagram: user.user_detail?.social_links?.[0] || null,
      },
      image: user.image,
    };
  }

  const provider = rawProvider ? transformProviderData(rawProvider, localMedia) : null;

  // Force image loaded states when provider data arrives
  if (provider?.coverImage && !coverLoaded) {
    setCoverLoaded(true);
  }
  if (provider?.avatar && !avatarLoaded) {
    setAvatarLoaded(true);
  }

  // Full-page skeleton while waiting for API response
  const showFullSkeleton = (isLoading || isFetching) && !provider;

  // Once we have provider data, show real text but keep image skeletons until they load
  // If no image URL exists, immediately consider it "loaded" to avoid stuck skeletons
  const hasCoverImage = provider && !!provider.coverImage;
  const hasAvatarImage = provider && !!provider.avatar;

  // Mark images as loaded if there's no actual image to load (uses fallback View instead)
  useEffect(() => {
    if (provider && !hasCoverImage) {
      setCoverLoaded(true);
    }
  }, [provider, hasCoverImage]);

  useEffect(() => {
    if (provider && !hasAvatarImage) {
      setAvatarLoaded(true);
    }
  }, [provider, hasAvatarImage]);

  const showCoverSkeleton = provider && hasCoverImage && !coverLoaded;
  const showAvatarSkeleton = provider && hasAvatarImage && !avatarLoaded;

  // Open social link
  const openSocialLink = url => {
    if (url) {
      Linking.openURL(url).catch(err =>
        console.warn('Could not open link:', err),
      );
    }
  };

  const SocialLinkItem = ({ url }) => {
    // Extract domain name: e.g. "https://instagram.com/test" -> "instagram"
    const name = url ? url.replace(/https?:\/\//, '').split('.')[0] : url;
    return (
      <TouchableOpacity
        style={styles.socialLinkItem}
        onPress={() => openSocialLink(url)}
        activeOpacity={0.7}
      >
        <Link size={20} color={colors.secondary} variant="Bold" />
        <Text style={styles.socialLinkName} numberOfLines={1}>
          {name}
        </Text>
      </TouchableOpacity>
    );
  };

  const InfoCard = ({ icon: Icon, label, value }) => (
    <View style={styles.infoItem}>
      <Icon size={22} color={colors.secondary} variant="Bold" />
      <View style={styles.infoTextContainer}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  const SectionCard = ({ icon: Icon, title, content }) => (
    <View style={styles.sectionCard}>
      <View style={styles.sectionHeader}>
        {Icon && <Icon size={22} color={colors.secondary} variant="Bold" />}
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <Text style={styles.sectionContent}>{content}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* UnifiedHeader with back button */}
      <UnifiedHeader
        variant="centered"
        title={t('provider.profileDetails.title')}
        showBackButton={true}
        onBackPress={() => navigation.goBack()}
      />

      {showFullSkeleton ? (
        <ProviderProfileDetailsSkeleton t={t} />
      ) : !provider ? (
        <View style={styles.centeredContainer}>
          <Text style={styles.errorText}>
            {t('provider.services.loadError')}
          </Text>
        </View>
      ) : (
        <>
          <AutoScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
          >
            {/* Cover Image */}
            <View style={styles.coverContainer}>
              {showCoverSkeleton ? (
                <SkeletonBlock style={styles.skeletonCover} />
              ) : !provider.coverImage ? (
                <View style={styles.coverImage}>
                  <View style={styles.coverImageFallback} />
                </View>
              ) : (
                <FastImage
                  source={{
                    uri: provider.coverImage,
                    priority: FastImage.priority.high,
                  }}
                  style={styles.coverImage}
                  resizeMode={FastImage.resizeMode.cover}
                  onLoad={() => setCoverLoaded(true)}
                  onError={e => {
                    console.log('Cover image load error', e.nativeEvent);
                    setCoverLoaded(true);
                  }}
                />
              )}
              {!showCoverSkeleton && <View style={styles.coverOverlay} />}
            </View>

            {/* Avatar */}
            <View style={styles.avatarContainer}>
              {showAvatarSkeleton ? (
                <SkeletonBlock style={styles.skeletonAvatar} />
              ) : !provider.avatar ? (
                <View style={[styles.avatar, styles.avatarFallback]} />
              ) : (
                <FastImage
                  source={{
                    uri: provider.avatar,
                    priority: FastImage.priority.high,
                  }}
                  style={styles.avatar}
                  resizeMode={FastImage.resizeMode.cover}
                  onLoad={() => setAvatarLoaded(true)}
                  onError={e => {
                    console.log('Avatar image load error', e.nativeEvent);
                    setAvatarLoaded(true);
                  }}
                />
              )}
            </View>

            {/* Provider Name */}
            <Text style={styles.providerName}>{provider.name}</Text>

            {/* Info Grid */}
            <View style={styles.infoCard}>
              <View style={styles.infoGrid}>
                <InfoCard
                  icon={Profile2User}
                  label={t('provider.profileDetails.providerType')}
                  value={provider.type}
                />
                <InfoCard
                  icon={Location}
                  label={t('provider.profileDetails.city')}
                  value={provider.city}
                />
                <InfoCard
                  icon={Music}
                  label={t('provider.profileDetails.activityType')}
                  value={provider.activityType}
                />
                <InfoCard
                  icon={VoiceCricle}
                  label={t('provider.profileDetails.instrument')}
                  value={provider.instrument}
                />
              </View>
            </View>

            {/* About Section */}
            <SectionCard
              icon={InfoCircle}
              title={t('provider.profileDetails.about')}
              content={provider.about}
            />

            {/* Previous Work Section */}
            <SectionCard
              title={t('provider.profileDetails.previousWork')}
              content={provider.previousWork}
            />

            {/* Media Tabs */}
            <View style={styles.mediaTabsContainer}>
              <View style={styles.mediaTabs}>
                {['images', 'videos', 'audio'].map(tab => (
                  <TouchableOpacity
                    key={tab}
                    style={[
                      styles.mediaTab,
                      activeMediaTab === tab && styles.activeMediaTab,
                    ]}
                    onPress={() => setActiveMediaTab(tab)}
                  >
                    <Text
                      style={[
                        styles.mediaTabText,
                        activeMediaTab === tab && styles.activeMediaTabText,
                      ]}
                    >
                      {t(`provider.profileDetails.mediaTabs.${tab}`)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Media Gallery */}
              <View style={styles.mediaGallery}>
                {provider.attachments && provider.attachments.length > 0 ? (
                  provider.attachments.map((src, index) => {
                    const mediaKey = `media-${index}`;
                    const isMediaLoaded = mediaLoaded[mediaKey];
                    return (
                      <View key={String(index)} style={styles.mediaItem}>
                        {!isMediaLoaded && (
                          <SkeletonBlock
                            style={styles.skeletonMediaItemAbsolute}
                          />
                        )}
                        <FastImage
                          source={{
                            uri: src,
                            priority: FastImage.priority.normal,
                          }}
                          style={styles.mediaImage}
                          resizeMode="cover"
                          onLoad={() =>
                            setMediaLoaded(prev => ({
                              ...prev,
                              [mediaKey]: true,
                            }))
                          }
                          onError={() =>
                            setMediaLoaded(prev => ({
                              ...prev,
                              [mediaKey]: true,
                            }))
                          }
                        />
                      </View>
                    );
                  })
                ) : (
                  <View style={styles.mediaItem}>
                    {provider.defaultCoverNeeded ? (
                      <View style={styles.mediaImage} />
                    ) : (
                      <FastImage
                        source={{
                          uri: provider.coverImage,
                          priority: FastImage.priority.normal,
                        }}
                        style={styles.mediaImage}
                        resizeMode="cover"
                      />
                    )}
                  </View>
                )}
              </View>
            </View>

            {/* Contact Card */}
            <View style={styles.contactCard}>
              <View style={styles.contactRow}>
                <View style={styles.contactItem}>
                  <Call size={18} color={colors.secondary} variant="Bold" />
                  <Text style={[styles.contactText, { fontSize: 12 }]}>
                    {provider.phone}
                  </Text>
                </View>
                <View style={styles.contactItem}>
                  <Sms size={18} color={colors.secondary} variant="Bold" />
                  <Text
                    style={[styles.contactText, { fontSize: 12 }]}
                    numberOfLines={1}
                    ellipsizeMode="tail"
                  >
                    {provider.email}
                  </Text>
                </View>
              </View>
              {provider.socialLinks && provider.socialLinks.length > 0 && (
                <>
                  <View style={styles.contactDivider} />
                  <View style={styles.socialLinksContainer}>
                    {provider.socialLinks.map((link, index) => (
                      <SocialLinkItem key={String(index)} url={link} />
                    ))}
                  </View>
                </>
              )}
            </View>

            {/* Spacer for bottom button */}
            <View style={styles.bottomSpacer} />
          </AutoScrollView>

          {/* Bottom Action Bar */}
          <View style={styles.bottomBar}>
            <Button
              title={t('provider.profileDetails.whatsappContact')}
              variant={BUTTON_VARIANTS.PRIMARY}
              onPress={() => {
                const phone = provider.phone?.replace(/[^0-9]/g, '');
                if (phone) {
                  Linking.openURL(`https://wa.me/${phone}`).catch(err =>
                    console.warn('Could not open WhatsApp:', err),
                  );
                }
              }}
              style={styles.confirmButton}
            />
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: colors.bgCream,
  },
  headerTitle: {
    fontFamily: typography.semibold.fontFamily,
    fontWeight: typography.semibold.fontWeight,
    fontSize: 20,
    color: colors.inputText,
    textAlign: 'center',
  },
  headerRight: {
    width: 40,
  },
  coverContainer: {
    width: '100%',
    height: 192,
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  coverImageFallback: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.inputBackground,
  },
  coverOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderBottomWidth: 3,
    borderBottomColor: colors.secondary,
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: hp(-57),
  },
  avatar: {
    width: wp(114),
    height: wp(114),
    borderRadius: wp(57),
    borderWidth: 3,
    borderColor: colors.secondary,
    backgroundColor: colors.bgCard,
  },
  avatarFallback: {
    backgroundColor: colors.inputBackground,
    borderColor: 'rgba(197, 178, 147, 0.46)',
  },
  providerName: {
    fontFamily: typography.bold.fontFamily,
    fontWeight: typography.bold.fontWeight,
    fontSize: fontSize(16),
    color: colors.inputText,
    textAlign: 'center',
    marginTop: hp(16),
    marginBottom: hp(24),
  },
  infoCard: {
    marginHorizontal: spacing(24),
    marginBottom: hp(16),
    backgroundColor: 'rgba(197, 178, 147, 0.2)',
    borderWidth: 1,
    borderColor: colors.inputBackground,
    borderRadius: borderRadius(24),
    padding: spacing(20),
    shadowColor: colors.inputText,
    // shadowOffset: { width: 0, height: 4 },
    // shadowOpacity: 0.3,
    // shadowRadius: 20,
    // elevation: 5,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  infoItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: hp(16),
  },
  infoTextContainer: {
    marginLeft: spacing(8),
    flex: 1,
  },
  infoTextContainerNoIcon: {
    flex: 1,
  },
  infoLabel: {
    fontFamily: typography.medium.fontFamily,
    fontWeight: typography.medium.fontWeight,
    fontSize: fontSize(14),
    color: colors.secondary,
    marginBottom: hp(4),
  },
  infoValue: {
    fontFamily: typography.semibold.fontFamily,
    fontWeight: typography.semibold.fontWeight,
    fontSize: fontSize(14),
    color: colors.inputText,
  },
  sectionCard: {
    marginHorizontal: spacing(24),
    marginBottom: hp(16),
    backgroundColor: 'rgba(197, 178, 147, 0.2)',
    borderWidth: 1,
    borderColor: colors.inputBackground,
    borderRadius: borderRadius(24),
    padding: spacing(20),
    shadowColor: colors.inputText,
    // shadowOffset: { width: 0, height: 4 },
    // shadowOpacity: 0.3,
    // shadowRadius: 20,
    // elevation: 5,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(12),
  },
  sectionTitle: {
    fontFamily: typography.medium.fontFamily,
    fontWeight: typography.medium.fontWeight,
    fontSize: fontSize(16),
    color: colors.secondary,
    marginLeft: spacing(8),
  },
  sectionContent: {
    fontFamily: typography.semibold.fontFamily,
    fontWeight: typography.semibold.fontWeight,
    fontSize: fontSize(14),
    color: colors.inputText,
    lineHeight: hp(20),
  },
  mediaTabsContainer: {
    marginHorizontal: spacing(24),
    marginBottom: hp(16),
  },
  mediaTabs: {
    flexDirection: 'row',
    marginBottom: hp(12),
  },
  mediaTab: {
    paddingHorizontal: spacing(12),
    paddingVertical: spacing(6),
    marginRight: spacing(8),
  },
  activeMediaTab: {
    backgroundColor: colors.secondary,
    borderRadius: borderRadius(5),
  },
  mediaTabText: {
    fontFamily: typography.medium.fontFamily,
    fontWeight: typography.medium.fontWeight,
    fontSize: fontSize(14),
    color: colors.secondary,
  },
  activeMediaTabText: {
    color: colors.white,
  },
  mediaGallery: {
    flexDirection: 'row',
    gap: spacing(8),
  },
  mediaItem: {
    width: wp(120),
    height: hp(80),
    borderRadius: borderRadius(10),
    overflow: 'hidden',
    position: 'relative',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
  },
  moreOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreText: {
    fontFamily: typography.semibold.fontFamily,
    fontWeight: typography.semibold.fontWeight,
    fontSize: fontSize(18),
    color: colors.white,
  },
  contactCard: {
    marginHorizontal: spacing(24),
    marginBottom: hp(16),
    backgroundColor: 'rgba(197, 178, 147, 0.2)',
    borderWidth: 1,
    borderColor: colors.inputBackground,
    borderRadius: borderRadius(24),
    padding: spacing(20),
    shadowColor: colors.inputText,
    // shadowOffset: { width: 0, height: 4 },
    // shadowOpacity: 0.3,
    // shadowRadius: 20,
    // elevation: 5,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(8),
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 1,
    flex: 1,
  },
  contactDivider: {
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    marginVertical: hp(12),
  },
  socialLinksContainer: {
    gap: spacing(10),
  },
  socialLinkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(8),
  },
  socialLinkName: {
    fontFamily: typography.semibold.fontFamily,
    fontWeight: typography.semibold.fontWeight,
    fontSize: fontSize(14),
    color: colors.inputText,
    textDecorationLine: 'underline',
    flex: 1,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(8),
  },
  socialIconPlaceholder: {
    width: wp(22),
    height: wp(22),
    backgroundColor: colors.secondary,
    borderRadius: borderRadius(4),
  },
  contactText: {
    fontFamily: typography.semibold.fontFamily,
    fontWeight: typography.semibold.fontWeight,
    fontSize: fontSize(14),
    color: colors.inputText,
  },
  bottomSpacer: {
    height: hp(100),
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.inputBackground,
    paddingHorizontal: spacing(24),
    paddingTop: hp(16),
    paddingBottom: hp(34),
    shadowColor: '#000',
    // shadowOffset: { width: 0, height: -2 },
    // shadowOpacity: 0.16,
    // shadowRadius: 16,
    // elevation: 10,
  },
  confirmButton: {
    backgroundColor: colors.secondary,
    borderRadius: borderRadius(15),
    height: hp(50),
  },
  skeletonBlock: {
    backgroundColor: 'rgba(197, 178, 147, 0.46)',
    borderRadius: borderRadius(12),
  },
  skeletonCover: {
    width: '100%',
    height: '100%',
    borderRadius: 0,
    borderBottomWidth: 3,
    borderBottomColor: colors.secondary,
  },
  skeletonAvatar: {
    width: wp(114),
    height: wp(114),
    borderRadius: wp(57),
    borderWidth: 0,
    backgroundColor: colors.inputBackground,
  },
  skeletonProviderName: {
    width: wp(140),
    height: hp(18),
    alignSelf: 'center',
    marginTop: hp(16),
    marginBottom: hp(24),
  },

  skeletonInfoLabel: {
    width: '58%',
    height: hp(12),
    marginBottom: hp(6),
  },
  skeletonInfoValue: {
    width: '85%',
    height: hp(16),
  },

  skeletonSectionTitle: {
    width: wp(120),
    height: hp(16),
    marginBottom: hp(10),
  },
  skeletonSectionLine: {
    width: '100%',
    height: hp(14),
    marginBottom: hp(8),
  },
  skeletonSectionLineShort: {
    width: '76%',
    marginBottom: 0,
  },
  skeletonSectionLineMedium: {
    width: '88%',
    marginBottom: 0,
  },

  skeletonContactText: {
    flex: 1,
    height: hp(12),
    marginLeft: 0,
  },
  skeletonSocialLine: {
    width: '70%',
    height: hp(12),
  },
  skeletonMediaItem: {
    width: wp(120),
    height: hp(80),
    borderRadius: borderRadius(10),
  },
  skeletonMediaItemAbsolute: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: borderRadius(10),
    backgroundColor: 'rgba(197, 178, 147, 0.46)',
    zIndex: 1,
  },

  skeletonBottomButton: {
    width: '100%',
    height: hp(50),
    borderRadius: borderRadius(15),
    backgroundColor: 'rgba(134, 27, 33, 0.35)',
  },
});

export default ProviderProfileDetailsScreen;
