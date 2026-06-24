/**
 * Social Media Content Component
 * Social media handles display
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { colors, typography, spacing } from '../../../theme';
import facebookLogo from '../../../assets/facebook_logo.png';
import instaLogo from '../../../assets/insta_logo.png';

// Social Media Card Component
const SocialMediaCard = ({ username, logo, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
    {/* Icon/Logo */}
    <View style={styles.iconContainer}>
      <FastImage
        source={logo}
        style={styles.logo}
        resizeMode={FastImage.resizeMode.contain}
      />
    </View>

    {/* Username */}
    <Text style={styles.username}>{username}</Text>
  </TouchableOpacity>
);

const SocialMediaContent = ({ onClose }) => {
  const handleSocialMediaPress = username => {
    console.log('Social media pressed:', username);
    // Handle social media link press
    setTimeout(onClose, 200);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.backButton} />
        <Text style={styles.headerTitle}>Social Media</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Social Media Cards */}
      <View style={styles.cardsContainer}>
        <SocialMediaCard
          username="beatfan12"
          logo={facebookLogo}
          onPress={() => handleSocialMediaPress('beatfan12')}
        />
        <SocialMediaCard
          username="beatfan21"
          logo={instaLogo}
          onPress={() => handleSocialMediaPress('beatfan21')}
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
    // No longer needed, but keeping for reference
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
    width: 32, // Balance the header
  },
  cardsContainer: {
    gap: spacing(14),
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputFieldBg, // #C5B293
    borderRadius: 12,
    paddingVertical: spacing(16),
    paddingHorizontal: spacing(16),
  },
  iconContainer: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing(16),
  },
  logo: {
    width: 40,
    height: 40,
  },
  username: {
    flex: 1,
    ...typography.cardTitle,
    color: colors.secondary,
    textAlign: 'right',
    textDecorationLine: 'underline',
  },
});

export default SocialMediaContent;
