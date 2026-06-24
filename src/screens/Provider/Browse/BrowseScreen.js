/**
 * Browse Screen
 * Screen for browsing providers/events after profile setup
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import { colors, typography, getIconByName, CloseCircle, spacing, borderRadius } from '../../../theme';
import { wp, hp } from '../../../utils/responsive';
import FilterChip from '../../../components/ui/FilterChip';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader, {
  HEADER_VARIANTS,
} from '../../../components/layout/UnifiedHeader';
import SegmentedControl from '../../../components/ui/SegmentedControl';
import ProviderCard, {
  ProviderCardSkeleton,
} from '../../../components/ui/ProviderCard';
import ConfigurableBottomSheet, {
  BOTTOM_SHEET_TYPES,
  FILTER_SCENARIOS,
} from '../../../components/ui/ConfigurableBottomSheet';
import { useTranslation } from '../../../hooks/useTranslation';
import * as providerApiHooks from '../../../features/provider/providerApi';
import { buildProviderListParams } from '../../../features/provider/providerApi';
import { PrimaryButton } from '../../../components/ui/Buttons';
import { useAuth } from '../../../context/AuthContext';

const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

const CategoryTabsSkeleton = () => (
  <View style={styles.categorySkeletonRow}>
    <View style={styles.categorySkeletonTabShell}>
      <SkeletonBlock style={[styles.categorySkeletonText, { width: '58%' }]} />
    </View>
    <View style={styles.categorySkeletonTabShell}>
      <SkeletonBlock style={[styles.categorySkeletonText, { width: '50%' }]} />
    </View>
    <View style={styles.categorySkeletonTabShell}>
      <SkeletonBlock style={[styles.categorySkeletonText, { width: '36%' }]} />
    </View>
    <View style={styles.categorySkeletonTabShell}>
      <SkeletonBlock style={[styles.categorySkeletonText, { width: '62%' }]} />
    </View>
  </View>
);

const BrowseScreen = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  // Active tab will be category id (string/number) or 'all'
  const [activeTab, setActiveTab] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  // Filters applied from bottom sheet
  const [filters, setFilters] = useState({
    activity: '',
    instrument: '',
    location: '',
    status: '',
  });

  // Bottom sheet ref
  const filterSheetRef = useRef(null);

  const { user } = useAuth();

  // Get profile image from user object
  const profileImage =
    user?.image ||
    user?.profile_image ||
    user?.avatar ||
    user?.user_detail?.image ||
    user?.user_detail?.profile_image ||
    user?.user_detail?.avatar;

  // Get icons from theme
  const Category = getIconByName('Category');
  const Camera = getIconByName('Camera');
  const FilterSearch = getIconByName('FilterSearch');

  // RTK Query hooks (with safe fallbacks if hooks are not yet available due to module load order)
  const useGetAllCategoriesQuery =
    providerApiHooks.useGetAllCategoriesQuery ||
    (() => ({ data: null, isLoading: false, error: null, refetch: null }));
  const useGetAllProvidersQuery =
    providerApiHooks.useGetAllProvidersQuery ||
    (() => ({ data: null, isLoading: false, error: null, refetch: null }));

  const {
    data: categoriesResponse,
    isLoading: categoriesLoading,
    error: categoriesError,
    refetch: refetchCategories,
  } = useGetAllCategoriesQuery();

  const providerQueryParams = useMemo(
    () =>
      buildProviderListParams({
        category_id: activeTab && activeTab !== 'all' ? activeTab : undefined,
        activity: filters.activity,
        instrument: filters.instrument,
        location: filters.location,
        status: filters.status,
      }),
    [activeTab, filters],
  );

  const {
    data: providersResponse,
    isLoading: providersLoading,
    isFetching: providersFetching,
    error: providersError,
    refetch: refetchProviders,
  } = useGetAllProvidersQuery(providerQueryParams, {
    skip: false,
    // Use splash prefetch cache on first mount; arg changes still fetch new data
    refetchOnMountOrArgChange: false,
  });

  const categories = categoriesResponse?.data ?? [];

  // providers: only use API data; if empty -> show empty state (no fallback)
  const providers =
    providersResponse?.data && providersResponse.data.length > 0
      ? providersResponse.data
      : [];

  const showProvidersSkeleton =
    providersLoading || providersFetching || refreshing;
  const error = providersError || categoriesError;

  // Tabs configuration from categories
  const tabs = categories.map(cat => ({ id: cat.id, label: cat.name }));

  const handleViewProfile = (providerId, provider) => {
    // Pass both providerId and the full provider object for fallback
    navigation.navigate('ProviderProfileDetails', {
      providerId,
      provider,
    });
  };

  const handleFilterApply = applied => {
    console.log('Filters applied:', applied);
    // Save filters so the provider query updates automatically
    setFilters(prev => ({ ...prev, ...applied }));
    // Close the filter sheet after applying
    filterSheetRef.current?.dismiss();
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      if (refetchProviders) await refetchProviders();
      if (refetchCategories) await refetchCategories();
    } catch (err) {
      console.error('Failed to refresh:', err);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header - Using UnifiedHeader with browse variant */}
      <UnifiedHeader
        variant={HEADER_VARIANTS.browse}
        userName={user?.name || 'User'}
        profileImage={profileImage}
        onProfilePress={() => navigation.navigate('Profile')}
        onFilterPress={() => {
          console.log(
            'BrowseScreen onFilterPress called, ref:',
            filterSheetRef.current,
          );
          if (
            filterSheetRef.current &&
            typeof filterSheetRef.current.present === 'function'
          ) {
            filterSheetRef.current.present();
          } else {
            console.warn('filterSheetRef is not available');
          }
        }}
      />
      <ConfigurableBottomSheet
        ref={filterSheetRef}
        type={BOTTOM_SHEET_TYPES.FILTER}
        config={{
          scenario: FILTER_SCENARIOS.PROVIDER_FILTER,
          onApply: handleFilterApply,
          initialFilters: filters,
          categories: categories.map(c => c.name),
        }}
      />
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardAware={true}
        showsVerticalScrollIndicator={false}
        enableBounces={true}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.secondary}
            colors={[colors.secondary]}
          />
        }
      >
        {showProvidersSkeleton ? (
          <CategoryTabsSkeleton />
        ) : (
          tabs.length > 0 && (
            <SegmentedControl
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          )
        )}

        {/* Applied Filters Chips */}
        {(filters.activity || filters.instrument || filters.location) && (
          <View style={styles.filtersRow}>
            <View style={styles.chipsContainer}>
              {filters.activity ? (
                <FilterChip
                  label={filters.activity}
                  onRemove={() =>
                    setFilters(prev => ({ ...prev, activity: '' }))
                  }
                  key="activity"
                />
              ) : null}

              {filters.instrument ? (
                <FilterChip
                  label={filters.instrument}
                  onRemove={() =>
                    setFilters(prev => ({ ...prev, instrument: '' }))
                  }
                  key="instrument"
                />
              ) : null}

              {filters.location ? (
                <FilterChip
                  label={filters.location}
                  onRemove={() =>
                    setFilters(prev => ({ ...prev, location: '' }))
                  }
                  key="location"
                />
              ) : null}
            </View>

            <TouchableOpacity
              onPress={() =>
                setFilters({
                  activity: '',
                  instrument: '',
                  location: '',
                  status: '',
                })
              }
            >
              <Text style={styles.clearAllText}>
                {t('provider.browse.actions.clearAll') || 'Clear all'}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Provider Cards - show skeletons while loading, then real cards, then empty state */}
        <View style={styles.cardsContainer}>
          {showProvidersSkeleton ? (
            <>
              <ProviderCardSkeleton />
              <ProviderCardSkeleton />
              <ProviderCardSkeleton />
            </>
          ) : providers.length === 0 ? (
            <View style={styles.emptyContainer}>
              <FastImage
                source={require('../../../assets/create-account-bg1.png')}
                style={styles.emptyImage}
                resizeMode={FastImage.resizeMode.contain}
              />
              <Text style={styles.emptyTitle}>
                {t('provider.browse.noProviderTitle') || 'No providers yet'}
              </Text>
              <Text style={styles.emptyText}>
                {t('provider.browse.noProvider') ||
                  'There are no providers matching your selection right now.'}
              </Text>
              <View style={styles.emptyButtonWrap}>
                <PrimaryButton
                  title={t('provider.browse.actions.refresh') || 'Refresh'}
                  onPress={handleRefresh}
                />
              </View>
            </View>
          ) : (
            providers.map(provider => {
              // Prefer provider_type from user_detail; fallback to provider.type
              const rawType =
                provider.user_detail?.provider_type || provider.type || '';
              const displayType = rawType
                ? rawType.charAt(0).toUpperCase() + rawType.slice(1)
                : '';

              return (
                <ProviderCard
                  key={provider.id}
                  provider={provider}
                  name={provider.name}
                  type={displayType}
                  category={
                    provider.user_detail?.category_name ||
                    provider.category_name ||
                    provider.category ||
                    ''
                  }
                  location={
                    provider.user_detail?.city ||
                    provider.city ||
                    provider.location
                  }
                  activity={
                    provider.user_detail?.activity_type ||
                    provider.activity ||
                    provider.activity_type ||
                    ''
                  }
                  onPress={() => handleViewProfile(provider.id, provider)}
                />
              );
            })
          )}
        </View>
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
  scrollContent: {
    paddingBottom: 100,
  },
  cardsContainer: {
    paddingHorizontal: 24,
    paddingTop: 20,
    gap: 16,
  },
  categorySkeletonRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 10,
  },
  categorySkeletonTabShell: {
    flex: 1,
    height: hp(34),
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(8),
  },
  categorySkeletonText: {
    height: hp(10),
    borderRadius: 4,
  },
  skeletonBlock: {
    backgroundColor: 'rgba(239, 228, 204, 0.22)',
    borderRadius: 12,
  },
  loadingContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyImage: {
    width: 180,
    height: 120,
    marginBottom: 16,
  },
  emptyTitle: {
    ...typography.h6,
    color: colors.black,
    marginBottom: 8,
  },
  emptyButtonWrap: {
    marginTop: 16,
    width: '60%',
  },
  errorContainer: {
    paddingVertical: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: 12,
  },
  filtersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginTop: 12,
    marginBottom: 8,
  },
  chipsContainer: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    paddingHorizontal: wp(10),
    paddingVertical: hp(6),
    borderRadius: borderRadius(20),
  },
  chipText: {
    ...typography.caption,
    color: colors.white,
    marginRight: wp(6),
  },
  clearAllText: {
    ...typography.bodySmall,
    color: colors.secondary,
  },
});

export default BrowseScreen;
