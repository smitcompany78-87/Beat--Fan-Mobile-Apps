/**
 * Favourites Screen
 * Displays user's favorite services and events in tabs
 */

import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Text, TouchableOpacity } from 'react-native';
import { colors, spacing, typography, fontSize, borderRadius } from '../../../theme';
import Card from '../../../components/ui/Card';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { useAuth } from '../../../context/AuthContext';
import { useTranslation } from '../../../hooks/useTranslation';
import {
  useGetAllFavoriteServicesQuery,
  useGetAllFavoriteEventsQuery,
} from '../../../features/customer/customerApi';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Card Skeleton
const CardSkeleton = ({ width, height }) => (
  <View style={[styles.cardSkeleton, { width, height }]} />
);

const FavouritesScreen = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const userType = user?.role || 'customer';

  // State for tabs
  const [activeTab, setActiveTab] = useState('services'); // 'services' or 'events'

  // API hooks
  const {
    data: servicesResponse,
    isLoading: isLoadingServices,
    error: servicesError,
  } = useGetAllFavoriteServicesQuery();

  const {
    data: eventsResponse,
    isLoading: isLoadingEvents,
    error: eventsError,
  } = useGetAllFavoriteEventsQuery();

  const CARD_WIDTH = (SCREEN_WIDTH - 48 - 16) / 2; // (screen - padding - gap) / 2
  const CARD_HEIGHT = 244;

  // Get favorites based on active tab
  const favoritesData =
    activeTab === 'services' ? servicesResponse?.data || [] : eventsResponse?.data || [];

  const isLoading =
    activeTab === 'services' ? isLoadingServices : isLoadingEvents;
  const error = activeTab === 'services' ? servicesError : eventsError;

  const handleCardPress = item => {
    console.log('Card pressed:', item);
    // Navigate to event detail
    // navigation.navigate('EventDetail', { event: item });
  };

  const handleFavoritePress = item => {
    console.log('Favorite pressed:', item);
    // Toggle favorite status - API call to be implemented
  };

  // Render tab buttons
  const renderTabButtons = () => (
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[styles.tabButton, activeTab === 'services' && styles.tabButtonActive]}
        onPress={() => setActiveTab('services')}
      >
        <Text
          style={[
            styles.tabButtonText,
            activeTab === 'services' && styles.tabButtonTextActive,
          ]}
        >
          Services
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tabButton, activeTab === 'events' && styles.tabButtonActive]}
        onPress={() => setActiveTab('events')}
      >
        <Text
          style={[
            styles.tabButtonText,
            activeTab === 'events' && styles.tabButtonTextActive,
          ]}
        >
          Events
        </Text>
      </TouchableOpacity>
    </View>
  );

  // Render 2-column grid
  const renderTwoColumnGrid = () => {
    const rows = [];
    for (let i = 0; i < favoritesData.length; i += 2) {
      rows.push(favoritesData.slice(i, i + 2));
    }

    if (rows.length === 0) return null;

    return (
      <View style={styles.gridContainer}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map(item => (
              <Card
                key={item.id}
                image={
                  item.image
                    ? { uri: item.image }
                    : require('../../../assets/create-account-bg1.png')
                }
                title={item.name || item.title}
                subtitle={item.category}
                width={CARD_WIDTH}
                height={CARD_HEIGHT}
                isFavorite={true}
                onPress={() => handleCardPress(item)}
                onFavoritePress={() => handleFavoritePress(item)}
                favoriteIconColor={colors.secondary}
                favoriteButtonBgColor="rgba(1, 1, 1, 0.5)"
                style={styles.card}
                userType={userType}
              />
            ))}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader title={t('favourites.title')} showBackButton={true} />

      {/* Tab Buttons */}
      {renderTabButtons()}

      {/* Favorites Grid */}
      <AutoScrollView style={styles.scrollView}>
        {isLoading ? (
          // Skeleton loading state
          <>
            <View style={styles.row}>
              <CardSkeleton width={CARD_WIDTH} height={CARD_HEIGHT} />
              <CardSkeleton width={CARD_WIDTH} height={CARD_HEIGHT} />
            </View>
            <View style={styles.row}>
              <CardSkeleton width={CARD_WIDTH} height={CARD_HEIGHT} />
              <CardSkeleton width={CARD_WIDTH} height={CARD_HEIGHT} />
            </View>
          </>
        ) : error ? (
          // Error state
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>{t('errorState.favorites')}</Text>
            <Text style={styles.emptyText}>
              {error.data?.message || error.message || 'Please try again later'}
            </Text>
          </View>
        ) : favoritesData.length === 0 ? (
          // Empty state
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>
              {activeTab === 'services'
                ? 'No favorite services yet'
                : 'No favorite events yet'}
            </Text>
          </View>
        ) : (
          // Favorites grid
          renderTwoColumnGrid()
        )}

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </AutoScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },

  // ScrollView Styles
  scrollView: {
    flex: 1,
  },

  // Grid Styles
  gridContainer: {
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(100),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing(16),
  },

  // Card Style
  card: {
    borderRadius: 20.43,
  },

  // Tab Styles
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing(24),
    paddingTop: spacing(16),
    paddingBottom: spacing(8),
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  tabButton: {
    flex: 1,
    paddingVertical: spacing(12),
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabButtonActive: {
    borderBottomColor: colors.secondary,
  },
  tabButtonText: {
    ...typography.medium,
    fontSize: fontSize(16),
    color: colors.gray,
  },
  tabButtonTextActive: {
    color: colors.secondary,
  },

  // Skeleton Styles
  skeletonBlock: {
    backgroundColor: 'rgba(239, 228, 204, 0.22)',
    borderRadius: borderRadius(12),
  },
  cardSkeleton: {
    backgroundColor: colors.inputFieldBg,
    borderRadius: borderRadius(20),
  },

  // Empty/Error Styles
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing(50),
  },
  emptyTitle: {
    ...typography.medium,
    fontSize: 16,
    color: colors.loginBackground,
    marginBottom: spacing(8),
  },
  emptyText: {
    ...typography.regular,
    fontSize: 14,
    color: colors.gray,
  },
});

export default FavouritesScreen;
