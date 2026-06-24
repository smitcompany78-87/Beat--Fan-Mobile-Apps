/**
 * Events Screen Component
 * Displays events with category filtering - similar to ServicesScreen
 */

import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { colors, typography, wp, hp, fontSize, borderRadius, spacing } from '../../../theme';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import Card from '../../../components/ui/Card';
import { ServiceCardSkeleton } from '../../../components/ui/ServiceCard';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import { useTranslation } from '../../../hooks/useTranslation';
import { useAuth } from '../../../context/AuthContext';
import { useGetAllEventsQuery } from '../../../features/customer/customerApi';

const CATEGORY_TABS = ['All Events', 'Concerts', 'DJ Nights', 'Festivals', 'Special Events'];

const EventsScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const userType = user?.role || 'customer';
  const [selectedCategory, setSelectedCategory] = useState('All Events');
  const [favorites, setFavorites] = useState({});
  const {
    data: eventsResponse,
    isLoading,
    isFetching,
    error,
  } = useGetAllEventsQuery({}, { skip: false });

  const normalizeImageSource = (image, fallback) => {
    if (!image) return fallback;
    if (typeof image === 'string') return { uri: image };
    return image;
  };

  const events = useMemo(() => {
    return (eventsResponse?.data || []).map(event => ({
      id: String(event.id),
      name: event.title || event.name || 'Untitled event',
      date: event.date || event.startDate || '',
      category: event.category_name || event.category || 'Event',
      image: normalizeImageSource(event.image, require('../../../assets/create-account-bg1.png')),
      discount: event.discount || '',
    }));
  }, [eventsResponse]);

  const eventsByCategory = useMemo(() => {
    const grouped = {
      Concerts: [],
      'DJ Nights': [],
      Festivals: [],
      'Special Events': [],
    };

    events.forEach(event => {
      const categoryName = String(event.category || '');
      if (/concert/i.test(categoryName)) grouped.Concerts.push(event);
      else if (/dj/i.test(categoryName)) grouped['DJ Nights'].push(event);
      else if (/festival/i.test(categoryName)) grouped.Festivals.push(event);
      else grouped['Special Events'].push(event);
    });

    return grouped;
  }, [events]);

  const handleEventPress = item => {
    navigation.navigate('EventDetail', { event: item });
  };

  const handleFavoritePress = (itemId, isFavorite) => {
    setFavorites(prev => ({ ...prev, [itemId]: isFavorite }));
  };

  const handleCategoryPress = category => {
    if (category === 'All Events') {
      setSelectedCategory(category);
    } else {
      navigation.navigate('EventsFilter', { category });
    }
  };

  const renderCategoryTab = category => (
    <TouchableOpacity
      key={category}
      style={[
        styles.categoryTab,
        selectedCategory === category && styles.categoryTabActive,
      ]}
      onPress={() => handleCategoryPress(category)}
    >
      <Text
        style={[
          styles.categoryTabText,
          selectedCategory === category && styles.categoryTabTextActive,
        ]}
      >
        {category}
      </Text>
    </TouchableOpacity>
  );

  const renderCategorySection = (category, title) => {
    const categoryEvents = eventsByCategory[category];
    if (!categoryEvents || categoryEvents.length === 0) return null;

    return (
      <View key={category} style={styles.categorySection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {categoryEvents.map(event => (
            <View key={event.id} style={styles.eventItem}>
              <Card
                image={event.image}
                title={event.name}
                subtitle={event.date}
                onPress={() => handleEventPress(event)}
                isFavorite={favorites[event.id]}
                onFavoritePress={isFavorite =>
                  handleFavoritePress(event.id, isFavorite)
                }
                width={wp(161)}
                height={hp(215)}
                discount={event.discount}
                userType={userType}
              />
            </View>
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderSkeletonSection = title => (
    <View key={title} style={styles.categorySection}>
      <View style={styles.sectionHeader}>
        <View style={styles.sectionTitleSkeleton} />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalScroll}
      >
        <ServiceCardSkeleton />
        <ServiceCardSkeleton />
        <ServiceCardSkeleton />
      </ScrollView>
    </View>
  );

  const hasAnyEvents =
    eventsByCategory.Concerts.length > 0 ||
    eventsByCategory['DJ Nights'].length > 0 ||
    eventsByCategory.Festivals.length > 0 ||
    eventsByCategory['Special Events'].length > 0;

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('navigation.events')}
        showBackButton={false}
        backgroundColor={colors.bgCream}
        style={styles.header}
      />

      <AutoScrollView style={styles.scrollView}>
        <View style={styles.categoryTabsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryTabsList}
          >
            {CATEGORY_TABS.map(category => renderCategoryTab(category))}
          </ScrollView>
        </View>

        {isLoading || isFetching ? (
          <View style={styles.allEventsContainer}>
            {renderSkeletonSection('Concerts')}
            {renderSkeletonSection('DJ Nights')}
            {renderSkeletonSection('Festivals')}
            {renderSkeletonSection('Special Events')}
          </View>
        ) : error ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEyebrow}>{t('navigation.events')}</Text>
            <Text style={styles.emptyStateTitle}>{t('errorState.events')}</Text>
            <Text style={styles.emptyStateText}>
              Please try again in a moment.
            </Text>
          </View>
        ) : !hasAnyEvents ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyStateContent}>
              <Text style={styles.emptyEyebrow}>{t('navigation.events')}</Text>
              <Text style={styles.emptyStateTitle}>{t('emptyState.events')}</Text>
              <Text style={styles.emptyStateText}>
                Upcoming events will appear here as soon as they are available.
              </Text>
            </View>
          </View>
        ) : (
          <View style={styles.allEventsContainer}>
            {renderCategorySection('Concerts', 'Concerts')}
            {renderCategorySection('DJ Nights', 'DJ Nights')}
            {renderCategorySection('Festivals', 'Festivals')}
            {renderCategorySection('Special Events', 'Special Events')}
          </View>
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
  header: {},
  scrollView: {
    flex: 1,
  },
  categoryTabsContainer: {
    paddingHorizontal: spacing(24),
    marginBottom: spacing(24),
  },
  categoryTabsList: {
    gap: spacing(10),
  },
  categoryTab: {
    paddingHorizontal: spacing(16),
    paddingVertical: spacing(10),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius(6),
    minWidth: wp(56),
  },
  categoryTabActive: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },
  categoryTabText: {
    ...typography.caption,
    color: colors.black,
    textAlign: 'center',
    letterSpacing: 0.2,
  },
  categoryTabTextActive: {
    color: colors.white,
  },
  allEventsContainer: {
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(24),
  },
  categorySection: {
    marginBottom: spacing(32),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing(16),
  },
  sectionTitle: {
    ...typography.sectionTitle,
    color: colors.black,
  },
  horizontalScroll: {
    gap: spacing(16),
  },
  eventItem: {},
  sectionTitleSkeleton: {
    width: wp(110),
    height: hp(18),
    borderRadius: borderRadius(8),
    backgroundColor: 'rgba(197, 178, 147, 0.45)',
  },
  emptyState: {
    minHeight: hp(420),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing(24),
    paddingVertical: spacing(32),
  },
  emptyStateContent: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyEyebrow: {
    ...typography.caption,
    color: colors.secondary,
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    marginBottom: spacing(8),
    textAlign: 'center',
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
    lineHeight: hp(20),
    textAlign: 'center',
  },
});

export default EventsScreen;
