import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  colors,
  typography,
  hp,
  wp,
  spacing,
  borderRadius,
  fontSize,
  Calendar,
  Clock,
  Location,
  ArrowDown2,
  ArrowUp2,
} from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import MediaCarousel from '../../../components/ui/MediaCarousel';
import ConfigurableBottomSheet, {
  BOTTOM_SHEET_TYPES,
} from '../../../components/ui/ConfigurableBottomSheet';
import { useTranslation } from '../../../hooks/useTranslation';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import { useAuth } from '../../../context/AuthContext';

const EventDetailScreen = ({ route, navigation }) => {
  const { t } = useTranslation();
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [termsExpanded, setTermsExpanded] = useState(false);
  const [locationExpanded, setLocationExpanded] = useState(false); // Collapsed by default
  const [isFavorite, setIsFavorite] = useState(false);
  const { user } = useAuth();
  const userType = user?.role || 'customer';

  // Bottom sheet states
  const [selectedDay, setSelectedDay] = useState(null);
  const [selectedTickets, setSelectedTickets] = useState({});
  const [currentSheetType, setCurrentSheetType] = useState(null); // 'selectDay' | 'selectTicket'
  const bottomSheetRef = React.useRef(null);

  // Event configuration for conditional navigation
  const [eventConfig, setEventConfig] = useState({
    isMultiDay: false,
    hasTheaterLayout: true,
    eventDays: [],
    ticketTypes: [],
  });

  // Get event data from navigation params, fallback to mock data
  const eventFromParams = route.params?.event;

  // Initialize event configuration based on event data
  React.useEffect(() => {
    if (eventFromParams) {
      setEventConfig({
        isMultiDay: eventFromParams.isMultiDay ?? false,
        hasTheaterLayout: eventFromParams.hasTheaterLayout ?? true,
        eventDays: eventFromParams.eventDays || [],
        ticketTypes: eventFromParams.ticketTypes || [],
      });
    } else {
      // Use default event data for testing
      setEventConfig({
        isMultiDay: false,
        hasTheaterLayout: true,
        eventDays: [],
        ticketTypes: [],
      });
    }
  }, [eventFromParams]);

  // Test mode functions (commented out - requires test data imports)
  // const showScenarioSelector = () => {
  //   const events = getAllTestEvents();
  //   ...
  // };
  //
  // const loadRandomTestEvent = () => {
  //   const randomEvent = getRandomTestEvent();
  //   ...
  // };

  const getScenarioDescription = eventId => {
    const descriptions = {
      'multi-day-theater':
        'Multi-day + Theater: Day selection → Seat selection',
      'multi-day-non-theater':
        'Multi-day + Non-theater: Day selection → Ticket selection',
      'single-day-theater': 'Single-day + Theater: Direct to seat selection',
      'single-day-non-theater':
        'Single-day + Non-theater: Direct to ticket selection',
      'multi-day-theater-complex':
        'Multi-day + Theater: Complex pricing (5 days)',
      'multi-day-non-theater-sold-out':
        'Multi-day + Non-theater: Limited availability',
      'multi-day-no-days': 'Edge case: Multi-day flag but no days configured',
      'non-theater-no-tickets': 'Edge case: Non-theater but no ticket types',
    };
    return descriptions[eventId] || 'Unknown scenario';
  };

  // Default ticket types for non-theater events
  const getDefaultTicketTypes = () => [
    {
      id: 'men',
      name: 'Men',
      price: 700,
      maxAvailable: 9,
      unlimited: false,
    },
    {
      id: 'women',
      name: 'Women',
      price: 800,
      maxAvailable: 8,
      unlimited: true,
    },
    {
      id: 'couples',
      name: 'Couples',
      price: 800,
      maxAvailable: 0,
      unlimited: false,
    },
  ];

  // Parse price - handles both string format ("$45") and object format ({ startingFrom: 500 })
  const parsePrice = priceData => {
    if (!priceData) return null;

    // If it's already an object with startingFrom
    if (typeof priceData === 'object' && priceData.startingFrom) {
      return priceData;
    }

    // If it's a string like "$45" or "$89 - $299"
    if (typeof priceData === 'string') {
      const numbers = priceData.match(/\d+/g);
      if (numbers && numbers.length > 0) {
        return {
          startingFrom: parseInt(numbers[0], 10),
          originalPrice:
            numbers.length > 1
              ? parseInt(numbers[numbers.length - 1], 10)
              : null,
        };
      }
    }

    return null;
  };

  // Memoize event data to prevent unnecessary re-renders
  const eventData = React.useMemo(
    () => ({
      title:
        eventFromParams?.title || 'Above & Beyond #ABGT500 - Multi Day Theater',
      date: eventFromParams?.date || '21 September, 2026',
      time: eventFromParams?.time || '03:45 PM',
      location: eventFromParams?.location || 'Royal Albert Hall, London',
      image:
        eventFromParams?.image ||
        require('../../../assets/create-account-bg1.png'),
      description:
        eventFromParams?.description ||
        'Experience an unforgettable 3-day electronic music festival with world-class DJs and stunning visual productions.',
      terms:
        'Tickets once purchased are non-refundable and non-transferable. Entry to the event will only be allowed with a valid ticket or QR code. Event details such as timing or lineup may change without prior notice.',
      mapImage: require('../../../assets/login-bg.png'),
      price: parsePrice(eventFromParams?.price) || {
        startingFrom: 500,
        originalPrice: 800,
      },
      isMultiDay:
        eventFromParams?.isMultiDay !== undefined
          ? eventFromParams?.isMultiDay
          : true,
      hasTheaterLayout:
        eventFromParams?.hasTheaterLayout !== undefined
          ? eventFromParams?.hasTheaterLayout
          : true,
      eventDays: eventFromParams?.eventDays || [
        {
          id: 'day1',
          date: '25 January',
          dayName: 'Monday',
          price: '$500',
        },
        {
          id: 'day2',
          date: '26 January',
          dayName: 'Tuesday',
          price: '$700',
        },
        {
          id: 'day3',
          date: '27 January',
          dayName: 'Saturday',
          price: '$700',
        },
      ],
      ticketTypes: eventFromParams?.ticketTypes || [
        {
          id: 'men',
          name: 'Men',
          price: 800,
          maxAvailable: 0,
          unlimited: false,
        },
      ],
      isTestEvent: eventFromParams?.id,
    }),
    [eventFromParams],
  );

  // Mock media data for carousel - memoized
  const mediaData = React.useMemo(
    () => [
      {
        id: '1',
        type: 'image',
        source: require('../../../assets/create-account-bg1.png'),
      },
      {
        id: '2',
        type: 'video',
        source: require('../../../assets/splash_video.mp4'),
      },
      {
        id: '3',
        type: 'image',
        source: require('../../../assets/login-bg.png'),
      },
    ],
    [],
  );

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleShare = () => {
    console.log('Share pressed');
  };

  const handleFavorite = () => {
    console.log('Favorite pressed');
  };

  const handleConfirmTicket = () => {
    console.log('Buy Ticket pressed for event:', eventData.title);

    // Scenario 1: Multi-day event - show day selection
    if (eventConfig.isMultiDay && eventConfig.eventDays.length > 0) {
      setCurrentSheetType('selectDay');
      bottomSheetRef.current?.present();
      return;
    }

    // Scenario 2: Check if event has theater layout
    if (eventConfig.hasTheaterLayout) {
      // Navigate to normal SelectTicketScreen
      navigation.navigate('SelectTicket', { event: eventData });
    } else {
      // Show ticket selection bottom sheet for non-theater events
      setCurrentSheetType('selectTicket');
      bottomSheetRef.current?.present();
    }
  };

  const handleSheetAction = React.useCallback(
    (action, payload) => {
      switch (action) {
        case 'selectDay':
          setSelectedDay(payload);
          break;
        case 'next':
          bottomSheetRef.current?.dismiss();
          setTimeout(() => {
            if (eventConfig.hasTheaterLayout) {
              navigation.navigate('SelectTicket', {
                event: { ...eventData, selectedDay },
              });
            } else {
              setCurrentSheetType('selectTicket');
              bottomSheetRef.current?.present();
            }
          }, 300);
          break;
        case 'increment':
          const ticketToInc = payload;
          const countInc = selectedTickets[ticketToInc.id] || 0;
          if (countInc < ticketToInc.maxAvailable) {
            setSelectedTickets(prev => ({
              ...prev,
              [ticketToInc.id]: countInc + 1,
            }));
          }
          break;
        case 'decrement':
          const ticketToDec = payload;
          const countDec = selectedTickets[ticketToDec.id] || 0;
          if (countDec > 0) {
            setSelectedTickets(prev => ({
              ...prev,
              [ticketToDec.id]: countDec - 1,
            }));
          }
          break;
        case 'continue':
          handleTicketContinue(selectedTickets);
          break;
        default:
          break;
      }
    },
    [selectedDay, selectedTickets, eventConfig, eventData, navigation],
  );

  const handleTicketContinue = tickets => {
    // Calculate total price and prepare data for payment
    const totalAmount = Object.entries(tickets).reduce(
      (total, [ticketId, count]) => {
        const ticketType = eventConfig.ticketTypes.find(t => t.id === ticketId);
        return total + (ticketType ? ticketType.price * count : 0);
      },
      0,
    );

    // Navigate to payment screen
    navigation.navigate('Payment', {
      selectedTickets: tickets,
      totalAmount,
      event: eventData,
      selectedDay,
    });

    // Reset states
    setCurrentSheetType(null);
    setSelectedTickets({});
  };

  // Check if event has a price
  const hasPrice = eventData.price && eventData.price.startingFrom;

  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <UnifiedHeader
        title={t('eventDetail.title')}
        showBackButton={true}
        onBackPress={handleBackPress}
        backgroundColor={colors.bgCream}
        titleColor={colors.black}
      />

      {/* Scrollable Content */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          hasPrice && styles.scrollContentWithPrice,
        ]}
      >
        {/* Media Carousel */}
        <MediaCarousel
          data={mediaData}
          height={hp(261)}
          userType={userType}
          isFavorite={isFavorite}
          onFavoritePress={() => setIsFavorite(!isFavorite)}
        />

        {/* Event Title */}
        <Text style={styles.eventTitle}>{eventData.title}</Text>

        {/* Event Details */}
        <View style={styles.eventDetailsContainer}>
          <View style={styles.detailRow}>
            <Calendar size={22} color={colors.secondary} variant="Linear" />
            <Text style={styles.detailText}>{eventData.date}</Text>
            <Clock size={22} color={colors.secondary} variant="Linear" />
            <Text style={styles.detailText}>{eventData.time}</Text>
          </View>
          <View style={styles.detailRow}>
            <Location size={22} color={colors.secondary} variant="Linear" />
            <Text style={styles.detailText}>{eventData.location}</Text>
          </View>
        </View>

        {/* Description Section */}
        <View style={styles.sectionContainer}>
          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => setDescriptionExpanded(!descriptionExpanded)}
          >
            <Text style={styles.sectionTitle}>
              {t('eventDetail.description')}
            </Text>
            {descriptionExpanded ? (
              <ArrowUp2 size={16} color={colors.black} />
            ) : (
              <ArrowDown2 size={16} color={colors.black} />
            )}
          </TouchableOpacity>
          {descriptionExpanded && (
            <Text style={styles.sectionContent}>{eventData.description}</Text>
          )}
          <View style={styles.divider} />
        </View>

        {/* Terms & Conditions Section */}
        <View style={styles.sectionContainer}>
          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => setTermsExpanded(!termsExpanded)}
          >
            <Text style={styles.sectionTitle}>{t('eventDetail.terms')}</Text>
            {termsExpanded ? (
              <ArrowUp2 size={16} color={colors.black} />
            ) : (
              <ArrowDown2 size={16} color={colors.black} />
            )}
          </TouchableOpacity>
          {termsExpanded && (
            <Text style={styles.sectionContent}>{eventData.terms}</Text>
          )}
          <View style={styles.divider} />
        </View>

        {/* Location Map Section */}
        <View style={styles.sectionContainer}>
          <TouchableOpacity
            style={styles.sectionHeader}
            onPress={() => setLocationExpanded(!locationExpanded)}
          >
            <Text style={styles.sectionTitle}>
              {t('eventDetail.locationMap')}
            </Text>
            {locationExpanded ? (
              <ArrowUp2 size={16} color={colors.black} />
            ) : (
              <ArrowDown2 size={16} color={colors.black} />
            )}
          </TouchableOpacity>
          {locationExpanded && (
            <View style={styles.mapContainer}>
              <FastImage source={eventData.mapImage} style={styles.mapImage} />
              <TouchableOpacity
                style={styles.mapButton}
                onPress={() => console.log('Opening map...')}
              >
                <Text style={styles.mapButtonText}>
                  {t('eventDetail.openOnMap')}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </AutoScrollView>

      {/* Price Section - Only shown if event has a price */}
      {hasPrice && (
        <View style={styles.priceContainer}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>
              {t('eventDetail.ticketPriceStarting')}{' '}
              <Text style={styles.priceValue}>
                ${eventData.price.startingFrom}
              </Text>
            </Text>
            {eventData.price.originalPrice && (
              <View style={styles.originalPriceContainer}>
                <Text style={styles.originalPrice}>
                  ${eventData.price.originalPrice}
                </Text>
                <View style={styles.strikeThrough} />
              </View>
            )}
          </View>
          <Button
            variant={BUTTON_VARIANTS.PRIMARY}
            title={t('events.buyTicket')}
            onPress={handleConfirmTicket}
            style={styles.confirmButton}
          />
        </View>
      )}

      {/* Configurable Bottom Sheet */}
      <ConfigurableBottomSheet
        ref={bottomSheetRef}
        type={
          currentSheetType === 'selectDay'
            ? BOTTOM_SHEET_TYPES.SELECT_DAY
            : BOTTOM_SHEET_TYPES.SELECT_TICKET
        }
        config={{
          eventDays: eventConfig.eventDays,
          selectedDay,
          ticketTypes: eventConfig.ticketTypes,
          selectedTickets,
          onSelectDay: payload => handleSheetAction('selectDay', payload),
          onAction: handleSheetAction,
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: spacing(20),
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(100),
  },
  scrollContentWithPrice: {
    paddingBottom: spacing(220),
  },
  eventTitle: {
    ...typography.h4,
    color: colors.black,
    textAlign: 'center',
    marginTop: spacing(20),
  },
  eventDetailsContainer: {
    marginTop: spacing(24),
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(10),
    marginBottom: spacing(10),
  },
  detailText: {
    ...typography.bodySmall,
    color: colors.black,
    flex: 1,
  },
  sectionContainer: {
    marginTop: spacing(20),
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing(5),
  },
  sectionTitle: {
    ...typography.label,
    color: colors.black,
  },
  sectionContent: {
    ...typography.bodySmall,
    color: colors.black,
    marginTop: spacing(10),
  },
  divider: {
    height: 1,
    backgroundColor: colors.inputBackground,
    marginTop: spacing(15),
  },
  mapContainer: {
    marginTop: spacing(10),
    borderRadius: borderRadius(20),
    overflow: 'hidden',
  },
  mapImage: {
    width: '100%',
    height: hp(167),
    borderRadius: borderRadius(20),
  },
  mapButton: {
    position: 'absolute',
    bottom: spacing(20),
    right: spacing(20),
    backgroundColor: colors.black,
    paddingHorizontal: spacing(15),
    paddingVertical: spacing(5),
    borderRadius: borderRadius(8),
  },
  mapButtonText: {
    ...typography.caption,
    color: colors.white,
  },
  // Price Section Styles
  priceContainer: {
    backgroundColor: colors.inputBackground,
    paddingHorizontal: spacing(24),
    paddingTop: spacing(16),
    paddingBottom: spacing(34),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing(16),
    minHeight: hp(30),
  },
  priceLabel: {
    ...typography.h6,
    color: colors.black,
    lineHeight: hp(26.4),
  },
  priceValue: {
    ...typography.h4,
    color: colors.secondary,
    lineHeight: hp(26.4),
  },
  originalPriceContainer: {
    marginLeft: spacing(12),
    position: 'relative',
    width: wp(39),
    height: hp(19),
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  originalPrice: {
    ...typography.label,
    color: colors.secondary,
    textAlign: 'right',
    lineHeight: hp(19),
  },
  strikeThrough: {
    position: 'absolute',
    width: wp(36),
    height: 0,
    borderTopWidth: 1.29,
    borderTopColor: colors.white,
    top: '50%',
    left: '50%',
    transform: [{ translateX: -18 }, { rotate: '-14.77deg' }],
  },
  confirmButton: {
    backgroundColor: colors.secondary,
    height: hp(50),
    borderRadius: borderRadius(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmButtonText: {
    ...typography.button,
    color: colors.white,
  },
});

export default EventDetailScreen;
