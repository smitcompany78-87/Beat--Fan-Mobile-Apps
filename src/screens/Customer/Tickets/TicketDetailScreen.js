/**
 * Ticket Detail Screen
 * Displays detailed information about a specific ticket
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  colors,
  typography,
  spacing,
  wp,
  hp,
  fontSize,
  borderRadius,
  Calendar,
  Clock,
} from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import { PrimaryButton } from '../../../components/ui/Buttons';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import { useGetEventTicketsDetailQuery, useDownloadTicketQuery } from '../../../features/customer/customerApi';

const { width } = Dimensions.get('window');

// Skeleton Block for loading state
const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

// Ticket Card Skeleton
const TicketDetailSkeleton = () => (
  <View style={styles.ticketCard}>
    <View style={styles.ticketInfoContainer}>
      <SkeletonBlock style={styles.skeletonInfoRow} />
      <SkeletonBlock style={styles.skeletonInfoRow} />
      <SkeletonBlock style={styles.skeletonInfoRow} />
      <SkeletonBlock style={styles.skeletonInfoRow} />
      <SkeletonBlock style={styles.skeletonInfoRow} />
    </View>
    <SkeletonBlock style={styles.skeletonQR} />
  </View>
);

const TicketDetailScreen = ({ route }) => {
  const { t } = useTranslation();
  const { eventId } = route?.params || {};

  // State for current ticket index (for swiping between tickets)
  const [currentTicketIndex, setCurrentTicketIndex] = useState(0);

  // RTK Query hook for event tickets detail
  const {
    data: ticketsResponse,
    isLoading,
    isFetching,
    error,
  } = useGetEventTicketsDetailQuery(eventId, { skip: !eventId });

  // RTK Query hook for download ticket
  const { refetch: downloadTicket } = useDownloadTicketQuery(currentTicket?.id, { skip: !currentTicket });

  const tickets = ticketsResponse?.data || [];
  const currentTicket = tickets[currentTicketIndex] || null;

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

  // Format time from ISO string
  const formatTime = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleOpenMap = () => {
    console.log('Open on Map');
  };

  const handleDownloadTicket = () => {
    if (currentTicket?.id) {
      downloadTicket();
    }
  };

  const handleNextTicket = () => {
    if (currentTicketIndex < tickets.length - 1) {
      setCurrentTicketIndex(currentTicketIndex + 1);
    }
  };

  const handlePreviousTicket = () => {
    if (currentTicketIndex > 0) {
      setCurrentTicketIndex(currentTicketIndex - 1);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader title={t('tickets.details')} showBackButton={true} />

      {/* Content */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        excludeBottomSafeArea={true}
        keyboardAware={false}
      >
        {isLoading || isFetching ? (
          // Skeleton loading state
          <>
            <TicketDetailSkeleton />
            <TicketDetailSkeleton />
          </>
        ) : error ? (
          // Error state
          <View style={styles.errorContainer}>
            <Text style={styles.errorTitle}>{t('errorState.tickets')}</Text>
            <Text style={styles.errorText}>{t('common.pleaseWait')}</Text>
          </View>
        ) : tickets.length === 0 ? (
          // Empty state
          <View style={styles.errorContainer}>
            <Text style={styles.errorTitle}>{t('emptyState.tickets')}</Text>
          </View>
        ) : currentTicket ? (
          // Ticket Info Card
          <View style={styles.ticketCard}>
            <View style={styles.ticketInfoContainer}>
              {/* Ticket ID */}
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{t('tickets.ticketId')}</Text>
                <Text style={styles.infoValue}>{currentTicket.ticket_id}</Text>
              </View>

              {/* Ticket Type */}
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{t('tickets.ticketType')}</Text>
                <Text style={styles.infoValue}>{currentTicket.ticket_type}</Text>
              </View>

              {/* Seat No */}
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{t('tickets.seatNo')}</Text>
                <Text style={styles.infoValue}>{currentTicket.seat}</Text>
              </View>

              {/* Row */}
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{t('tickets.row')}</Text>
                <Text style={styles.infoValue}>{currentTicket.row}</Text>
              </View>

              {/* Price */}
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>{t('tickets.price')}</Text>
                <Text style={styles.infoValue}>${currentTicket.price}</Text>
              </View>
            </View>

            {/* QR Code Image */}
            <View style={styles.qrCodeContainer}>
              {currentTicket.qr_code ? (
                <FastImage
                  source={{ uri: currentTicket.qr_code }}
                  style={styles.qrCode}
                  resizeMode={FastImage.resizeMode.contain}
                />
              ) : (
                <FastImage
                  source={require('../../../assets/app-logo.png')}
                  style={styles.qrCode}
                  resizeMode={FastImage.resizeMode.contain}
                />
              )}
            </View>
          </View>
        ) : null}

        {/* Pagination Dots */}
        {tickets.length > 0 && (
          <View style={styles.paginationContainer}>
            {tickets.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  index === currentTicketIndex
                    ? styles.paginationDotActive
                    : styles.paginationDotInactive,
                ]}
              />
            ))}
          </View>
        )}

        {/* Event Name */}
        {currentTicket?.event && (
          <Text style={styles.eventName}>{currentTicket.event.title}</Text>
        )}

        {/* Date and Time Row */}
        {currentTicket?.event && (
          <View style={styles.dateTimeRow}>
            <View style={styles.dateTimeItem}>
              <Calendar size={22} color={colors.secondary} variant="Linear" />
              <Text style={styles.dateTimeText}>
                {formatDate(currentTicket.event.event_datetime)}
              </Text>
            </View>
            <View style={styles.dateTimeItem}>
              <Clock size={22} color={colors.secondary} variant="Linear" />
              <Text style={styles.dateTimeText}>
                {formatTime(currentTicket.event.event_datetime)}
              </Text>
            </View>
          </View>
        )}

        {/* Map Image */}
        {currentTicket?.event && (
          <View style={styles.mapContainer}>
            <FastImage
              source={require('../../../assets/create-account-bg1.png')}
              style={styles.mapImage}
              resizeMode={FastImage.resizeMode.cover}
            />
            <Button
              variant={BUTTON_VARIANTS.PRIMARY}
              title={t('tickets.openOnMap')}
              onPress={handleOpenMap}
              size="small"
              style={styles.openMapButton}
            />
          </View>
        )}
      </AutoScrollView>

      {/* Navigation Buttons */}
      {tickets.length > 1 && (
        <View style={styles.navigationButtons}>
          <TouchableOpacity
            onPress={handlePreviousTicket}
            disabled={currentTicketIndex === 0}
            style={[
              styles.navButton,
              currentTicketIndex === 0 && styles.navButtonDisabled,
            ]}
          >
            <Text style={styles.navButtonText}>{t('common.previous')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleNextTicket}
            disabled={currentTicketIndex === tickets.length - 1}
            style={[
              styles.navButton,
              currentTicketIndex === tickets.length - 1 && styles.navButtonDisabled,
            ]}
          >
            <Text style={styles.navButtonText}>{t('common.next')}</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Download Ticket Button */}
      <View style={styles.bottomContainer}>
        <PrimaryButton
          title={t('tickets.downloadTicket')}
          onPress={handleDownloadTicket}
          style={styles.downloadButton}
        />
      </View>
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
    backgroundColor: colors.bgCream,
  },
  scrollContent: {
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(100),
  },

  // Ticket Card Styles
  ticketCard: {
    width: width - wp(48),
    height: hp(166),
    backgroundColor: colors.inputBackground,
    borderRadius: borderRadius(10),
    flexDirection: 'row',
    paddingHorizontal: spacing(12),
    paddingVertical: spacing(12),
    marginTop: spacing(20),
  },
  ticketInfoContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(3),
  },
  infoLabel: {
    ...typography.regular,
    fontSize: fontSize(14),
    lineHeight: hp(17),
    color: colors.loginBackground,
  },
  infoValue: {
    ...typography.semibold,
    fontSize: fontSize(14),
    lineHeight: hp(17),
    color: colors.loginBackground,
  },
  qrCodeContainer: {
    width: wp(137),
    height: wp(137),
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrCode: {
    width: wp(120),
    height: wp(120),
  },

  // Pagination Styles
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing(5),
    marginTop: spacing(20),
  },
  paginationDot: {
    width: wp(7.27),
    height: wp(7.27),
    borderRadius: wp(3.64),
  },
  paginationDotActive: {
    backgroundColor: colors.secondary,
  },
  paginationDotInactive: {
    backgroundColor: 'rgba(46, 46, 46, 0.3)',
  },

  // Event Name Styles
  eventName: {
    ...typography.semibold,
    fontSize: fontSize(22),
    lineHeight: hp(26),
    color: colors.loginBackground,
    textAlign: 'left',
    marginTop: spacing(10),
  },

  // Date Time Styles
  dateTimeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing(40),
    marginTop: spacing(10),
  },
  dateTimeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(8),
  },
  dateTimeText: {
    ...typography.regular,
    fontSize: fontSize(14),
    lineHeight: hp(17),
    color: colors.loginBackground,
  },

  // Map Styles
  mapContainer: {
    width: width - wp(48),
    height: hp(167),
    borderRadius: borderRadius(20),
    marginTop: spacing(20),
    overflow: 'hidden',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  openMapButton: {
    position: 'absolute',
    right: spacing(15),
    bottom: spacing(12),
    backgroundColor: colors.loginBackground,
    paddingHorizontal: spacing(12),
    paddingVertical: spacing(7),
    borderRadius: borderRadius(8.5),
  },
  openMapText: {
    ...typography.medium,
    fontSize: fontSize(10),
    lineHeight: hp(12),
    color: colors.white,
  },

  // Bottom Button Styles
  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(34),
    backgroundColor: colors.bgCream,
  },
  downloadButton: {
    width: '100%',
    height: hp(50),
    borderRadius: borderRadius(15),
  },

  // Error Styles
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

  // Skeleton Styles
  skeletonBlock: {
    backgroundColor: 'rgba(239, 228, 204, 0.22)',
    borderRadius: borderRadius(12),
  },
  skeletonInfoRow: {
    width: '80%',
    height: hp(17),
    marginBottom: hp(8),
  },
  skeletonQR: {
    width: wp(137),
    height: wp(137),
    borderRadius: borderRadius(8),
  },

  // Navigation Buttons Styles
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(16),
  },
  navButton: {
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing(20),
    paddingVertical: spacing(12),
    borderRadius: borderRadius(8),
  },
  navButtonDisabled: {
    backgroundColor: 'rgba(134, 27, 33, 0.3)',
  },
  navButtonText: {
    ...typography.medium,
    fontSize: fontSize(14),
    color: colors.white,
  },
});

export default TicketDetailScreen;
