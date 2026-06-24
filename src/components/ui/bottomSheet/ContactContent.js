/**
 * Contact Content Component
 * Contact information with action cards
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import { colors, typography, spacing, CallCalling, SmsTracking, Global } from '../../../theme';
import { useTranslation } from '../../../hooks/useTranslation';

// Contact Card Component
const ContactCard = ({ icon: Icon, title, value, onPress }) => (
  <TouchableOpacity
    style={styles.contactCard}
    onPress={onPress}
    activeOpacity={0.8}
  >
    <View style={styles.iconContainer}>
      <View style={styles.iconBg}>
        <Icon size={24} color={colors.secondary} variant="Linear" />
      </View>
    </View>
    <View style={styles.contactInfo}>
      <Text style={styles.contactTitle}>{title}</Text>
      <Text style={styles.contactValue}>{value}</Text>
    </View>
  </TouchableOpacity>
);

const ContactContent = ({ onClose }) => {
  const { t } = useTranslation();

  const handlePhonePress = () => {
    Linking.openURL('tel:+966000000000');
  };

  const handleEmailPress = () => {
    Linking.openURL('mailto:beatfan@gmail.com');
  };

  const handleWebsitePress = () => {
    Linking.openURL('https://www.beatfan.com');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.backButton} />
        <Text style={styles.headerTitle}>{t('contact.title')}</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Contact Cards */}
      <View style={styles.contactCards}>
        <ContactCard
          icon={CallCalling}
          title={t('contact.contactNumber')}
          value="+966-000-000-000"
          onPress={handlePhonePress}
        />

        <ContactCard
          icon={SmsTracking}
          title={t('contact.emailAddress')}
          value="beatfan@gmail.com"
          onPress={handleEmailPress}
        />

        <ContactCard
          icon={Global}
          title={t('contact.website')}
          value="www.beatfan.com"
          onPress={handleWebsitePress}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing(24),
    paddingBottom: spacing(24),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing(24),
  },
  backButton: {
    width: 32,
    justifyContent: 'center',
  },
  backButtonText: {
    // No longer needed, but keeping for reference if text-based back button is re-added
    // ...typography.body,
    // color: colors.black,
  },
  headerTitle: {
    flex: 1,
    ...typography.h4,
    color: colors.loginBackground,
    textAlign: 'center',
  },
  headerRight: {
    width: 32,
  },
  contactCards: {
    // Container padding handled by parent
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputFieldBg, // #C5B293
    borderRadius: 12,
    padding: spacing(16),
    marginBottom: spacing(16),
  },
  iconContainer: {
    marginRight: spacing(16),
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${colors.secondary}66`, // 40% opacity red
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    ...typography.cardTitle,
    color: colors.secondary,
    marginBottom: spacing(4),
  },
  contactValue: {
    ...typography.bodySmall,
    color: colors.secondary,
  },
});

export default ContactContent;
