/**
 * ForgotPasswordScreen
 * Screen for initiating password reset via phone number
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useToast } from '../../../hooks/useToast';
import { useNavigation } from '@react-navigation/native';
import { colors, typography } from '../../../theme';
import BaseInput from '../../../components/ui/BaseInput';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { PrimaryButton } from '../../../components/ui/Buttons';
import { useTranslation } from '../../../hooks/useTranslation';
import { useSendOtpMutation } from '../../../features/auth/authApi';
import AutoScrollView from '../../../components/ui/AutoScrollView';

const ForgotPasswordScreen = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const [phone, setPhone] = useState('');
  const [sendOTP, { isLoading }] = useSendOtpMutation();

  const handleBack = () => {
    navigation.goBack();
  };

  const validatePhone = () => {
    if (!phone.trim()) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please enter your phone number',
      });
      return false;
    }
    return true;
  };

  const extractCleanPhone = fullPhone => {
    // Return the phone number as-is since BaseInput already includes country code
    return fullPhone || '';
  };

  const handleSendCode = async () => {
    if (!validatePhone()) return;

    try {
      // Clean phone number to remove any country code
      const cleanPhone = extractCleanPhone(phone);

      const otpData = {
        phone: cleanPhone,
        type: 'reset', // Use 'reset' for forgot password flow
      };

      const result = await sendOTP(otpData).unwrap();

      if (result) {
        // Navigate to OTP verification screen with forgot flow parameter
        navigation.navigate('OTPVerification', {
          flow: 'forgot',
          phone: cleanPhone, // Use cleaned phone number
        });
      }
    } catch (error) {
      console.error('Send OTP error:', error);
      const errorMessage =
        error.data?.message || error.message || 'Failed to send OTP';
      showToast({
        type: 'custom',
        title: 'Send Code Failed',
        message: errorMessage,
      });
    }
  };

  return (
    <AutoScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardAware={true}
      resetScrollOnFocus={true}
      transparentBackground={false}
    >
      <UnifiedHeader
        title={t('auth.forgotPassword')}
        backgroundColor={colors.bgCream}
        titleColor={colors.loginBackground}
      />

      {/* Phone Input */}
      <BaseInput
        isPhoneInput
        value={phone}
        onChangeText={setPhone}
        placeholder={t('auth.phone')}
        style={styles.phoneInput}
      />

      {/* Send Code Button */}
      <PrimaryButton
        title={t('auth.sendCode')}
        onPress={handleSendCode}
        loading={isLoading}
      />
    </AutoScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  contentContainer: {
    paddingHorizontal: 24,
  },
  phoneInput: {
    marginBottom: 24,
  },
});

export default ForgotPasswordScreen;
