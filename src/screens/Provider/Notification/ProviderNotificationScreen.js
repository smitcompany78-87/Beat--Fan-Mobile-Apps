/**
 * Provider Notification Screen
 * Displays list of notifications for the provider
 */

import React, { useState } from 'react';
import { View, StyleSheet, RefreshControl } from 'react-native';
import { colors, spacing } from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import NotificationItem, {
  NotificationItemSkeleton,
} from '../../../components/ui/NotificationItem';
import { useTranslation } from '../../../hooks/useTranslation';
import { getNotifications } from '../../../data/demoData';

const ProviderNotificationScreen = () => {
  const { t } = useTranslation();
  const [refreshing, setRefreshing] = useState(false);

  // Use demo notifications data
  const demoNotifications = getNotifications();

  // Map demo notifications to the format expected by NotificationItem
  const notifications = demoNotifications.map((notif, index) => ({
    id: index + 1,
    title: notif.title,
    description: notif.message,
    time: new Date(notif.timestamp).toLocaleString(),
    type: notif.type,
    read: notif.read,
  }));

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call - replace with actual API call when available
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('provider.notifications.title')}
        variant="minimal"
        centerTitle={true}
        showBackButton={false}
        backgroundColor={colors.bgCream}
      />

      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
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

export default ProviderNotificationScreen;
