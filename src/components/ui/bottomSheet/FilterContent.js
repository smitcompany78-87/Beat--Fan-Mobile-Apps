/**
 * Filter Content Component
 * Reusable filter content for different filter scenarios
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
} from 'react-native';
import { colors, typography, Location, SearchNormal1 } from '../../../theme';
import { wp, hp, spacing, borderRadius } from '../../../utils/responsive';
import Button, { BUTTON_VARIANTS } from '../Button';
import Dropdown from '../Dropdown';
import { useTranslation } from '../../../hooks/useTranslation';

// Filter scenarios
export const FILTER_SCENARIOS = {
  PROVIDER_FILTER: 'provider_filter', // For browse screen - activity, instrument, location
  SERVICE_FILTER: 'service_filter', // For services screen - category, status
  INSTRUMENTS: 'instruments', // For instrument selection toggle list
  LOCATION: 'location', // For location-only filter
};

// Filter options - labels will be translated in component
const ACTIVITY_OPTIONS = [
  { id: 'music', labelKey: 'filter.activities.music' },
  { id: 'entertainment', labelKey: 'filter.activities.entertainment' },
  { id: 'events', labelKey: 'filter.activities.events' },
];

const INSTRUMENT_OPTIONS = [
  { id: 'guitar', labelKey: 'filter.instruments.guitar' },
  { id: 'drums', labelKey: 'filter.instruments.drums' },
  { id: 'piano', labelKey: 'filter.instruments.piano' },
  { id: 'vocals', labelKey: 'filter.instruments.vocals' },
  { id: 'dj', labelKey: 'filter.instruments.dj' },
];

const LOCATION_OPTIONS = [
  { id: 'london', label: 'London' },
  { id: 'manchester', label: 'Manchester' },
  { id: 'birmingham', label: 'Birmingham' },
  { id: 'liverpool', label: 'Liverpool' },
];

const FilterContent = ({
  scenario = FILTER_SCENARIOS.LOCATION,
  onApply,
  onClose,
  initialFilters = {},
  categories = [],
  statuses = [],
}) => {
  console.log(
    'FilterContent: scenario:',
    scenario,
    'initialFilters:',
    initialFilters,
  );
  const { t } = useTranslation();

  // Translate activity/instrument option labels so Dropdown receives {id,label}
  const activityOptionsTranslated = ACTIVITY_OPTIONS.map(opt => ({
    id: opt.id,
    label: t(opt.labelKey),
  }));
  const instrumentOptionsTranslated = INSTRUMENT_OPTIONS.map(opt => ({
    id: opt.id,
    label: t(opt.labelKey),
  }));

  // Local state for selections
  const [location, setLocation] = useState(initialFilters.location || '');
  const [instruments, setInstruments] = useState(
    instrumentOptionsTranslated.map(inst => ({
      ...inst,
      selected: initialFilters.instruments?.includes(inst.id) || false,
    })),
  );
  // Normalize initial category/status to id string if passed as object
  const [category, setCategory] = useState(
    initialFilters.category && typeof initialFilters.category === 'object'
      ? String(initialFilters.category.id)
      : initialFilters.category || '',
  );
  const [status, setStatus] = useState(
    initialFilters.status && typeof initialFilters.status === 'object'
      ? String(initialFilters.status.id)
      : initialFilters.status || '',
  );

  // Provider-filter specific state (lifted so the main Apply button can use them)
  const [providerActivity, setProviderActivity] = useState(
    initialFilters.activity || '',
  );
  const [providerInstrument, setProviderInstrument] = useState(
    initialFilters.instrument || '',
  );
  const [providerLocation, setProviderLocation] = useState(
    initialFilters.location || '',
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Mock search results for Google Places API integration
  const mockSearchResults = [
    { id: '1', name: 'London, United Kingdom', address: 'London, UK' },
    { id: '2', name: 'Manchester, United Kingdom', address: 'Manchester, UK' },
    { id: '3', name: 'Birmingham, United Kingdom', address: 'Birmingham, UK' },
    { id: '4', name: 'Liverpool, United Kingdom', address: 'Liverpool, UK' },
    { id: '5', name: 'Edinburgh, United Kingdom', address: 'Edinburgh, UK' },
    { id: '6', name: 'Glasgow, United Kingdom', address: 'Glasgow, UK' },
  ];

  const handleInstrumentToggle = instrumentId => {
    setInstruments(prev =>
      prev.map(inst =>
        inst.id === instrumentId ? { ...inst, selected: !inst.selected } : inst,
      ),
    );
  };

  const handleApply = () => {
    if (scenario === FILTER_SCENARIOS.PROVIDER_FILTER) {
      onApply?.({
        activity: providerActivity,
        instrument: providerInstrument,
        location: providerLocation,
      });
    } else if (scenario === FILTER_SCENARIOS.LOCATION) {
      onApply?.({ location });
    } else if (scenario === FILTER_SCENARIOS.INSTRUMENTS) {
      const selectedIds = instruments
        .filter(inst => inst.selected)
        .map(inst => inst.id);
      onApply?.({ instruments: selectedIds });
    } else if (
      scenario === FILTER_SCENARIOS.SERVICE_FILTER ||
      scenario === FILTER_SCENARIOS.SERVICE
    ) {
      onApply?.({ category, status });
    }
    onClose?.();
  };

  console.log('FilterContent: handleApply completed');

  const handleSearch = query => {
    setSearchQuery(query);
    if (query.length > 2) {
      setIsSearching(true);
      // Mock search - in real implementation, this would call Google Places API
      setTimeout(() => {
        const filteredResults = mockSearchResults.filter(
          item =>
            item.name.toLowerCase().includes(query.toLowerCase()) ||
            item.address.toLowerCase().includes(query.toLowerCase()),
        );
        setSearchResults(filteredResults);
        setIsSearching(false);
      }, 500);
    } else {
      setSearchResults([]);
    }
  };

  const handleLocationSelect = selectedLocation => {
    setLocation(selectedLocation.name);
    setSearchQuery('');
    setSearchResults([]);
  };

  // Render location filter (Scenario 1)
  const renderLocationFilter = () => (
    <View style={styles.filterContent}>
      {/* Search Input */}
      <View style={styles.searchInputContainer}>
        <Location
          size={20}
          color={colors.secondary}
          variant="Linear"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder={t('filter.searchLocation')}
          placeholderTextColor={colors.loginBackground}
          value={searchQuery}
          onChangeText={handleSearch}
          autoCorrect={false}
        />
        {isSearching && (
          <Text style={styles.searchingText}>{t('common.searching')}</Text>
        )}
      </View>

      {/* Selected Location Display */}
      {location && !searchQuery && (
        <View style={styles.selectedLocationContainer}>
          <Location size={20} color={colors.secondary} variant="Linear" />
          <Text style={styles.selectedLocationText}>{location}</Text>
        </View>
      )}

      {/* Search Results */}
      {searchResults.length > 0 && (
        <View style={styles.searchResultsContainer}>
          <FlatList
            data={searchResults}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.searchResultItem}
                onPress={() => handleLocationSelect(item)}
                activeOpacity={0.7}
              >
                <Location size={16} color={colors.secondary} variant="Linear" />
                <View style={styles.searchResultTextContainer}>
                  <Text style={styles.searchResultName}>{item.name}</Text>
                  <Text style={styles.searchResultAddress}>{item.address}</Text>
                </View>
              </TouchableOpacity>
            )}
            style={styles.searchResultsList}
            showsVerticalScrollIndicator={false}
          />
        </View>
      )}
    </View>
  );

  // Render instrument filter (Scenario 2)
  const renderInstrumentFilter = () => (
    <View style={styles.filterContent}>
      {instruments.map((instrument, index) => (
        <Button
          key={instrument.id}
          variant={BUTTON_VARIANTS.TOGGLE}
          title={instrument.label}
          selected={instrument.selected}
          onPress={() => handleInstrumentToggle(instrument.id)}
          style={styles.instrumentButton}
        />
      ))}
    </View>
  );

  // Render provider filter (For browse screen - activity, instrument, location)
  const renderProviderFilter = () => {
    return (
      <View style={styles.filterContent}>
        <Dropdown
          placeholder={t('filter.activity')}
          value={providerActivity}
          options={activityOptionsTranslated}
          onSelect={setProviderActivity}
          backgroundColor={colors.inputBackground}
          textColor={colors.inputText}
        />
        <View style={styles.dropdownSpacer} />
        <Dropdown
          placeholder={t('filter.instrument')}
          value={providerInstrument}
          options={instrumentOptionsTranslated}
          onSelect={setProviderInstrument}
          backgroundColor={colors.inputBackground}
          textColor={colors.inputText}
        />
        <View style={styles.dropdownSpacer} />
        <Dropdown
          placeholder={t('filter.location')}
          value={providerLocation}
          options={LOCATION_OPTIONS}
          onSelect={setProviderLocation}
          backgroundColor={colors.inputBackground}
          textColor={colors.inputText}
        />
      </View>
    );
  };

  // Render service filter (For services screen - category, status)
  const renderServiceFilter = () => {
    // Transform categories to dropdown format. Accept either array of strings or array of objects {id,name}
    const categoryOptions = (categories || []).map(cat => {
      if (cat && typeof cat === 'object') {
        return {
          id: String(cat.id),
          label: cat.name || cat.category_name || cat.label || String(cat.id),
        };
      }
      return { id: String(cat), label: String(cat) };
    });

    // Transform statuses to dropdown format
    const statusOptions = (statuses || []).map(st => {
      if (st && typeof st === 'object') {
        return {
          id: String(st.id),
          label: st.name || st.status_name || st.label || String(st.id),
        };
      }
      return { id: String(st), label: String(st) };
    });

    console.log('Service Filter - categoryOptions:', categoryOptions);
    console.log('Service Filter - statusOptions:', statusOptions);

    return (
      <View style={styles.filterContent}>
        <Dropdown
          placeholder={t('filter.category')}
          value={category}
          options={categoryOptions}
          onSelect={setCategory}
          backgroundColor={colors.inputBackground}
          textColor={colors.inputText}
        />
        <View style={styles.dropdownSpacer} />
        <Dropdown
          placeholder={t('filter.status')}
          value={status}
          options={statusOptions}
          onSelect={setStatus}
          backgroundColor={colors.inputBackground}
          textColor={colors.inputText}
        />
      </View>
    );
  };

  // Render based on scenario
  const renderContent = () => {
    console.log('Rendering content for scenario:', scenario);
    switch (scenario) {
      case FILTER_SCENARIOS.PROVIDER_FILTER:
        return renderProviderFilter();
      case FILTER_SCENARIOS.SERVICE_FILTER:
        return renderServiceFilter();
      case FILTER_SCENARIOS.INSTRUMENTS:
        return renderInstrumentFilter();
      case FILTER_SCENARIOS.LOCATION:
        return renderLocationFilter();
      default:
        console.log('Default scenario rendered');
        return renderProviderFilter();
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderContent()}
      </ScrollView>

      {/* Apply Button */}
      <View style={styles.buttonContainer}>
        <Button
          variant={BUTTON_VARIANTS.PRIMARY}
          title={t('filter.apply')}
          onPress={handleApply}
          style={styles.filterButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing(24),
  },
  scrollView: {
    flex: 1,
    borderWidth: 0,
    borderColor: 'transparent',
  },
  scrollContent: {
    paddingTop: spacing(16),
    paddingBottom: spacing(8),
    borderWidth: 0,
    borderColor: 'transparent',
    borderBottomWidth: 0,
    backgroundColor: colors.background,
  },
  filterContent: {
    // Padding handled by scrollContent
    borderWidth: 0,
    borderColor: 'transparent',
  },

  // Location Filter Styles
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    paddingHorizontal: spacing(12),
    paddingVertical: spacing(10),
    height: hp(49),
  },
  searchIcon: {
    marginRight: spacing(10),
  },
  searchInput: {
    flex: 1,
    ...typography.label,
    color: colors.loginBackground,
    padding: 0,
  },
  searchingText: {
    ...typography.caption,
    color: colors.secondary,
    marginLeft: spacing(8),
  },
  selectedLocationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    paddingHorizontal: spacing(12),
    paddingVertical: spacing(10),
    marginTop: spacing(12),
    height: hp(49),
  },
  selectedLocationText: {
    ...typography.label,
    color: colors.loginBackground,
    marginLeft: spacing(10),
  },
  searchResultsContainer: {
    marginTop: spacing(12),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(8),
    maxHeight: hp(250),
  },
  searchResultsList: {
    maxHeight: hp(250),
  },
  searchResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(12),
    paddingVertical: spacing(12),
  },
  searchResultTextContainer: {
    marginLeft: spacing(10),
    flex: 1,
  },
  searchResultName: {
    ...typography.label,
    color: colors.loginBackground,
  },
  searchResultAddress: {
    ...typography.caption,
    color: colors.loginBackground,
    marginTop: spacing(2),
  },

  // Instrument Filter Styles
  instrumentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(12.03),
    paddingHorizontal: spacing(9.76),
    paddingVertical: spacing(9.76),
    marginBottom: spacing(10),
    height: hp(48.82),
    borderWidth: 0.59,
    borderColor: 'rgba(138, 138, 138, 0.16)',
  },

  // Button Styles
  buttonContainer: {
    paddingTop: spacing(16),
    paddingBottom: spacing(24),
  },
  dropdownSpacer: {
    height: spacing(12),
  },
  filterButton: {
    backgroundColor: colors.inputText, // Changed to #204342
  },
});

export default FilterContent;
