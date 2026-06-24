/**
 * Events Filter Screen Component
 * Displays filtered events with category and search results
 */

import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  colors,
  typography,
  wp,
  hp,
  fontSize,
  borderRadius,
  spacing,
  Setting3,
} from '../../../theme';
import Card from '../../../components/ui/Card';
import ConfigurableBottomSheet, {
  BOTTOM_SHEET_TYPES,
  FILTER_SCENARIOS,
} from '../../../components/ui/ConfigurableBottomSheet';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { useTranslation } from '../../../hooks/useTranslation';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import { useAuth } from '../../../context/AuthContext';
import { useGetAllEventsQuery } from '../../../features/customer/customerApi';

// Skeleton Block for loading state
const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

// Event Card Skeleton
const EventCardSkeleton = () => (
  <View style={styles.cardSkeleton}>
    <SkeletonBlock style={styles.skeletonImage} />
    <SkeletonBlock style={styles.skeletonTitle} />
    <SkeletonBlock style={styles.skeletonSubtitle} />
  </View>
);

const EventsFilterScreen = ({ route, navigation }) => {
  const { t } = useTranslation();
  const { category, searchQuery } = route.params || {};
  const { user } = useAuth();
  const userType = user?.role || 'customer';
  const [favorites, setFavorites] = useState({});
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedInstruments, setSelectedInstruments] = useState([]);
  const bottomSheetRef = React.useRef(null);

  // RTK Query hook for API data
  const {
    data: eventsResponse,
    isLoading,
    isFetching,
    error,
  } = useGetAllEventsQuery({}, { skip: false });

  // Normalize image source
  const normalizeImageSource = (image, fallback) => {
    if (!image) return fallback;
    if (typeof image === 'string') {
      return { uri: image };
    }
    return image;
  };

  // Map API response to expected data structure
  const events = useMemo(() => {
    return (eventsResponse?.data || []).map(event => ({
      id: String(event.id),
      name: event.title || event.name || 'Untitled event',
      date: event.date || event.startDate || '',
      category: event.category || event.category_name || '',
      image: normalizeImageSource(
        event.image,
        require('../../../assets/create-account-bg1.png'),
      ),
      discount: event.discount ? `Discount ${event.discount}%` : undefined,
      location: event.location || '',
      price: event.price,
      description: event.description,
    }));
  }, [eventsResponse]);

  // Filter events based on category and search
  const filteredEvents = useMemo(() => {
    let eventsToFilter = events;

    // Filter by category - match exact category names from EventsScreen
    if (category && category !== t('eventDetail.allEvents')) {
      eventsToFilter = eventsToFilter.filter(
        event => event.category === category,
      );
    }

    // Filter by search query
    if (searchQuery && searchQuery.trim()) {
      eventsToFilter = eventsToFilter.filter(
        event =>
          event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          event.category.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    return eventsToFilter;
  }, [category, searchQuery, events, t]);

  const handleEventPress = item => {
    navigation.navigate('EventDetail', { event: item });
  };

  const handleFavoritePress = (itemId, isFavorite) => {
    setFavorites(prev => ({
      ...prev,
      [itemId]: isFavorite,
    }));
  };

  const handleFilterPress = () => {
    bottomSheetRef.current?.present();
  };

  const handleFilterApply = ({ location, instruments }) => {
    if (location) {
      setSelectedLocation(location);
      console.log('Filter applied with location:', location);
    }
    if (instruments) {
      setSelectedInstruments(instruments);
      console.log('Filter applied with instruments:', instruments);
    }
    bottomSheetRef.current?.dismiss();
  };

  // Render 2-column grid
  const renderTwoColumnGrid = () => {
    const rows = [];
    for (let i = 0; i < filteredEvents.length; i += 2) {
      rows.push(filteredEvents.slice(i, i + 2));
    }

    return (
      <View style={styles.gridContainer}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.gridRow}>
            {row.map(event => (
              <View key={event.id} style={styles.gridItem}>
                <Card
                  image={event.image}
                  title={event.name}
                  subtitle={event.category}
                  onPress={() => handleEventPress(event)}
                  isFavorite={favorites[event.id]}
                  onFavoritePress={isFavorite =>
                    handleFavoritePress(event.id, isFavorite)
                  }
                  width={183}
                  height={244}
                  userType={userType}
                />
              </View>
            ))}
            {/* Add empty views to maintain 2-column layout */}
            {row.length < 2 &&
              Array(2 - row.length)
                .fill(0)
                .map((_, emptyIndex) => (
                  <View
                    key={`empty-${rowIndex}-${emptyIndex}`}
                    style={styles.gridItem}
                  />
                ))}
          </View>
        ))}
      </View>
    );
  };

  // Get display title
  const getDisplayTitle = () => {
    if (category && category !== t('eventDetail.allEvents')) {
      return category;
    }
    return t('eventDetail.allEvents');
  };

  // Right component for header (settings icon)
  const renderRightComponent = () => (
    <Button
      variant={BUTTON_VARIANTS.ICON}
      icon={Setting3}
      iconSize={24}
      iconColor={colors.secondary}
      onPress={handleFilterPress}
      style={styles.settingsBtn}
    />
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader
        title={getDisplayTitle()}
        showBackButton={true}
        rightComponent={renderRightComponent()}
      />

      {/* Search result message */}
      {searchQuery && (
        <Text style={styles.searchResult}>
          {t('search.showingResults', { query: searchQuery })}
        </Text>
      )}

      {/* Instrument filter result message - instrument name in RED */}
      {selectedInstruments.length > 0 && (
        <Text style={styles.filterResultContainer}>
          <Text style={styles.filterResultText}>
            {t('filter.showingResultsFor', {
              filters: selectedInstruments
                .map(
                  id =>
                    t(`filter.instruments.${id}`) ||
                    id.charAt(0).toUpperCase() + id.slice(1),
                )
                .join(', '),
            })}
          </Text>
        </Text>
      )}

      {/* Content */}
      <AutoScrollView style={styles.scrollView}>
        {isLoading || isFetching ? (
          // Skeleton loading state
          <View style={styles.gridContainer}>
            {Array(6)
              .fill(0)
              .map((_, index) => (
                <View key={index} style={styles.gridItem}>
                  <EventCardSkeleton />
                </View>
              ))}
          </View>
        ) : error ? (
          // Error state
          <View style={styles.errorContainer}>
            <Text style={styles.errorTitle}>{t('errorState.events')}</Text>
            <Text style={styles.errorText}>{t('common.pleaseWait')}</Text>
          </View>
        ) : filteredEvents.length === 0 ? (
          // Empty state
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{t('emptyState.events')}</Text>
          </View>
        ) : (
          // 2-column grid
          renderTwoColumnGrid()
        )}
      </AutoScrollView>

      {/* Filter Bottom Sheet */}
      <ConfigurableBottomSheet
        ref={bottomSheetRef}
        type={BOTTOM_SHEET_TYPES.FILTER}
        config={{
          scenario: FILTER_SCENARIOS.INSTRUMENTS,
          onApply: handleFilterApply,
          initialFilters: {
            location: selectedLocation,
            instruments: selectedInstruments,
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

  // Settings Button
  settingsBtn: {
    padding: spacing(8),
  },

  // Search Result
  searchResult: {
    ...typography.label,
    color: colors.black,
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(16),
  },

  // Filter Result (Instrument) - instrument name in RED
  filterResultContainer: {
    ...typography.medium,
    fontSize: fontSize(14),
    lineHeight: hp(17),
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(16),
  },
  filterResultText: {
    color: colors.loginBackground, // #2E2E2E - dark text
  },
  filterResultInstrument: {
    color: colors.secondary, // #861B21 - RED
  },

  // Content
  scrollView: {
    flex: 1,
  },

  // 2-column Grid
  gridContainer: {
    paddingHorizontal: spacing(24),
    gap: spacing(32),
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  gridItem: {
    width: wp(183),
    marginHorizontal: spacing(8),
  },

  // Empty State
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing(60),
  },
  emptyText: {
    ...typography.h5,
    color: colors.grey,
    marginBottom: spacing(8),
  },
  emptySubtext: {
    ...typography.bodySmall,
    color: colors.lightGray,
  },

  // Skeleton Styles
  skeletonBlock: {
    backgroundColor: 'rgba(239, 228, 204, 0.22)',
    borderRadius: borderRadius(12),
  },
  cardSkeleton: {
    width: wp(183),
    height: hp(244),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(10),
    padding: spacing(12),
  },
  skeletonImage: {
    width: '100%',
    height: hp(140),
    borderRadius: borderRadius(8),
    marginBottom: hp(12),
  },
  skeletonTitle: {
    width: '80%',
    height: hp(16),
    marginBottom: hp(8),
  },
  skeletonSubtitle: {
    width: '60%',
    height: hp(14),
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp(40),
  },
  errorTitle: {
    ...typography.medium,
    fontSize: fontSize(16),
    color: colors.loginBackground,
    marginBottom: hp(8),
  },
  errorText: {
    ...typography.regular,
    fontSize: fontSize(14),
    color: colors.secondary,
  },

  bottomSpacing: {
    height: hp(100),
  },
});

export default EventsFilterScreen;
