/**
 * NotificationItem Component
 * Reusable notification card item for notification screens
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../../theme';

const SkeletonBlock = ({ style }) => (
  <View style={[styles.skeletonBlock, style]} />
);

export const NotificationItemSkeleton = () => (
  <View style={styles.notificationCard}>
    <View style={styles.notificationContent}>
      <SkeletonBlock style={styles.skeletonTitle} />
      <SkeletonBlock style={styles.skeletonDescription} />
    </View>
    <View style={styles.timeRow}>
      <SkeletonBlock style={styles.skeletonTime} />
    </View>
  </View>
);

const NotificationItem = ({ title, description, time }) => (
  <View style={styles.notificationCard}>
    <View style={styles.notificationContent}>
      <Text style={styles.notificationTitle}>{title}</Text>
      <Text style={styles.notificationDescription}>{description}</Text>
    </View>
    <Text style={styles.notificationTime}>{time}</Text>
  </View>
);

const styles = StyleSheet.create({
  notificationCard: {
    backgroundColor: colors.inputFieldBg, // #C5B293
    borderRadius: 12,
    paddingHorizontal: spacing(16),
    paddingVertical: spacing(16),
    marginBottom: spacing(12),
    shadowColor: 'rgba(142, 141, 208, 0.06)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  notificationContent: {
    marginBottom: spacing(4),
  },
  notificationTitle: {
    ...typography.labelSmall,
    color: colors.secondary, // #861B21
    marginBottom: spacing(2),
  },
  notificationDescription: {
    ...typography.caption,
    color: colors.inputText, // #204342
  },
  notificationTime: {
    ...typography.caption,
    color: colors.inputText, // #204342
    textAlign: 'right',
  },
  skeletonBlock: {
    backgroundColor: 'rgba(239, 228, 204, 0.22)',
    borderRadius: 12,
  },
  skeletonTitle: {
    width: '56%',
    height: spacing(14),
    marginBottom: spacing(8),
    borderRadius: 4,
  },
  skeletonDescription: {
    width: '88%',
    height: spacing(12),
    borderRadius: 4,
  },
  timeRow: {
    alignItems: 'flex-end',
  },
  skeletonTime: {
    width: '30%',
    height: spacing(12),
    borderRadius: 4,
  },
});

export default NotificationItem;
