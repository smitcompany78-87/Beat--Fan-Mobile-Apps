import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors, typography, hp, spacing, fontSize } from '../../../theme';
import BaseInput from '../../../components/ui/BaseInput';
import { useAuth } from '../../../context/AuthContext';
import AuthLayout from '../../../components/layout/AuthLayout';
import {
  PrimaryButton,
  SecondaryButton,
  GoogleButton,
  LinkButton,
} from '../../../components/ui/Buttons';
import { useToast } from '../../../hooks/useToast';
import { useTranslation } from '../../../hooks/useTranslation';
import { useLoginMutation } from '../../../features/auth/authApi';
import { setAuthenticated } from '../../../store/slices/authSlice';
import { storeTokens } from '../../../utils/secureStorage';
import { useDispatch } from 'react-redux';
import {
  clearRegistrationState,
  setRegistrationState,
} from '../../../utils/storage';

const LoginScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { t } = useTranslation();
  const userType = route.params?.userType || 'customer'; // 'customer' or 'provider'
  const { showLoginSuccess, showToast } = useToast();
  const { login: authLogin, setPendingRegistration } = useAuth();
  const dispatch = useDispatch();
  const [phoneDigits, setPhoneDigits] = useState('');
  const [selectedCountryCode, setSelectedCountryCode] = useState('+966');
  const [password, setPassword] = useState('');
  const [loginMutation, { isLoading, isError, error }] = useLoginMutation();

  const validateInputs = () => {
    if (!phoneDigits.trim()) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please enter your phone number',
      });
      return false;
    }
    if (password.trim().length < 8) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Password must be at least 8 characters',
      });
      return false;
    }
    return true;
  };

  const extractCleanPhone = fullPhone => {
    // Return the phone number as-is since BaseInput already includes country code
    return fullPhone || '';
  };

  const handleLogin = async () => {
    if (!phoneDigits.trim() || !password.trim()) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please enter phone and password',
      });
      return;
    }

    try {
      // Combine country code with phone digits for API
      const fullPhone = `${selectedCountryCode}${phoneDigits.trim()}`;
      const credentials = { phone: fullPhone, password: password.trim() };
      const result = await loginMutation(credentials).unwrap();

      // Response shape: { status, code, message, data: { token, user } }
      const responseWrapper = result.data || result;
      const payload = responseWrapper?.data || responseWrapper;
      const token = payload?.token;
      const user = payload?.user;

      if (!token || !user) {
        throw new Error('Invalid login response from server');
      }

      // Store tokens securely (use token as both access and refresh if backend doesn't return refresh)
      await storeTokens(token, token);

      // Update Redux state
      dispatch(setAuthenticated({ token }));

      // Normalize user and update AuthContext (so navigation switches based on user.type immediately)
      const normalizedUser = {
        ...user,
        role: user.role || user.type,
        subscription: user.subscription ?? user.subscription_plan ?? null,
      };

      if (
        normalizedUser.role === 'provider' &&
        normalizedUser.user_detail == null
      ) {
        const pendingState = {
          currentScreen: 'ProviderTypeRecovery',
          registrationData: {
            name: normalizedUser?.name || '',
            email: normalizedUser?.email || '',
            phone: normalizedUser?.phone || '',
            type: normalizedUser?.role || normalizedUser?.type || 'provider',
          },
          providerType:
            normalizedUser?.user_detail?.provider_type ||
            normalizedUser?.provider_type ||
            null,
        };
        await setRegistrationState(pendingState);
        setPendingRegistration(pendingState);
      } else if (
        normalizedUser.role === 'provider' &&
        (normalizedUser.subscription == null ||
          normalizedUser.subscription === '')
      ) {
        const pendingState = {
          currentScreen: 'SubscriptionRecovery',
          registrationData: {
            name: normalizedUser?.name || '',
            email: normalizedUser?.email || '',
            phone: normalizedUser?.phone || '',
            type: normalizedUser?.role || normalizedUser?.type || 'provider',
          },
          providerType:
            normalizedUser?.user_detail?.provider_type ||
            normalizedUser?.provider_type ||
            null,
        };
        await setRegistrationState(pendingState);
        setPendingRegistration(pendingState);
      } else {
        setPendingRegistration(null);
      }

      await authLogin({
        accessToken: token,
        refreshToken: token,
        user: normalizedUser,
      });

      showLoginSuccess();
      console.log(
        '✅ Login successful for',
        user?.email || user?.phone || user?.name,
      );
      // Post-login navigation handled by AuthContext/AppNavigator based on user role
    } catch (error) {
      console.error('Login error:', error);
      const errorMessage =
        error.data?.message || error.message || 'Login failed';
      showToast({
        type: 'custom',
        title: 'Login Failed',
        message: errorMessage,
      });
    }
  };

  const handleGuest = async () => {
    // Guest access should not restore any saved provider registration flow.
    await clearRegistrationState();
    setPendingRegistration(null);

    showLoginSuccess();
    // Log in as a customer guest so the app enters the customer experience
    // without reusing any pending provider state.
    await authLogin({
      accessToken: 'mock-access-token',
      refreshToken: 'mock-refresh-token',
      user: { id: 2, name: 'Guest', role: 'customer' },
    });
  };

  const handleGoogleLogin = () => {
    // Handle Google login
  };

  const handleSignUp = () => {
    // Indicate to Welcome screen that this navigation is for signup flow
    navigation.navigate('Welcome', { forSignup: true });
  };

  const handleForgotPassword = () => {
    navigation.navigate('ForgotPassword');
  };

  return (
    <AuthLayout scrollable={false} keyboardVerticalOffset={hp(120)}>
      <View style={styles.formContent}>
        {/* Title */}
        <Text style={styles.title}>{t('auth.welcomeBack')}</Text>
        <Text style={styles.subtitle}>{t('auth.welcomeMessage')}</Text>

        {/* Phone Input (with country picker like Sign Up) */}
        <BaseInput
          isPhoneInput
          value={phoneDigits}
          onChangeText={setPhoneDigits}
          selectedCountryCode={selectedCountryCode}
          onCountryCodeChange={setSelectedCountryCode}
          placeholder={t('auth.phone')}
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

        {/* Forgot Password */}
        <View style={styles.forgotPasswordContainer}>
          <LinkButton
            title={t('auth.forgetPassword')}
            onPress={handleForgotPassword}
            textStyle={styles.forgotPasswordText}
          />
        </View>

        {/* Log In Button */}
        <PrimaryButton
          title={t('common.login')}
          onPress={handleLogin}
          loading={isLoading}
        />
        {isError && <Text style={styles.errorText}>{error.message}</Text>}

        {/* Continue as Guest Button */}
        <SecondaryButton
          title={t('common.guest')}
          onPress={handleGuest}
          disabled
        />

        {/* Google Button */}
        <GoogleButton
          title={
            <Text style={styles.googleText}>
              {t('auth.loginWith')}{' '}
              <Text style={styles.googleHighlight}>Google</Text>
            </Text>
          }
          onPress={handleGoogleLogin}
        />

        {/* Sign Up Link */}
        <LinkButton
          title={
            <Text style={styles.loginText}>
              {t('auth.noAccount')}{' '}
              <Text style={styles.loginHighlight}>{t('common.signup')}</Text>
            </Text>
          }
          onPress={handleSignUp}
        />
      </View>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  formContent: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingTop: hp(160),
  },

  title: {
    ...typography.screenTitle,
    color: colors.inputText,
    marginBottom: hp(5),
  },

  subtitle: {
    ...typography.bodySmall,
    color: colors.secondary,
    marginBottom: hp(20),
  },

  inputMargin: {
    marginBottom: hp(12),
  },

  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginBottom: spacing(16),
  },

  forgotPasswordText: {
    ...typography.label,
    color: colors.secondary,
    textDecorationLine: 'underline',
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

  errorText: {
    ...typography.bodySmall,
    color: colors.error,
    textAlign: 'center',
    marginTop: hp(10),
  },
});

export default LoginScreen;
