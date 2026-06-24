/**
 * SegmentedControl Component
 * Reusable segmented control for tab selection
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';

const SegmentedControl = ({
  tabs,
  activeTab,
  onTabChange,
  containerStyle,
  tabStyle,
  activeTabStyle,
  textStyle,
  activeTextStyle,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.id}
          style={[
            styles.tab,
            tabStyle,
            activeTab === tab.id && [styles.activeTab, activeTabStyle],
          ]}
          onPress={() => onTabChange(tab.id)}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.tabText,
              textStyle,
              activeTab === tab.id && [styles.activeTabText, activeTextStyle],
            ]}
            numberOfLines={1}
          >
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: colors.white,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: colors.inputText,
    borderColor: colors.inputText,
  },
  tabText: {
    fontFamily: typography.regular.fontFamily,
    fontWeight: typography.regular.fontWeight,
    fontSize: 10,
    color: colors.black,
    textAlign: 'center',
  },
  activeTabText: {
    color: colors.white,
  },
});

export default SegmentedControl;
