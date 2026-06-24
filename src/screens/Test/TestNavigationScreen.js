/**
 * Test Navigation Screen
 * Screen for testing event navigation scenarios
 * Note: This is a test screen with a subtitle, so it uses a custom header layout
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, typography, spacing, hp, borderRadius, wp } from '../../theme';
import { TEST_EVENTS, SCENARIO_DESCRIPTIONS } from '../../data/testEvents';
import AutoScrollView from '../../components/ui/AutoScrollView';
import UnifiedHeader from '../../components/layout/UnifiedHeader';

const TestNavigationScreen = () => {
  const navigation = useNavigation();

  const handleEventPress = event => {
    navigation.navigate('EventDetail', { event });
  };

  const renderEventCard = (event, index) => (
    <TouchableOpacity
      key={event.id}
      style={styles.eventCard}
      onPress={() => handleEventPress(event)}
      activeOpacity={0.8}
    >
      <View style={styles.eventHeader}>
        <Text style={styles.eventIndex}>{index + 1}</Text>
        <Text style={styles.eventTitle}>{event.title}</Text>
      </View>

      <View style={styles.eventDetails}>
        <Text style={styles.scenarioDescription}>
          {SCENARIO_DESCRIPTIONS[event.id]}
        </Text>

        <View style={styles.eventTags}>
          <View
            style={[
              styles.tag,
              event.isMultiDay ? styles.tagActive : styles.tagInactive,
            ]}
          >
            <Text
              style={[styles.tagText, event.isMultiDay && styles.tagTextActive]}
            >
              Multi-Day
            </Text>
          </View>
          <View
            style={[
              styles.tag,
              event.hasTheaterLayout ? styles.tagActive : styles.tagInactive,
            ]}
          >
            <Text
              style={[
                styles.tagText,
                event.hasTheaterLayout && styles.tagTextActive,
              ]}
            >
              Theater
            </Text>
          </View>
        </View>

        <View style={styles.eventMeta}>
          <Text style={styles.eventLocation}>{event.location}</Text>
          <Text style={styles.eventPrice}>
            From ${event.price?.startingFrom || 'N/A'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader title="Test Event Scenarios" showBackButton={false} />

      {/* Subtitle */}
      <View style={styles.subtitleContainer}>
        <Text style={styles.headerSubtitle}>
          Tap any event to test the conditional navigation flow
        </Text>
      </View>

      {/* Event List */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {Object.values(TEST_EVENTS).map((event, index) =>
          renderEventCard(event, index),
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

  // Subtitle (below header)
  subtitleContainer: {
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(16),
    borderBottomWidth: 1,
    borderBottomColor: colors.inputBackground,
  },
  headerSubtitle: {
    ...typography.bodySmall,
    color: colors.black,
    opacity: 0.7,
  },

  // ScrollView
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing(24),
    paddingBottom: spacing(40),
  },

  // Event Card
  eventCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius(16),
    padding: spacing(20),
    marginBottom: spacing(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing(12),
  },
  eventIndex: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.secondary,
    ...typography.label,
    color: colors.white,
    textAlign: 'center',
    lineHeight: 28,
    marginRight: spacing(12),
  },
  eventTitle: {
    flex: 1,
    ...typography.cardTitle,
    color: colors.black,
  },
  eventDetails: {
    paddingLeft: spacing(40),
  },
  scenarioDescription: {
    ...typography.bodySmall,
    color: colors.secondary,
    marginBottom: spacing(12),
  },
  eventTags: {
    flexDirection: 'row',
    gap: spacing(8),
    marginBottom: spacing(12),
  },
  tag: {
    paddingHorizontal: spacing(8),
    paddingVertical: spacing(4),
    borderRadius: borderRadius(8),
    borderWidth: 1,
  },
  tagActive: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },
  tagInactive: {
    backgroundColor: 'transparent',
    borderColor: colors.inputBackground,
  },
  tagText: {
    ...typography.caption,
  },
  tagTextActive: {
    color: colors.white,
  },
  tagTextInactive: {
    color: colors.inputBackground,
  },
  eventMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eventLocation: {
    ...typography.caption,
    color: colors.black,
    opacity: 0.6,
    flex: 1,
    marginRight: spacing(12),
  },
  eventPrice: {
    ...typography.label,
    color: colors.secondary,
  },
});

export default TestNavigationScreen;
