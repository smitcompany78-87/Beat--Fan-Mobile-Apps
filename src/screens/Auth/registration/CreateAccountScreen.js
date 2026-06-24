import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useToast } from '../../../hooks/useToast';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  colors,
  typography,
  hp,
  fontSize,
  borderRadius,
  spacing,
  User,
  Sms,
} from '../../../theme';
import BaseInput from '../../../components/ui/BaseInput';
import AuthLayout from '../../../components/layout/AuthLayout';
import {
  PrimaryButton,
  GoogleButton,
  LinkButton,
} from '../../../components/ui/Buttons';
import { useTranslation } from '../../../hooks/useTranslation';
import { useSendOtpMutation } from '../../../features/auth/authApi';

const CreateAccount = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { t } = useTranslation();
  const { showSignupSuccess, showToast } = useToast();
  const userType = route.params?.userType || 'customer'; // 'customer' or 'provider'

  const [agree, setAgree] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneDigits, setPhoneDigits] = useState(''); // Store only digits, no country code
  const [password, setPassword] = useState('');
  const [selectedCountryCode, setSelectedCountryCode] = useState('+966'); // Default country code

  const [sendOTP, { isLoading }] = useSendOtpMutation();

  const validateInputs = () => {
    if (!fullName.trim()) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please enter your full name',
      });
      return false;
    }
    if (!email.trim()) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please enter your email',
      });
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please enter a valid email address',
      });
      return false;
    }
    if (!phoneDigits.trim()) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please enter your phone number',
      });
      return false;
    }
    // Validate phone number format (should be at least 8 digits)
    if (phoneDigits.trim().length < 8) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please enter a valid phone number (at least 8 digits)',
      });
      return false;
    }
    if (!password.trim()) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please enter a password',
      });
      return false;
    }
    if (password.length < 8) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Password must be at least 8 characters',
      });
      return false;
    }
    if (!agree) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please agree to the terms and conditions',
      });
      return false;
    }
    return true;
  };

  const handleSignUp = async () => {
    if (!validateInputs()) return;

    // Send OTP for registration (type: 'register')

    try {
      // Combine country code with phone digits for API
      const fullPhone = `${selectedCountryCode}${phoneDigits.trim()}`;

      // Send OTP using RTK Query - send the full phone number
      const otpData = {
        phone: fullPhone,
        type: 'register',
      };

      const result = await sendOTP(otpData).unwrap();

      if (result) {
        // Store registration data for later use after OTP verification
        const registrationData = {
          name: fullName.trim(),
          email: email.trim(),
          phone: fullPhone, // Use the full phone number
          type: userType,
          password: password.trim(),
          password_confirmation: password.trim(),
        };

        // Navigate to OTP verification with registration data
        navigation.navigate('OTPVerification', {
          flow: 'registration',
          registrationData,
        });
      }
    } catch (error) {
      console.error('Send OTP error:', error);

      // Handle different types of errors
      let errorMessage = 'Failed to send OTP';

      if (error.data?.message) {
        errorMessage = error.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      } else if (error.status) {
        errorMessage = `Server error: ${error.status}`;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }

      showToast({ type: 'custom', title: 'OTP Error', message: errorMessage });
    }
  };

  return (
    <AuthLayout
      backgroundImages={{
        base: require('../../../assets/create-account-bg1.png'),
        card: require('../../../assets/create-account-bg2.png'),
      }}
      backgroundColor={colors.screenBg}
      showOverlay={false}
      contentContainerStyle={styles.formContentContainer}
      scrollable={false}
    >
      <View style={styles.topSpacing} />
      <Text style={styles.title}>{t('auth.createAccount')}</Text>
      <Text style={styles.subtitle}>{t('auth.createAccountMessage')}</Text>

      {/* Full Name Input */}
      <BaseInput
        icon={User}
        value={fullName}
        onChangeText={setFullName}
        placeholder={t('auth.fullName')}
        style={styles.inputMargin}
      />

      {/* Email Input */}
      <BaseInput
        icon={Sms}
        value={email}
        onChangeText={setEmail}
        placeholder={t('auth.email')}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.inputMargin}
      />

      {/* Phone Input */}
      <BaseInput
        isPhoneInput
        value={phoneDigits}
        onChangeText={setPhoneDigits}
        selectedCountryCode={selectedCountryCode}
        onCountryCodeChange={setSelectedCountryCode}
        placeholder={t('auth.phone')}
        keyboardType="phone-pad"
        style={styles.inputMargin}
      />

      {/* Password Input */}
      <BaseInput
        enablePasswordToggle
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        placeholder={t('auth.password')}
        style={styles.inputMargin}
      />

      {/* Terms */}
      <View style={styles.termsRow}>
        <TouchableOpacity
          style={[
            styles.checkbox,
            agree && { backgroundColor: colors.secondary },
          ]}
          onPress={() => setAgree(!agree)}
        >
          {agree && <Text style={styles.checkmark}>✓</Text>}
        </TouchableOpacity>
        <Text style={styles.termsText}>
          {t('auth.termsAgree')}{' '}
          <TouchableOpacity onPress={() => navigation.navigate('TermsAndConditions')}>
            <Text style={styles.termsHighlight}>{t('auth.termsConditions')}</Text>
          </TouchableOpacity>
        </Text>
      </View>

      {/* Sign Up Button */}
      <PrimaryButton
        title={t('common.signup')}
        onPress={handleSignUp}
        loading={isLoading}
      />

      {/* Google Button */}
      {(() => {
        const full = t('auth.signUpGoogle');
        const idx = full.lastIndexOf('Google');
        const left = idx !== -1 ? full.slice(0, idx).trim() : full;

        return (
          <GoogleButton
            title={
              <Text style={styles.googleText}>
                {left} <Text style={styles.googleHighlight}>Google</Text>
              </Text>
            }
            onPress={() => {}}
          />
        );
      })()}

      {/* Login Link */}
      <LinkButton
        title={
          <Text style={styles.loginText}>
            {t('auth.haveAccount')}{' '}
            <Text style={styles.loginHighlight}>{t('common.login')}</Text>
          </Text>
        }
        onPress={() => navigation.navigate('Login')}
      />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  formContentContainer: {
    flexGrow: 1,
    paddingBottom: spacing(40),
    paddingTop: hp(140),
  },

  topSpacing: {
    height: hp(40),
  },

  title: {
    ...typography.screenTitle,
    color: colors.black,
    marginBottom: spacing(5),
  },

  subtitle: {
    ...typography.bodySmall,
    color: colors.secondary,
    marginBottom: spacing(20),
  },

  inputMargin: {
    marginBottom: spacing(12),
  },

  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing(20),
  },

  checkbox: {
    width: hp(18),
    height: hp(18),
    borderWidth: 1,
    borderColor: colors.secondary,
    marginRight: spacing(8),
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkmark: {
    ...typography.bold,
    color: 'white',
    fontSize: fontSize(14),
    lineHeight: hp(18),
  },

  termsText: {
    ...typography.bodySmall,
    color: colors.secondary,
  },

  termsHighlight: {
    ...typography.semibold,
    fontSize: fontSize(14),
    color: colors.secondary,
  },

  loginText: {
    ...typography.bodySmall,
    textAlign: 'center',
    color: colors.secondary,
  },

  loginHighlight: {
    ...typography.semibold,
    fontSize: fontSize(14),
    color: colors.black,
    textDecorationLine: 'underline',
  },

  googleText: {
    ...typography.bodySmall,
    textAlign: 'center',
    color: colors.secondary,
  },

  googleHighlight: {
    ...typography.semibold,
    fontSize: fontSize(14),
    color: colors.black,
    textDecorationLine: 'underline',
  },
});

export default CreateAccount;
