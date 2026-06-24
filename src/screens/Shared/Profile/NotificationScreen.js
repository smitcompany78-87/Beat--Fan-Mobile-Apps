/**
 * Notification Screen
 * Displays list of notifications for the user
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, spacing } from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import NotificationItem from '../../../components/ui/NotificationItem';
import { useTranslation } from '../../../hooks/useTranslation';

const NotificationScreen = () => {
  const { t } = useTranslation();
  // Mock notification data
  const notifications = [
    {
      id: 1,
      title: 'Event Reminder',
      description: 'Your event starts tomorrow at 8:00 PM.',
      time: '2h ago',
    },
    {
      id: 2,
      title: 'Ticket Purchase Successful',
      description: 'Your ticket has been booked successfully.',
      time: 'Yesterday',
    },
    {
      id: 3,
      title: 'Payment Received',
      description: 'Your payment has been processed successfully.',
      time: '2 days ago',
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader title={t('notifications.title')} showBackButton={true} />

      {/* Notifications List */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {notifications.map(notification => (
          <NotificationItem
            key={notification.id}
            title={notification.title}
            description={notification.description}
            time={notification.time}
          />
        ))}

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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing(24),
    paddingTop: spacing(18),
  },
  bottomSpacing: {
    height: spacing(100),
  },
});

export default NotificationScreen;
