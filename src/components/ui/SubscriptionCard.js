/**
 * SubscriptionCard Component
 * Reusable card component for subscription plans
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, FontFamily, typography } from '../../theme';
import { useTranslation } from '../../hooks/useTranslation';

const SubscriptionCard = ({
  title,
  price,
  period,
  features,
  buttonText,
  onPress,
  disabled = false,
  loading = false,
  style,
  isSubscribed = false,
}) => {
  const { t } = useTranslation();

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.period}>{period}</Text>
      </View>
      <Text style={styles.features}>{features}</Text>
      <View style={styles.divider} />
      <TouchableOpacity
        style={[styles.button, disabled && styles.disabled]}
        onPress={onPress}
        disabled={disabled || loading}
      >
        <Text style={styles.buttonText}>
          {loading ? t('common.loading') : buttonText}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: colors.inputBackground,
    borderRadius: 20,
    padding: 20,
    marginBottom: 30,
  },
  title: {
    fontFamily: FontFamily.semibold,
    fontWeight: '600',
    fontSize: 17,
    color: colors.secondary,
    marginBottom: 10,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  price: {
    fontFamily: FontFamily.bold,
    fontWeight: '700',
    fontSize: 52,
    color: colors.inputText,
    lineHeight: 60,
    marginRight: 10,
  },
  period: {
    fontFamily: FontFamily.semibold,
    fontWeight: '600',
    fontSize: 17,
    color: colors.bgCream,
    marginBottom: 8,
  },
  features: {
    fontFamily: FontFamily.medium,
    fontWeight: '500',
    fontSize: 17,
    color: colors.bgCream,
    marginBottom: 16,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: colors.bgCream,
    opacity: 1,
    marginBottom: 20,
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: colors.secondary,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...typography.button,
    color: colors.white,
  },
  disabled: {
    opacity: 0.5,
  },
});

export default SubscriptionCard;
