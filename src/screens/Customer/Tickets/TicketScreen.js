import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, typography, spacing, wp, hp, borderRadius } from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import { useTranslation } from '../../../hooks/useTranslation';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import TicketCard from '../../../components/ui/TicketCard';
import { useGetUpcomingTicketsQuery } from '../../../features/customer/customerApi';

const { width } = Dimensions.get('window');

// Placeholder image
const placeholderImage = require('../../../assets/create-account-bg1.png');

// Skeleton Block for loading state
const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

// Ticket Card Skeleton
const TicketCardSkeleton = () => (
  <View style={styles.cardSkeleton}>
    <SkeletonBlock style={styles.skeletonImage} />
    <SkeletonBlock style={styles.skeletonTitle} />
    <SkeletonBlock style={styles.skeletonDate} />
    <SkeletonBlock style={styles.skeletonButton} />
  </View>
);

const TicketScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();

  // RTK Query hook for upcoming tickets
  const {
    data: ticketsResponse,
    isLoading,
    isFetching,
    error,
  } = useGetUpcomingTicketsQuery({}, { skip: false });

  // Normalize image source
  const normalizeImageSource = (image, fallback) => {
    if (!image) return fallback;
    if (typeof image === 'string') {
      return { uri: image };
    }
    return image;
  };

  // Format date from ISO string
  const formatDate = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Convert API response to ticket format
  const ticketsData = useMemo(() => {
    const tickets = ticketsResponse?.data?.data || [];

    return tickets.map(event => ({
      id: event.id,
      eventId: event.id, // Pass eventId for detail screen
      title: event.title,
      date: formatDate(event.event_datetime),
      image: normalizeImageSource(
        event.attachments?.[0]?.attachment_url,
        placeholderImage,
      ),
      location: event.location,
      ticketsCount: event.tickets_count,
    }));
  }, [ticketsResponse]);

  const handleViewTicket = ticket => {
    // Navigate to ticket detail screen with eventId
    navigation.navigate('TicketDetail', { eventId: ticket.eventId });
  };

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('tickets.title')}
        showBackButton={false}
        backgroundColor={colors.bgCream}
        titleColor={colors.black}
      />

      <Text style={styles.upcomingText}>Upcoming</Text>

      {/* Tickets List with AutoScrollView */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.listContent}
        excludeBottomSafeArea={true}
        keyboardAware={false}
      >
        {isLoading || isFetching ? (
          // Skeleton loading state
          <>
            <TicketCardSkeleton />
            <TicketCardSkeleton />
            <TicketCardSkeleton />
          </>
        ) : error ? (
          // Error state
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{t('errorState.tickets')}</Text>
            <Text style={styles.emptySubtext}>{t('common.pleaseWait')}</Text>
          </View>
        ) : ticketsData.length === 0 ? (
          // Empty state
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{t('tickets.noTickets')}</Text>
          </View>
        ) : (
          // Ticket cards
          ticketsData.map(item => (
            <TicketCard
              key={item.id}
              image={item.image}
              title={item.title}
              date={item.date}
              onButtonPress={() => handleViewTicket(item)}
            />
          ))
        )}
      </AutoScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
    borderRadius: borderRadius(20),
  },
  upcomingText: {
    ...typography.sectionTitle,
    color: colors.black,
    marginLeft: spacing(24),
    marginBottom: spacing(16),
  },
  // List Styles
  scrollView: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  listContent: {
    paddingHorizontal: spacing(24),
    paddingTop: spacing(5),
    paddingBottom: spacing(100), // Space for bottom nav
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: spacing(50),
  },
  emptyText: {
    ...typography.h6,
    color: colors.gray,
  },
  emptySubtext: {
    ...typography.bodySmall,
    color: colors.lightGray,
    marginTop: spacing(8),
  },

  // Skeleton Styles
  skeletonBlock: {
    backgroundColor: 'rgba(239, 228, 204, 0.22)',
    borderRadius: 12,
  },
  cardSkeleton: {
    width: width - 48,
    height: 138,
    backgroundColor: colors.inputBackground,
    borderRadius: 12,
    marginBottom: spacing(20),
    overflow: 'hidden',
  },
  skeletonImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  skeletonTitle: {
    position: 'absolute',
    bottom: spacing(32),
    left: spacing(18),
    right: spacing(120),
    height: 20,
    borderRadius: 4,
  },
  skeletonDate: {
    position: 'absolute',
    bottom: spacing(12),
    left: spacing(18),
    width: 120,
    height: 12,
    borderRadius: 4,
  },
  skeletonButton: {
    position: 'absolute',
    bottom: spacing(12),
    right: spacing(18),
    width: 102,
    height: 24,
    borderRadius: 8,
  },
});

export default TicketScreen;
