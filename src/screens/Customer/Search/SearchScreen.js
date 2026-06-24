/**
 * Search Screen
 * Search screen for finding events and services.
 */

import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from '../../../hooks/useTranslation';
import { colors, typography, spacing, wp, hp, borderRadius } from '../../../theme';
import Card from '../../../components/ui/Card';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { useAuth } from '../../../context/AuthContext';
import {
  useGetAllEventsQuery,
  useGetAllServicesQuery,
} from '../../../features/customer/customerApi';

const SearchScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const userType = user?.role || 'customer';
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState({});

  const {
    data: eventsResponse,
    isLoading: isLoadingEvents,
    isFetching: isFetchingEvents,
  } = useGetAllEventsQuery({}, { skip: false });

  const {
    data: servicesResponse,
    isLoading: isLoadingServices,
    isFetching: isFetchingServices,
  } = useGetAllServicesQuery({}, { skip: false });

  const normalizeImageSource = (image, fallback) => {
    if (!image) return fallback;
    if (typeof image === 'string') return { uri: image };
    return image;
  };

  const events = useMemo(
    () =>
      (eventsResponse?.data || []).map(event => ({
        id: `event-${event.id}`,
        type: 'event',
        title: event.title || event.name || 'Untitled event',
        name: event.title || event.name || 'Untitled event',
        category: event.category_name || event.category || '',
        image: normalizeImageSource(
          event.image,
          require('../../../assets/create-account-bg1.png'),
        ),
      })),
    [eventsResponse],
  );

  const services = useMemo(
    () =>
      (servicesResponse?.data || []).map(service => ({
        id: `service-${service.id}`,
        type: 'service',
        title: service.title || service.name || 'Untitled service',
        name: service.title || service.name || 'Untitled service',
        serviceName: service.serviceName || service.title || service.name || 'Untitled service',
        category:
          service.category_relation?.name ||
          service.category_name ||
          service.category ||
          '',
        image: normalizeImageSource(
          service.image ||
            service.attachments?.[0]?.attachment_url ||
            service.attachments?.[0]?.url,
          require('../../../assets/login-bg.png'),
        ),
      })),
    [servicesResponse],
  );

  const mixedResults = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const combined = [...events, ...services];

    if (!normalizedQuery) return combined;

    return combined.filter(item => {
      const searchableText = [
        item.title,
        item.name,
        item.serviceName,
        item.category,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });
  }, [searchQuery, events, services]);

  const isLoading = isLoadingEvents || isFetchingEvents || isLoadingServices || isFetchingServices;

  const handleCardPress = item => {
    if (item.type === 'event') {
      navigation.navigate('EventDetail', { event: item });
    } else {
      navigation.navigate('ServiceDetail', { serviceId: String(item.id).replace('service-', ''), service: item });
    }
  };

  const handleFavoritePress = (itemId, isFavorite) => {
    setFavorites(prev => ({
      ...prev,
      [itemId]: isFavorite,
    }));
  };

  const renderTwoColumnGrid = () => {
    const rows = [];
    for (let i = 0; i < mixedResults.length; i += 2) {
      rows.push(mixedResults.slice(i, i + 2));
    }

    return (
      <View style={styles.gridContainer}>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map(item => (
              <Card
                key={item.id}
                image={item.image}
                title={item.title || item.name || item.serviceName}
                subtitle={item.category}
                width={166}
                height={220}
                isFavorite={favorites[item.id] || item.isFavorite}
                onPress={() => handleCardPress(item)}
                onFavoritePress={isFavorite =>
                  handleFavoritePress(item.id, isFavorite)
                }
                favoriteIconColor={colors.secondary}
                favoriteButtonBgColor="rgba(1, 1, 1, 0.5)"
                style={styles.card}
                userType="customer"
              />
            ))}
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <UnifiedHeader title={t('search.title')} showBackButton={false} />

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder={t('search.placeholder')}
          placeholderTextColor={colors.inputTextColor}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <AutoScrollView style={styles.scrollView}>
        {isLoading && mixedResults.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateTitle}>{t('common.loading')}</Text>
            <Text style={styles.emptyStateText}>
              Loading events and services.
            </Text>
          </View>
        ) : mixedResults.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateTitle}>{t('common.noResults')}</Text>
            <Text style={styles.emptyStateText}>
              Try a different keyword or browse events and services.
            </Text>
          </View>
        ) : (
          renderTwoColumnGrid()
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
  searchContainer: {
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(16),
  },
  searchInput: {
    backgroundColor: colors.inputFieldBg,
    borderRadius: borderRadius(12),
    paddingHorizontal: spacing(16),
    paddingVertical: spacing(12),
    ...typography.medium,
    fontSize: 16,
    color: colors.inputTextColor,
  },
  scrollView: {
    flex: 1,
  },
  gridContainer: {
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(100),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing(16),
  },
  card: {
    borderRadius: borderRadius(20.43),
  },
  emptyState: {
    minHeight: hp(360),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing(24),
  },
  emptyStateTitle: {
    ...typography.h5,
    color: colors.loginBackground,
    marginBottom: spacing(8),
    textAlign: 'center',
  },
  emptyStateText: {
    ...typography.body,
    color: colors.loginBackground,
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: hp(20),
  },
});

export default SearchScreen;
