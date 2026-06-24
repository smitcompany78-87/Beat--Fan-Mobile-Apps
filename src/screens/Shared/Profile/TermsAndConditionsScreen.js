import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { colors, FontFamily, typography, spacing, borderRadius, wp, hp } from '../../../theme';

const { width, height } = Dimensions.get('window');

const TermsAndConditionsScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader
        title="Terms & Conditions"
        variant="centered"
        onBackPress={() => navigation.goBack()}
      />

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.text}>
          Welcome to our app! By using our services, you agree to comply with and be bound by the following terms and conditions.
        </Text>
        <Text style={styles.text}>
          {'\n'}1. Acceptance of Terms
        </Text>
        <Text style={styles.text}>
          By accessing or using our app, you agree to be bound by these Terms and Conditions. If you disagree with any part of the terms, you may not use our services.
        </Text>
        <Text style={styles.text}>
          {'\n'}2. Use of Services
        </Text>
        <Text style={styles.text}>
          You agree to use our services only for lawful purposes and in a way that does not infringe the rights of, restrict, or inhibit anyone else's use and enjoyment of the services.
        </Text>
        <Text style={styles.text}>
          {'\n'}3. Privacy Policy
        </Text>
        <Text style={styles.text}>
          Your use of our services is also governed by our Privacy Policy, which is incorporated into these terms by reference.
        </Text>
      </ScrollView>

      {/* Logo with Blur Effect */}
      <View style={styles.imageWrapper}>
        <Image
          source={require('../../../assets/app-logo.png')}
          style={styles.image}
          blurRadius={5}
        />
      </View>

      {/* Home Indicator */}
      <View style={styles.homeIndicatorContainer}>
        <View style={styles.homeIndicator} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
    borderRadius: borderRadius(20),
  },

  header: {
    height: hp(64),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing(16),
    marginTop: spacing(10),
  },

  backBtn: {
    width: wp(40),
    height: wp(40),
    justifyContent: 'center',
    alignItems: 'center',
  },

  backText: {
    fontSize: 28,
    color: colors.loginBackground,
  },

  headerTitle: {
    ...typography.h4,
    color: colors.loginBackground,
  },

  content: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 200, // To ensure content is scrollable above the logo
  },

  text: {
    ...typography.bodySmall,
    lineHeight: 22,
    color: colors.loginBackground,
  },

  imageWrapper: {
    position: 'absolute',
    top: 268,
    left: 27,
  },

  image: {
    width: wp(377),
    height: hp(396),
    opacity: 0.13,
  },

  homeIndicatorContainer: {
    position: 'absolute',
    bottom: spacing(10),
    width: '100%',
    alignItems: 'center',
  },

  homeIndicator: {
    width: wp(120),
    height: wp(5),
    backgroundColor: colors.loginBackground,
    borderRadius: wp(100),
  },
});

export default TermsAndConditionsScreen;
