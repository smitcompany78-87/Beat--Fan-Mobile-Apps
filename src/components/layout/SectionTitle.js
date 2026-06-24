/**
 * SectionTitle Component
 * Reusable section title with optional "See All" button
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, Spacing } from '../../theme';
import Button, { BUTTON_VARIANTS } from '../ui/Button';
import { useTranslation } from '../../hooks/useTranslation';

const SectionTitle = ({
  title,
  showSeeAll = false,
  onSeeAllPress,
  seeAllText,
}) => {
  const { t } = useTranslation();
  const defaultSeeAllText = seeAllText || t('common.seeAll');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {showSeeAll && (
        <Button
          variant={BUTTON_VARIANTS.LINK}
          title={defaultSeeAllText}
          onPress={onSeeAllPress}
          size="small"
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
  },
  title: {
    ...typography.sectionTitle,
    color: colors.black,
  },
  seeAllButton: {
    padding: Spacing.xs,
  },
  seeAllText: {
    ...typography.label,
    backgroundColor: colors.secondary,
  },
});

export default SectionTitle;
