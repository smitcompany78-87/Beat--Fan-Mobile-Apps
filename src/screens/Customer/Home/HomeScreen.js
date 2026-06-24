import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { colors, typography, wp, hp, fontSize, borderRadius, spacing } from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import EventCarousel from '../../../components/ui/EventCarousel';
import Card from '../../../components/ui/Card';
import SectionHeader from '../../../components/ui/SectionHeader';
import { useAuth } from '../../../context/AuthContext';
import { useTranslation } from '../../../hooks/useTranslation';
import {
  useGetAllEventsQuery,
  useGetAllServicesQuery,
} from '../../../features/customer/customerApi';

// Placeholder images for demo data
const placeholderImages = {
  event: require('../../../assets/create-account-bg1.png'),
  service: require('../../../assets/login-bg.png'),
};

const HomeSkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

const HomeCarouselSkeleton = () => (
  <View style={styles.carouselSkeletonWrap}>
    <HomeSkeletonBlock style={styles.carouselSkeleton} />
    <View style={styles.carouselDots}>
      <HomeSkeletonBlock style={styles.carouselDot} />
      <HomeSkeletonBlock style={styles.carouselDot} />
      <HomeSkeletonBlock style={styles.carouselDot} />
    </View>
  </View>
);

const HomeSectionSkeleton = ({ cardCount = 3, cardWidth = wp(161), cardHeight = hp(215) }) => (
  <View style={styles.section}>
    <HomeSkeletonBlock style={styles.sectionHeaderSkeleton} />
    <FlatList
      data={Array.from({ length: cardCount })}
      keyExtractor={(_, index) => String(index)}
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.horizontalList}
      renderItem={() => (
        <View style={[styles.cardSkeleton, { width: cardWidth, height: cardHeight }]}>
          <HomeSkeletonBlock style={styles.cardImageSkeleton} />
          <HomeSkeletonBlock style={styles.cardLineSkeleton} />
          <HomeSkeletonBlock style={styles.cardLineShortSkeleton} />
        </View>
      )}
    />
  </View>
);

const HomeScreenSkeleton = () => (
  <View style={styles.skeletonContainer}>
    <HomeSkeletonBlock style={styles.headerSkeleton} />
    <HomeCarouselSkeleton />
    <HomeSectionSkeleton />
    <HomeSectionSkeleton />
    <View style={styles.bottomSpacing} />
  </View>
);

const HomeScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const [favorites, setFavorites] = useState({});
  const { user } = useAuth();

  // RTK Query hooks for API data
  const {
    data: eventsResponse,
    isLoading: isLoadingEvents,
    error: eventsError,
    refetch: refetchEvents,
  } = useGetAllEventsQuery({}, { skip: false });

  const {
    data: servicesResponse,
    isLoading: isLoadingServices,
    error: servicesError,
    refetch: refetchServices,
  } = useGetAllServicesQuery({}, { skip: false });

  const normalizeImageSource = (image, fallback) => {
    if (!image) return fallback;
    if (typeof image === 'string') {
      return { uri: image };
    }
    return image;
  };

  const mapEventItem = event => ({
    id: String(event.id),
    name: event.title || event.name || 'Untitled event',
    date: event.date || event.startDate || '',
    image: normalizeImageSource(event.image, placeholderImages.event),
    location: event.location || '',
    price: event.price,
    category: event.category || event.category_name || '',
    isFavorite: event.isFavorite || false,
    description: event.description,
  });

  const mapCarouselItem = event => ({
    id: String(event.id),
    title: event.title || event.name || 'Untitled event',
    date: event.date || event.startDate || '',
    image: normalizeImageSource(event.image, placeholderImages.event),
    location: event.location || '',
    price: event.price,
    category: event.category || event.category_name || '',
  });

  const mapServiceItem = service => ({
    id: String(service.id),
    name: service.title || service.serviceName || service.name || 'Untitled service',
    date: service.category_name || service.category || service.status || '',
    image: normalizeImageSource(
      service.image ||
        service.attachments?.[0]?.attachment_url ||
        service.attachments?.[0]?.url,
      placeholderImages.service,
    ),
    location: service.location || '',
    price: service.price,
    category: service.category_name || service.category || '',
    isFavorite: service.is_favorited ?? service.isFavorite ?? false,
    description: service.description,
  });

  const carouselData = (eventsResponse?.data || []).map(mapCarouselItem);
  const featuredEvents = (eventsResponse?.data || []).slice(0, 3).map(mapEventItem);
  const services = (servicesResponse?.data || []).slice(0, 3).map(mapServiceItem);
  const isLoadingHome = isLoadingEvents || isLoadingServices;
  const homeError = eventsError || servicesError;

  // Get user's first name for greeting
  const getUserName = () => {
    if (user?.name) {
      return user.name.split(' ')[0]; // Get first name
    }
    if (user?.firstName) {
      return user.firstName;
    }
    return 'User';
  };

  const handleBuyTicket = item => {
    // Handle buy ticket press
    console.log('Buy ticket pressed for:', item);
  };

  const handleViewDetails = item => {
    // Navigate to event detail screen
    navigation.navigate('EventDetail', { event: item });
  };

  const handleEventPress = item => {
    // Navigate to event detail screen
    navigation.navigate('EventDetail', { event: item });
  };

  const handleServicePress = item => {
    // Navigate to event detail screen
    navigation.navigate('ServiceDetail', {
      serviceId: item.id,
      service: item,
    });
  };

  const handleViewAllEvents = () => {
    // Navigate to EventsFilter without category to show all events
    navigation.navigate('EventsFilter');
  };

  const handleViewAllServices = () => {
    // Navigate to ServicesFilter without category to show all services
    navigation.navigate('ServicesFilter');
  };

  const handleProfilePress = () => {
    // Navigate to profile screen
    navigation.navigate('Profile');
  };

  const handleNotificationPress = () => {
    // Navigate to notifications screen
    navigation.navigate('Notification');
  };

  const handleFavoritePress = (itemId, isFavorite) => {
    setFavorites(prev => ({
      ...prev,
      [itemId]: isFavorite,
    }));
    console.log(`Item ${itemId} favorite status: ${isFavorite}`);
  };

  // User avatar component with name
  const UserAvatar = () => (
    <TouchableOpacity
      style={styles.avatarContainer}
      onPress={() => navigation.navigate('Profile')}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {getUserName().charAt(0).toUpperCase()}
        </Text>
      </View>
      <Text style={styles.userName}>{getUserName()}</Text>
    </TouchableOpacity>
  );

  // Notification button component
  const NotificationButton = () => (
    <TouchableOpacity
      style={styles.notificationBtn}
      onPress={() => navigation.navigate('Notification')}
    >
      <FastImage
        source={require('../../../assets/notification-bell.png')}
        style={styles.notificationIcon}
        resizeMode={FastImage.resizeMode.contain}
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <UnifiedHeader
        variant="home"
        userName={user?.name || 'User'}
        onProfilePress={handleProfilePress}
        onNotificationPress={handleNotificationPress}
        notificationCount={3}
        backgroundColor={colors.bgCream}
      />

      {/* Scrollable Content */}
      <AutoScrollView style={styles.scrollView}>
        {isLoadingHome && carouselData.length === 0 && services.length === 0 && featuredEvents.length === 0 ? (
          <HomeScreenSkeleton />
        ) : (
          <>
        {/* Carousel */}
        {carouselData.length > 0 ? (
          <EventCarousel
            data={carouselData}
            onBuyTicketPress={handleBuyTicket}
            onViewDetailsPress={handleViewDetails}
          />
        ) : null}

        {homeError ? (
          <View style={styles.statusLine}>
            <Text style={styles.statusText}>
              Some home content could not be loaded.
            </Text>
          </View>
        ) : null}

        {isLoadingHome && carouselData.length === 0 ? (
          <View style={styles.statusLine}>
            <Text style={styles.statusText}>{t('common.loading')}</Text>
          </View>
        ) : null}

        {/* Featured Events Section */}
        <View style={styles.section}>
          <SectionHeader title={t('home.featuredEvents')} />
          {featuredEvents.length > 0 ? (
            <FlatList
              data={featuredEvents}
              renderItem={({ item }) => (
                <Card
                  image={item.image}
                  title={item.name}
                  subtitle={item.date}
                  onPress={() => handleEventPress(item)}
                  isFavorite={favorites[item.id] || item.isFavorite}
                  onFavoritePress={isFavorite =>
                    handleFavoritePress(item.id, isFavorite)
                  }
                  userType="customer"
                />
              )}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />
          ) : (
            <View style={styles.emptyInline}>
              <View style={styles.emptyCompactCard}>
                <Text style={styles.emptyInlineTitle}>
                  No featured events yet
                </Text>
                <Text style={styles.emptyInlineText}>
                  Featured events will appear here when available.
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Music & Services Section */}
        <View style={styles.section}>
          <SectionHeader
            title={t('home.musicServices')}
            onViewAllPress={handleViewAllServices}
          />
          {services.length > 0 ? (
            <FlatList
              data={services}
              renderItem={({ item }) => (
                <Card
                  image={item.image}
                  title={item.name}
                  subtitle={item.date}
                  onPress={() => handleServicePress(item)}
                  isFavorite={favorites[item.id] || item.isFavorite}
                  onFavoritePress={isFavorite =>
                    handleFavoritePress(item.id, isFavorite)
                  }
                  userType="customer"
                />
              )}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            />
          ) : (
            <View style={styles.emptyInline}>
              <View style={styles.emptyCompactCard}>
                <Text style={styles.emptyInlineTitle}>
                  No music services yet
                </Text>
                <Text style={styles.emptyInlineText}>
                  Music services will appear here when available.
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Bottom Spacing for Tab Bar */}
        <View style={styles.bottomSpacing} />
          </>
        )}
      </AutoScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  scrollView: {
    flex: 1,
  },
  skeletonContainer: {
    paddingTop: spacing(8),
  },
  skeletonBlock: {
    backgroundColor: 'rgba(197, 178, 147, 0.45)',
    borderRadius: borderRadius(12),
  },
  headerSkeleton: {
    height: hp(52),
    marginHorizontal: spacing(24),
    marginBottom: spacing(18),
    borderRadius: borderRadius(16),
  },
  carouselSkeletonWrap: {
    paddingHorizontal: spacing(24),
    marginBottom: spacing(22),
  },
  carouselSkeleton: {
    height: hp(261),
    borderRadius: borderRadius(12),
  },
  carouselDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing(8),
    marginTop: spacing(14),
  },
  carouselDot: {
    width: wp(8),
    height: wp(8),
    borderRadius: wp(4),
  },
  // User Avatar with name
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: wp(44),
    height: wp(44),
    borderRadius: wp(22),
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    ...typography.semibold,
    color: colors.white,
    fontSize: fontSize(18),
  },
  userName: {
    marginLeft: spacing(10),
    ...typography.h6,
    letterSpacing: 0.2,
    color: colors.loginBackground,
  },
  notificationBtn: {
    padding: spacing(8),
  },
  notificationIcon: {
    width: wp(24),
    height: wp(24),
    tintColor: colors.secondary,
  },
  section: {
    marginBottom: spacing(24),
  },
  sectionHeaderSkeleton: {
    height: hp(22),
    width: wp(140),
    marginHorizontal: spacing(24),
    marginBottom: spacing(14),
  },
  cardSkeleton: {
    borderRadius: borderRadius(18),
    overflow: 'hidden',
  },
  cardImageSkeleton: {
    flex: 1,
    borderRadius: borderRadius(18),
  },
  cardLineSkeleton: {
    height: hp(12),
    width: '78%',
    marginTop: spacing(10),
  },
  cardLineShortSkeleton: {
    height: hp(10),
    width: '52%',
    marginTop: spacing(8),
  },
  emptyInline: {
    paddingHorizontal: spacing(24),
    paddingTop: spacing(4),
  },
  emptyCompactCard: {
    borderRadius: borderRadius(16),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: 'rgba(46, 46, 46, 0.08)',
    paddingVertical: spacing(14),
    paddingHorizontal: spacing(16),
  },
  emptyInlineTitle: {
    ...typography.body,
    color: colors.loginBackground,
    marginBottom: spacing(4),
  },
  emptyInlineText: {
    ...typography.caption,
    color: colors.loginBackground,
    opacity: 0.65,
    lineHeight: hp(18),
  },
  emptyAction: {
    alignSelf: 'center',
    marginTop: spacing(10),
  },
  emptyActionText: {
    ...typography.label,
    color: colors.secondary,
  },
  statusLine: {
    paddingHorizontal: spacing(24),
    marginBottom: spacing(12),
  },
  statusText: {
    ...typography.caption,
    color: colors.loginBackground,
    opacity: 0.6,
  },
  horizontalList: {
    paddingHorizontal: spacing(24),
    gap: spacing(16),
  },
  bottomSpacing: {
    height: hp(100),
  },
});

export default HomeScreen;
