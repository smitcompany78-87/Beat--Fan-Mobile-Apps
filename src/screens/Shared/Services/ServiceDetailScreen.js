/**
 * Service Detail Screen Component
 * Displays detailed information about a music/service provider
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Linking,
  FlatList,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  colors,
  typography,
  wp,
  hp,
  fontSize,
  spacing,
  borderRadius,
  Location,
  Play,
  ArrowDown2,
  ArrowUp2,
  More,
  Trash,
  Pause,
} from '../../../theme';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import ConfigurableBottomSheet, {
  BOTTOM_SHEET_TYPES,
} from '../../../components/ui/ConfigurableBottomSheet';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import { useAuth } from '../../../context/AuthContext';
import { useTranslation } from '../../../hooks/useTranslation';
import { useToast } from '../../../hooks/useToast';
import {
  useGetServiceByIdCustomerQuery,
  useAddProviderServiceReviewMutation,
} from '../../../features/customer/customerApi';

const { width } = Dimensions.get('window');

const ServiceDetailScreen = ({ route, navigation }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { showToast } = useToast();
  const passedService = route?.params?.service || {};
  const serviceId = route?.params?.serviceId || passedService?.id;
  const isCustomer = (user?.role || 'customer') === 'customer';
  const {
    data: serviceDetailResponse,
    isLoading: isServiceLoading,
    isFetching: isServiceFetching,
  } = useGetServiceByIdCustomerQuery(serviceId, {
    skip: !isCustomer || !serviceId,
  });
  const [addProviderServiceReview, { isLoading: isSavingReview }] =
    useAddProviderServiceReviewMutation();
  const apiService = serviceDetailResponse?.data || {};
  const currentUserId = user?.id != null ? String(user.id) : '';
  const formatRelativeTime = value => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';

    const now = Date.now();
    const diffMs = now - date.getTime();
    if (diffMs < 0) return 'just now';

    const minutes = Math.floor(diffMs / (1000 * 60));
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes} min${minutes === 1 ? '' : 's'} ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;

    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} day${days === 1 ? '' : 's'} ago`;

    const weeks = Math.floor(days / 7);
    if (weeks < 5) return `${weeks} week${weeks === 1 ? '' : 's'} ago`;

    const months = Math.floor(days / 30);
    if (months < 12) return `${months} month${months === 1 ? '' : 's'} ago`;

    const years = Math.floor(days / 365);
    return `${years} year${years === 1 ? '' : 's'} ago`;
  };
  const mappedReviews = (apiService.reviews || []).map(review => ({
    id: String(review.id),
    userId: review.user_id != null ? String(review.user_id) : '',
    name: review.user_name || 'Anonymous',
    avatar: review.user_image || require('../../../assets/login-bg.png'),
    rating: Number(review.rating || 0),
    timeAgo: formatRelativeTime(review.created_at),
    text: review.comment || '',
  }));
  const currentUserReview = mappedReviews.find(
    review => review.userId && review.userId === currentUserId,
  );
  const service = {
    ...passedService,
    ...apiService,
    name: apiService.title || passedService.title || passedService.name || '',
    category:
      apiService.category_relation?.name ||
      apiService.category_name ||
      passedService.category ||
      '',
    location:
      apiService.latitude && apiService.longitude
        ? `${apiService.latitude}, ${apiService.longitude}`
        : passedService.location || '',
    rating: Number(apiService.overall_rating ?? passedService.rating ?? 0),
    startingPrice: apiService.starting_price ?? passedService.startingPrice ?? '',
    description: apiService.description || passedService.description || '',
    services: apiService.services || passedService.services || [],
    provider_number: apiService.provider_number || passedService.provider_number || '',
    provider_email: apiService.provider_email || passedService.provider_email || '',
    images:
      apiService.attachments?.length > 0
        ? apiService.attachments.map(item => item.attachment_url)
        : passedService.image
          ? [passedService.image]
          : [],
    reviews: currentUserReview
      ? [
          currentUserReview,
          ...mappedReviews.filter(review => review.id !== currentUserReview.id),
        ]
      : mappedReviews,
  };

  const [isFavorite, setIsFavorite] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [descriptionExpanded, setDescriptionExpanded] = useState(true);
  const [reviewsExpanded, setReviewsExpanded] = useState(true);
  const [sheetType, setSheetType] = useState(null); // 'writeReview'

  const [menuVisible, setMenuVisible] = useState(false);
  const userType = user?.role || 'customer';

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleFavoritePress = () => {
    setIsFavorite(!isFavorite);
  };

  const handleDelete = () => {
    console.log('Delete service:', service);
    setMenuVisible(false);
  };

  const handleDeactivate = () => {
    console.log('Deactivate service:', service);
    setMenuVisible(false);
  };

  const handleReviewPress = () => {
    if (currentUserReview) {
      showToast({
        type: 'custom',
        title: 'Already reviewed',
        message: 'You have already reviewed this service.',
      });
      return;
    }
    console.log('Add review pressed');
    setSheetType('writeReview');
  };

  const handleWhatsAppPress = () => {
    const phoneNumber = String(service.provider_number || '').replace(/[^0-9]/g, '');
    if (!phoneNumber) return;
    Linking.openURL(`https://wa.me/${phoneNumber}`).catch(error =>
      console.error('WhatsApp open failed:', error),
    );
  };

  const handleSaveReview = reviewData => {
    addProviderServiceReview({
      service_id: serviceId,
      rating: reviewData.rating,
      review: reviewData.reviewText,
    })
      .unwrap()
      .then(() => {
        setSheetType(null);
      })
      .catch(error => {
        console.error('Failed to save review:', error);
      });
  };

  const StarImage = require('../../../assets/Star 5.png');

  const renderStars = (rating, size = 15) => {
    const filledStars = Math.round(Number(rating) || 0);
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text
          key={i}
          style={{
            width: size,
            height: size,
            fontSize: size,
            lineHeight: size,
            textAlign: 'center',
            color: i <= filledStars ? colors.starRating : colors.white,
          }}
        >
          ★
        </Text>,
      );
    }
    return stars;
  };

  const renderCarouselIndicators = () => (
    <View style={styles.carouselIndicators}>
      {service.images.map((_, index) => (
        <View
          key={index}
          style={[
            styles.indicator,
            activeImageIndex === index && styles.indicatorActive,
          ]}
        />
      ))}
    </View>
  );

  const renderReviewItem = review => (
    <View key={review.id} style={styles.reviewItem}>
      <View style={styles.reviewHeader}>
        <FastImage source={review.avatar} style={styles.reviewAvatar} />
        <View style={styles.reviewInfo}>
          <Text style={styles.reviewName}>{review.name}</Text>
          <View style={styles.reviewRatingRow}>
            <View style={styles.reviewStars}>
              {renderStars(review.rating, 16)}
            </View>
            <Text style={styles.reviewTime}>{review.timeAgo}</Text>
          </View>
        </View>
      </View>
      <Text style={styles.reviewText}>{review.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('serviceDetail.title')}
        backgroundColor={colors.bgCream}
        titleColor={colors.loginBackground}
        showBorder={false}
      />

      {menuVisible && (
        <View style={styles.menuDropdown}>
          <TouchableOpacity style={styles.menuItem} onPress={handleDeactivate}>
            <Pause size={18} color={colors.warning} variant="Linear" />
            <Text style={[styles.menuItemText, { color: colors.warning }]}>
              {t('serviceDetail.deactivate')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={handleDelete}>
            <Trash size={18} color={colors.error} variant="Linear" />
            <Text style={[styles.menuItemText, { color: colors.error }]}>
              {t('serviceDetail.delete')}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <AutoScrollView style={styles.scrollView}>
        {isServiceLoading || isServiceFetching ? (
          <View style={styles.loadingLine}>
            <Text style={styles.loadingText}>Loading service details...</Text>
          </View>
        ) : null}

        <View style={styles.heroSection}>
          <FlatList
            data={service.images}
            horizontal
            pagingEnabled
            nestedScrollEnabled
            directionalLockEnabled
            decelerationRate="fast"
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => String(index)}
            onMomentumScrollEnd={event => {
              const index = Math.round(event.nativeEvent.contentOffset.x / width);
              setActiveImageIndex(index);
            }}
            contentContainerStyle={styles.heroCarouselContent}
            renderItem={({ item }) => (
              <View style={styles.heroSlide}>
                <FastImage
                  source={typeof item === 'string' ? { uri: item } : item}
                  style={styles.heroImage}
                />
              </View>
            )}
          />
          <View pointerEvents="none" style={styles.heroOverlay} />

          <View style={styles.heroActions}>
            <TouchableOpacity
              onPress={handleFavoritePress}
              style={styles.actionButton}
            >
              <FastImage
                source={require('../../../assets/settingHeart.png')}
                style={{
                  width: 20,
                  height: 20,
                  tintColor: isFavorite
                    ? userType === 'provider'
                      ? colors.secondary
                      : colors.white
                    : colors.white,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => console.log('Share pressed')}
              style={styles.actionButton}
            >
              <FastImage
                source={require('../../../assets/share.png')}
                style={{ width: 18, height: 18, tintColor: colors.white }}
              />
            </TouchableOpacity>
          </View>

          {service.images.length > 1 ? renderCarouselIndicators() : null}
        </View>

        <View style={styles.playlistSection}>
          <Text style={styles.playlistTitle}>
            {t('serviceDetail.playlist')}
          </Text>
          <View style={styles.playlistImages}>
            {service.images.map((img, index) => (
              <View key={index} style={styles.playlistImageWrapper}>
                <FastImage
                  source={typeof img === 'string' ? { uri: img } : img}
                  style={styles.playlistImage}
                />
                {index === 0 && (
                  <View style={styles.playlistPlayButton}>
                    <Play size={20} color={colors.secondary} variant="Bold" />
                  </View>
                )}
                {index !== 0 && (
                  <View style={styles.playlistImageOverlay}>
                    <Play size={14} color={colors.white} variant="Bold" />
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoHeaderRow}>
            <Text style={styles.artistName}>{service.name}</Text>
            <View style={styles.ratingContainer}>
              <View style={styles.ratingStars}>
                {renderStars(service.rating)}
              </View>
              <Text style={styles.ratingText}>{service.rating || 0}</Text>
            </View>
          </View>

          <View style={styles.categoryRow}>
            <Text style={styles.categoryLabel}>
              {t('serviceDetail.category')}
            </Text>
            <Text style={styles.categoryValue}>{service.category}</Text>
          </View>

          <View style={styles.locationRow}>
            <Location size={22} color={colors.secondary} variant="Linear" />
            <Text style={styles.locationText}>{service.location}</Text>
          </View>

          <Button
            variant={BUTTON_VARIANTS.PRIMARY}
            title={t('serviceDetail.addReview')}
            onPress={handleReviewPress}
            disabled={!!currentUserReview}
            style={styles.reviewButton}
          />

          <View style={styles.divider} />
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => setDescriptionExpanded(!descriptionExpanded)}
          >
            <Text style={styles.sectionTitle}>
              {t('serviceDetail.description')}
            </Text>
            {descriptionExpanded ? (
              <ArrowUp2 size={16} color={colors.black} variant="Linear" />
            ) : (
              <ArrowDown2 size={16} color={colors.black} variant="Linear" />
            )}
          </TouchableOpacity>
          <View style={styles.sectionDivider} />
          {descriptionExpanded && (
            <>
              <Text style={styles.descriptionText}>{service.description}</Text>
              <View style={styles.servicesTags}>
                <Text style={styles.servicesLabel}>
                  {t('serviceDetail.servicesOffered')}
                </Text>
                <Text style={styles.servicesList}>
                  {service.services.join(' | ')}
                </Text>
              </View>
            </>
          )}
        </View>

        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>
            {t('serviceDetail.startingPrice')}
          </Text>
              <Text style={styles.priceValue}>
                {service.startingPrice ? `$${service.startingPrice}` : 'N/A'}
              </Text>
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => setReviewsExpanded(!reviewsExpanded)}
          >
            <Text style={styles.sectionTitle}>
              {t('serviceDetail.reviews')}
            </Text>
            {reviewsExpanded ? (
              <ArrowUp2 size={16} color={colors.black} variant="Linear" />
            ) : (
              <ArrowDown2 size={16} color={colors.black} variant="Linear" />
            )}
          </TouchableOpacity>
          <View style={styles.sectionDivider} />
          {reviewsExpanded && (
            <View style={styles.reviewsList}>
              {service.reviews.map(review => renderReviewItem(review))}
            </View>
          )}
        </View>

        <View style={styles.bottomSpacing} />
      </AutoScrollView>

      <View style={styles.buttonContainer}>
        <Button
          variant={BUTTON_VARIANTS.PRIMARY}
          title={t('serviceDetail.whatsappContact')}
          onPress={handleWhatsAppPress}
          style={styles.whatsappButton}
        />
      </View>

      <ConfigurableBottomSheet
        type={BOTTOM_SHEET_TYPES.WRITE_REVIEW}
        visible={!!sheetType}
        onClose={() => setSheetType(null)}
        config={{
          artistName: service.name,
          isSaving: isSavingReview,
          onAction: (action, payload) => {
            if (action === 'save') {
              handleSaveReview(payload);
            }
          },
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  heroSection: {
    width: '100%',
    height: hp(281),
    position: 'relative',
  },
  heroSlide: {
    width,
    height: hp(281),
  },
  heroCarouselContent: {
    flexGrow: 1,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlayDark,
  },
  heroActions: {
    position: 'absolute',
    top: 0,
    right: 0,
    flexDirection: 'row',
    gap: 8,
    padding: spacing(24),
  },
  actionButton: {
    width: wp(28),
    height: wp(28),
    borderRadius: borderRadius(8),
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  carouselIndicators: {
    position: 'absolute',
    bottom: spacing(16),
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
  },
  indicator: {
    width: wp(7.27),
    height: wp(7.27),
    borderRadius: wp(3.64),
    backgroundColor: 'rgba(46, 46, 46, 0.3)',
    borderWidth: 0.73,
    borderColor: colors.white,
  },
  indicatorActive: {
    backgroundColor: colors.secondary,
    borderWidth: 0,
  },
  scrollView: {
    flex: 1,
  },
  playlistSection: {
    paddingHorizontal: spacing(24),
    paddingTop: spacing(16),
  },
  playlistTitle: {
    ...typography.label,
    color: colors.loginBackground,
    marginBottom: hp(11),
  },
  playlistImages: {
    flexDirection: 'row',
    gap: 16,
  },
  playlistImageWrapper: {
    width: wp(157),
    height: hp(103),
    borderRadius: borderRadius(10),
    overflow: 'hidden',
    position: 'relative',
  },
  playlistImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  playlistPlayButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -20.5,
    marginLeft: -20.5,
    width: wp(41),
    height: wp(41),
    borderRadius: wp(20.5),
    backgroundColor: colors.white,
    borderWidth: 0.61,
    borderColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playlistImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlayDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoCard: {
    marginHorizontal: spacing(24),
    marginTop: hp(22),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(10),
    padding: spacing(16),
  },
  infoHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: hp(12),
  },
  artistName: {
    ...typography.h4,
    color: colors.loginBackground,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingStars: {
    flexDirection: 'row',
    gap: 0,
  },
  ratingText: {
    ...typography.label,
    color: colors.loginBackground,
    marginLeft: 4,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp(10),
  },
  categoryLabel: {
    ...typography.h6,
    color: colors.loginBackground,
  },
  categoryValue: {
    ...typography.h6,
    color: colors.loginBackground,
    marginLeft: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(8),
    marginBottom: hp(16),
  },
  locationText: {
    ...typography.label,
    color: colors.loginBackground,
  },
  metaRow: {
    marginTop: spacing(12),
  },
  metaLabel: {
    ...typography.caption,
    color: colors.loginBackground,
    opacity: 0.6,
    marginBottom: spacing(4),
  },
  metaValue: {
    ...typography.body,
    color: colors.loginBackground,
  },
  loadingLine: {
    paddingHorizontal: spacing(24),
    paddingTop: spacing(12),
  },
  loadingText: {
    ...typography.caption,
    color: colors.loginBackground,
    opacity: 0.6,
  },
  reviewButton: {
    position: 'absolute',
    right: spacing(16),
    bottom: spacing(16),
    height: hp(39),
    backgroundColor: colors.secondary,
    borderRadius: borderRadius(12.61),
    paddingHorizontal: spacing(16),
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: colors.inputBackground,
    marginTop: hp(16),
  },
  section: {
    paddingHorizontal: spacing(24),
    marginTop: hp(16),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(8),
  },
  sectionTitle: {
    ...typography.label,
    color: colors.loginBackground,
  },
  sectionDivider: {
    height: 1,
    backgroundColor: colors.inputBackground,
    marginBottom: hp(12),
  },
  descriptionText: {
    ...typography.bodySmall,
    color: colors.loginBackground,
    marginBottom: hp(12),
  },
  servicesTags: {
    marginBottom: hp(12),
  },
  servicesLabel: {
    ...typography.bold,
    fontSize: fontSize(14),
    lineHeight: hp(22),
    color: colors.loginBackground,
    marginBottom: hp(4),
  },
  servicesList: {
    ...typography.bodySmall,
    color: colors.loginBackground,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(24),
    marginTop: hp(16),
  },
  priceLabel: {
    ...typography.priceSmall,
    color: colors.loginBackground,
  },
  priceValue: {
    ...typography.bold,
    fontSize: fontSize(16),
    color: colors.secondary,
  },
  reviewsList: {
    gap: spacing(12),
    marginTop: hp(8),
  },
  reviewItem: {
    gap: spacing(8),
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing(8),
  },
  reviewAvatar: {
    width: wp(38),
    height: wp(38),
    borderRadius: wp(19),
    resizeMode: 'cover',
  },
  reviewInfo: {
    flex: 1,
    gap: spacing(4),
  },
  reviewName: {
    ...typography.cardTitle,
    color: colors.darkGray,
  },
  reviewRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(8),
  },
  reviewStars: {
    flexDirection: 'row',
    gap: spacing(4),
  },
  reviewTime: {
    ...typography.label,
    color: colors.darkGray,
  },
  reviewText: {
    ...typography.bodySmall,
    color: colors.darkGray,
    marginTop: hp(8),
  },
  bottomSpacing: {
    height: hp(80),
  },
  kebabButton: {
    padding: spacing(8),
  },
  kebabDots: {
    width: wp(20),
    height: wp(20),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    gap: spacing(3),
  },
  kebabDot: {
    width: wp(4),
    height: wp(4),
    borderRadius: wp(2),
    backgroundColor: colors.loginBackground,
  },
  menuDropdown: {
    position: 'absolute',
    top: hp(80),
    right: spacing(16),
    backgroundColor: colors.white,
    borderRadius: borderRadius(8),
    paddingVertical: spacing(8),
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 100,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(12),
    paddingHorizontal: spacing(16),
    gap: spacing(12),
  },
  menuItemText: {
    ...typography.body,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: hp(34),
    left: spacing(24),
    right: spacing(24),
  },
  whatsappButton: {
    backgroundColor: colors.secondary,
    borderRadius: borderRadius(15),
    height: hp(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ServiceDetailScreen;
