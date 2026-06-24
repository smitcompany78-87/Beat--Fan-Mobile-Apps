import React, {
  useState,
  useMemo,
  useEffect,
  useRef,
  useCallback,
} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
  RefreshControl,
} from 'react-native';
import { colors, typography, spacing, borderRadius, Setting3, SearchNormal1, CloseCircle } from '../../../theme';
import FilterChip from '../../../components/ui/FilterChip';
import { wp, hp } from '../../../utils/responsive';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import ServiceCard, {
  ServiceCardSkeleton,
} from '../../../components/ui/ServiceCard';
import ConfigurableBottomSheet, {
  BOTTOM_SHEET_TYPES,
  FILTER_SCENARIOS,
} from '../../../components/ui/ConfigurableBottomSheet';
import Toast from '../../../components/ui/Toast';
import { useTranslation } from '../../../hooks/useTranslation';
import {
  useGetServicesQuery,
  useDeleteServiceMutation,
  useToggleServiceStatusMutation,
  useGetServiceCategoriesQuery,
  buildServiceFilterParams,
} from '../../../features/provider/servicesApi';

const ServicesScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const bottomSheetRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  // Debounced search to avoid spamming API on every keystroke
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState({ category: '', status: '' });

  // Toast state
  const [toastVisible, setToastVisible] = useState(false);
  const [toastType, setToastType] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [selectedService, setSelectedService] = useState(null);

  // RTK Query hooks
  const {
    data: servicesResponse,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetServicesQuery(
    buildServiceFilterParams({
      category: filters.category,
      status: filters.status,
      search: debouncedSearch,
    }),
    { skip: false },
  );
  const [deleteService, { isLoading: isDeleting }] = useDeleteServiceMutation();
  const [toggleStatus, { isLoading: isToggling }] =
    useToggleServiceStatusMutation();

  const apiServices = useMemo(
    () => servicesResponse?.data ?? [],
    [servicesResponse],
  );
  const hasApiResponse = servicesResponse != null;
  const hasData = apiServices.length > 0;

  const showSkeleton = isLoading || isFetching || refreshing;
  const showEmptyState = !isLoading && !error && hasApiResponse && !hasData;
  const showErrorState = Boolean(error) && !isLoading;

  const filterBySearch = (list, query) => {
    if (!query.trim()) return list;
    const q = query.toLowerCase();
    return list.filter(
      service =>
        (service.title || service.serviceName || '')
          .toLowerCase()
          .includes(q) ||
        (service.category_name || service.category || '')
          .toLowerCase()
          .includes(q),
    );
  };

  const servicesData = useMemo(
    () => filterBySearch(apiServices, searchQuery),
    [apiServices, searchQuery],
  );

  // Debounce search input
  useEffect(() => {
    const id = setTimeout(() => setDebouncedSearch(searchQuery.trim()), 500);
    return () => clearTimeout(id);
  }, [searchQuery]);

  // Track navigation state
  useEffect(() => {
    const unsubscribe = navigation.addListener('state', e => {
      console.log('Navigation state changed:', e.data.state);
    });
    return unsubscribe;
  }, [navigation]);

  const handleFilterPress = useCallback(() => {
    console.log('Opening filter modal, ref:', bottomSheetRef.current);
    if (
      bottomSheetRef.current &&
      typeof bottomSheetRef.current.present === 'function'
    ) {
      bottomSheetRef.current.present();
    } else {
      console.warn('bottomSheetRef is not available');
    }
  }, []);

  const handleApplyFilter = useCallback(
    newFilters => {
      // Normalize filters: category/status may be object {id,label} or id string
      const normalized = { ...newFilters };
      // category
      if (normalized.category && typeof normalized.category === 'object') {
        normalized.category = normalized.category.id || '';
      }
      // status
      if (normalized.status && typeof normalized.status === 'object') {
        normalized.status = normalized.status.id || '';
      }

      setFilters(normalized);
      bottomSheetRef.current?.dismiss();
      console.log('Applied filters (normalized):', normalized);

      // Prepare display labels for appliedFilters (to show chips)
      const display = {};
      if (newFilters.category) {
        if (typeof newFilters.category === 'object')
          display.category = newFilters.category.label;
        else {
          const found = categoryOptions.find(
            c => String(c.id) === String(newFilters.category),
          );
          display.category = found ? found.label : String(newFilters.category);
        }
      }
      if (newFilters.status) {
        if (typeof newFilters.status === 'object')
          display.status = newFilters.status.label;
        else {
          const found = statusOptions.find(
            s => String(s.id) === String(newFilters.status),
          );
          display.status = found ? found.label : String(newFilters.status);
        }
      }

      setAppliedFilters(display);
    },
    [categoryOptions, statusOptions],
  );

  // Log outgoing params whenever filters/search change for debugging
  useEffect(() => {
    console.log(
      'Requesting services with params:',
      buildServiceFilterParams({
        category: filters.category,
        status: filters.status,
        search: debouncedSearch,
      }),
    );
  }, [filters, debouncedSearch]);

  // State to show applied filters visually
  const [appliedFilters, setAppliedFilters] = useState({});

  // Fetch categories to present as id/label in bottom sheet
  const { data: categoriesResponse } = useGetServiceCategoriesQuery();
  const categoryOptions = useMemo(
    () =>
      (categoriesResponse?.data || []).map(cat => ({
        id: String(cat.id),
        label: cat.name,
      })),
    [categoriesResponse],
  );
  // Keep status options simple: two values
  const statusOptions = useMemo(
    () => [
      { id: 'active', label: t('filter.status.active') },
      { id: 'inactive', label: t('filter.status.inactive') },
    ],
    [t],
  );

  const handleClearFilters = useCallback(() => {
    setFilters({ category: '', status: '' });
    setAppliedFilters({});
  }, []);

  const handleAddService = useCallback(() => {
    console.log('Add Service button pressed');
    navigation.navigate('AddService');
  }, [navigation]);

  const handleServicePress = useCallback(
    service => {
      navigation.navigate('ServiceDetail', { service });
    },
    [navigation],
  );

  const handleEdit = useCallback(
    service => {
      navigation.navigate('EditService', { service });
    },
    [navigation],
  );

  const handleDelete = useCallback(
    service => {
      setSelectedService(service);
      setToastType('delete');
      setToastMessage(t('provider.services.deleteConfirm'));
      setToastVisible(true);
    },
    [t],
  );

  const handleDeactivate = useCallback(
    service => {
      setSelectedService(service);
      setToastType('deactivate');
      setToastMessage(t('provider.services.deactivateConfirm'));
      setToastVisible(true);
    },
    [t],
  );

  const handleConfirmDelete = useCallback(async () => {
    if (!selectedService) return;
    try {
      await deleteService(selectedService.id).unwrap();
      console.log('Service deleted:', selectedService.id);
    } catch (err) {
      console.error('Failed to delete service:', err);
    } finally {
      setToastVisible(false);
      setSelectedService(null);
    }
  }, [deleteService, selectedService]);

  const handleConfirmDeactivate = useCallback(async () => {
    if (!selectedService) return;
    try {
      await toggleStatus({
        id: selectedService.id,
        status: 'inactive',
      }).unwrap();
      console.log('Service deactivated:', selectedService.id);
    } catch (err) {
      console.error('Failed to deactivate service:', err);
    } finally {
      setToastVisible(false);
      setSelectedService(null);
    }
  }, [toggleStatus, selectedService]);

  const handleToastClose = useCallback(() => {
    setToastVisible(false);
    setSelectedService(null);
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await refetch();
    } catch (err) {
      console.error('Failed to refresh services:', err);
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  const ServiceCardWithMenu = useCallback(
    ({ item }) => (
      <ServiceCard
        item={item}
        onPress={handleServicePress}
        onEdit={handleEdit}
        onDeactivate={handleDeactivate}
        onDelete={handleDelete}
      />
    ),
    [handleServicePress, handleEdit, handleDeactivate, handleDelete],
  );

  if (showSkeleton) {
    return (
      <View style={styles.container}>
        <UnifiedHeader
          title={t('provider.services.title')}
          variant="minimal"
          centerTitle={true}
          showBackButton={false}
          rightComponent={
            <TouchableOpacity onPress={handleFilterPress}>
              <Setting3 size={28} color={colors.inputText} variant="Bold" />
            </TouchableOpacity>
          }
          backgroundColor={colors.bgCream}
        />
        <AutoScrollView
          style={styles.scrollView}
          enableBounces={true}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.secondary}
              colors={[colors.secondary]}
            />
          }
        >
          <View style={styles.searchContainer}>
            <View style={styles.searchInput}>
              <TextInput
                style={styles.searchText}
                placeholder={t('provider.services.searchPlaceholder')}
                placeholderTextColor={colors.white}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              <SearchNormal1 size={16} color={colors.white} variant="Linear" />
            </View>
          </View>
          <View style={styles.listContainer}>
            <ServiceCardSkeleton />
            <ServiceCardSkeleton />
            <ServiceCardSkeleton />
          </View>
        </AutoScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('provider.services.title')}
        variant="minimal"
        centerTitle={true}
        showBackButton={false}
        rightComponent={
          <TouchableOpacity onPress={handleFilterPress}>
            <Setting3 size={28} color={colors.inputText} variant="Bold" />
          </TouchableOpacity>
        }
        backgroundColor={colors.bgCream}
      />

      <ConfigurableBottomSheet
        ref={bottomSheetRef}
        type={BOTTOM_SHEET_TYPES.FILTER}
        config={{
          scenario: FILTER_SCENARIOS.SERVICE_FILTER,
          onApply: newFilters => {
            console.log('Applying filters:', newFilters);
            handleApplyFilter(newFilters);
          },
          initialFilters: filters,
          categories: categoryOptions,
          statuses: statusOptions,
        }}
      />

      <AutoScrollView
        style={styles.scrollView}
        enableBounces={true}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.secondary}
            colors={[colors.secondary]}
          />
        }
      >
        <View style={styles.searchContainer}>
          <View style={styles.searchInput}>
            <TextInput
              style={styles.searchText}
              placeholder={t('provider.services.searchPlaceholder')}
              placeholderTextColor={colors.white}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <SearchNormal1 size={16} color={colors.white} variant="Linear" />
          </View>
          {/* Applied filters chips */}
          {appliedFilters &&
            (appliedFilters.category || appliedFilters.status) && (
              <View style={styles.appliedFiltersRow}>
                {appliedFilters.category ? (
                  <FilterChip
                    label={
                      appliedFilters.category &&
                      typeof appliedFilters.category === 'object'
                        ? appliedFilters.category.label ||
                          String(appliedFilters.category.id)
                        : String(appliedFilters.category)
                    }
                    onRemove={() => {
                      setFilters(prev => ({ ...prev, category: '' }));
                      setAppliedFilters(prev => ({ ...prev, category: '' }));
                    }}
                  />
                ) : null}
                {appliedFilters.status ? (
                  <FilterChip
                    label={
                      appliedFilters.status &&
                      typeof appliedFilters.status === 'object'
                        ? appliedFilters.status.label ||
                          String(appliedFilters.status.id)
                        : String(appliedFilters.status)
                    }
                    onRemove={() => {
                      setFilters(prev => ({ ...prev, status: '' }));
                      setAppliedFilters(prev => ({ ...prev, status: '' }));
                    }}
                  />
                ) : null}
                <TouchableOpacity
                  onPress={handleClearFilters}
                  style={styles.clearFiltersButton}
                >
                  <Text style={styles.clearFiltersText}>
                    {t('filter.clear')}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
        </View>

        <View style={styles.listContainer}>
          {showErrorState ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>
                {t('provider.services.loadError')}
              </Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={() => refetch()}
              >
                <Text style={styles.retryButtonText}>
                  {t('provider.services.retry')}
                </Text>
              </TouchableOpacity>
            </View>
          ) : servicesData && servicesData.length > 0 ? (
            <FlatList
              data={servicesData}
              renderItem={({ item }) => <ServiceCardWithMenu item={item} />}
              keyExtractor={item => String(item.id)}
              scrollEnabled={false}
              contentContainerStyle={styles.servicesList}
            />
          ) : showEmptyState ? (
            <View style={styles.noResultsContainer}>
              <Text style={styles.noResultsTitle}>
                {t('provider.services.noResultsTitle')}
              </Text>
              <Text style={styles.noResultsText}>
                {t('provider.services.noResultsMessage')}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.bottomSpacing} />
      </AutoScrollView>

      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAddService}
        activeOpacity={0.9}
      >
        <Text style={styles.addButtonText}>
          {t('provider.services.addService')}
        </Text>
      </TouchableOpacity>

      <Toast
        visible={toastVisible}
        type={toastType}
        message={toastMessage}
        onHidden={handleToastClose}
        onSecondaryButtonPress={handleToastClose}
        onDangerButtonPress={
          toastType === 'delete' ? handleConfirmDelete : handleConfirmDeactivate
        }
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
  searchContainer: {
    paddingHorizontal: wp(24),
    paddingTop: hp(16),
    paddingBottom: hp(16),
  },
  searchInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(10),
    paddingHorizontal: wp(16),
    paddingVertical: hp(12),
    borderWidth: 1,
    borderColor: colors.bgCream,
  },
  searchText: {
    ...typography.bodySmall,
    color: colors.white,
    flex: 1,
    letterSpacing: 0.2,
  },
  listContainer: {
    paddingHorizontal: wp(24),
  },
  servicesList: {
    gap: hp(16),
  },
  appliedFiltersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp(8),
    gap: wp(8),
  },
  filterChip: {
    backgroundColor: colors.inputBackground,
    paddingHorizontal: wp(10),
    paddingVertical: hp(6),
    borderRadius: 20,
  },
  filterChipText: {
    ...typography.caption,
    color: colors.white,
  },
  clearFiltersButton: {
    marginLeft: wp(8),
  },
  clearFiltersText: {
    ...typography.caption,
    color: colors.secondary,
  },
  addButton: {
    position: 'absolute',
    right: wp(24),
    bottom: hp(120),
    backgroundColor: colors.inputText,
    borderRadius: 12.6,
    paddingHorizontal: wp(24),
    paddingVertical: hp(14),
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 14,
    },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 8,
  },
  addButtonText: {
    ...typography.medium,
    fontSize: 14.4,
    lineHeight: 18,
    color: colors.bgLight,
  },
  bottomSpacing: {
    height: hp(100),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bgCream,
  },
  errorContainer: {
    paddingVertical: hp(36),
    alignItems: 'center',
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    marginBottom: hp(16),
  },
  retryButton: {
    backgroundColor: colors.inputText,
    borderRadius: borderRadius(12),
    paddingHorizontal: wp(24),
    paddingVertical: hp(12),
  },
  retryButtonText: {
    ...typography.medium,
    color: colors.bgLight,
  },
  noResultsContainer: {
    paddingVertical: hp(36),
    alignItems: 'center',
  },
  noResultsTitle: {
    ...typography.h6,
    color: colors.inputText,
    marginBottom: hp(8),
  },
  noResultsText: {
    ...typography.bodySmall,
    color: colors.inputText,
    textAlign: 'center',
    paddingHorizontal: wp(12),
  },
});

export default ServicesScreen;
