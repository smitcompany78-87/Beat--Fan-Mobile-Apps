/**
 * SectionHeader Component
 * Reusable section header with title and view all button
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography } from '../../theme';
import { useTranslation } from '../../hooks/useTranslation';
import Button, { BUTTON_VARIANTS } from './Button';

const SectionHeader = ({
  title,
  onViewAllPress,
  viewAllText,
  showViewAll = true,
  style,
  titleStyle,
}) => {
  const { t } = useTranslation();
  const defaultViewAllText = viewAllText || t('home.viewAll');

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.title, titleStyle]}>{title}</Text>
      {showViewAll && (
        <Button
          variant={BUTTON_VARIANTS.LINK}
          title={defaultViewAllText}
          onPress={onViewAllPress}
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
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  title: {
    ...typography.sectionTitle,
    color: colors.loginBackground,
  },
  viewAll: {
    ...typography.labelSmall,
    color: colors.secondary,
  },
});

export default SectionHeader;
