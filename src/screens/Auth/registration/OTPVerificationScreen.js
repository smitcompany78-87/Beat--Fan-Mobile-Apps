import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { colors, typography, hp, borderRadius, fontSize } from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import { PrimaryButton, LinkButton } from '../../../components/ui/Buttons';
import {
  useVerifyOtpMutation,
  useRegisterMutation,
  useSendOtpMutation,
} from '../../../features/auth/authApi';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../hooks/useToast';
import { setAuthenticated } from '../../../store/slices/authSlice';
import { storeTokens } from '../../../utils/secureStorage';
import { useDispatch } from 'react-redux';
import { store } from '../../../store';
import { subscriptionApi } from '../../../features/subscription/subscriptionApi';
import { useTranslation } from '../../../hooks/useTranslation';
import { useIsFocused } from '@react-navigation/native';
import {
  setRegistrationState,
  clearRegistrationState,
} from '../../../utils/storage';

const OTPVerificationScreen = ({ navigation, route }) => {
  const { t } = useTranslation();
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef([]);
  const suppressRef = useRef(false);
  const { login: authLogin, setPendingRegistration } = useAuth();
  const { showSignupSuccess, showToast } = useToast();
  const dispatch = useDispatch();

  // Get the flow type and data from route params
  const { flow = 'registration', registrationData, phone } = route.params || {};

  // RTK Query mutations
  const [verifyOTP, { isLoading: isVerifying }] = useVerifyOtpMutation();
  const [register, { isLoading: isRegistering }] = useRegisterMutation();
  const [sendOtp, { isLoading: isResending }] = useSendOtpMutation();

  const isLoading = isVerifying || isRegistering;
  const isFocused = useIsFocused();

  const setCaretToEnd = idx => {
    const ref = inputRefs.current[idx];
    if (!ref) return;
    // Ensure the input is focused, then set caret to end shortly after
    try {
      ref.focus();
    } catch (e) {
      // ignore
    }
    setTimeout(() => {
      const val = otp[idx] || '';
      if (ref && ref.setNativeProps) {
        try {
          ref.setNativeProps({
            selection: { start: val.length, end: val.length },
          });
        } catch (e) {
          // ignore
        }
      }
    }, 50);
  };

  const focusNextEmpty = start => {
    for (let i = start; i < 4; i++) {
      if (!otp[i]) {
        inputRefs.current[i]?.focus();
        setCaretToEnd(i);
        return;
      }
    }
  };

  const handleChange = (text, index) => {
    const newOtp = [...otp];

    // If suppression active (e.g., keypress handling), update state but don't change focus or auto-verify
    if (suppressRef.current) {
      if (!text) {
        newOtp[index] = '';
      } else if (text.length > 1) {
        const chars = text.split('');
        let cur = index;
        for (let c of chars) {
          if (cur > 3) break;
          newOtp[cur] = c;
          cur += 1;
        }
      } else {
        newOtp[index] = text.slice(-1);
      }
      setOtp(newOtp);
      return;
    }

    // Handle paste (multiple chars)
    if (text && text.length > 1) {
      const chars = text.split('');
      let cur = index;
      for (let c of chars) {
        if (cur > 3) break;
        newOtp[cur] = c;
        cur += 1;
      }
      setOtp(newOtp);
      // focus next empty
      focusNextEmpty(index + 1);
      const filled = newOtp.every(d => d && d.length > 0);
      if (filled && !isLoading && isFocused) handleVerify(newOtp.join(''));
      return;
    }

    // If cleared current
    if (!text) {
      newOtp[index] = '';
      setOtp(newOtp);
      return;
    }

    // Single char
    const char = text.slice(-1);
    newOtp[index] = char;
    setOtp(newOtp);
    if (index < 3) {
      inputRefs.current[index + 1]?.focus();
      setCaretToEnd(index + 1);
    }

    const filled = newOtp.every(d => d && d.length > 0);
    if (filled && !isLoading && isFocused) handleVerify(newOtp.join(''));
  };

  const handleKeyPress = (e, index) => {
    const key = e.nativeEvent?.key;
    if (key !== 'Backspace') return;

    // If current has value, proactively clear it and keep focus here
    if (otp[index]) {
      const newOtp = [...otp];
      newOtp[index] = '';
      suppressRef.current = true;
      setOtp(newOtp);
      setCaretToEnd(index);
      setTimeout(() => {
        suppressRef.current = false;
      }, 300);
      return;
    }

    // Current is empty -> focus previous and clear it
    if (index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      // suppress auto-focus/auto-verify triggered from handleChange
      suppressRef.current = true;
      setOtp(newOtp);
      setCaretToEnd(index - 1);
      // clear suppression after a short delay to allow focus to settle
      setTimeout(() => {
        suppressRef.current = false;
      }, 300);
    }
  };

  const handleVerify = async providedCode => {
    const otpCode = providedCode || otp.join('');
    let plansPrefetch;

    if (otpCode.length !== 4) {
      if (!providedCode) {
        showToast({
          type: 'custom',
          title: t('auth.incompleteOtp'),
          message: t('auth.enterAllDigits'),
        });
      }
      return;
    }

    try {
      const verifyData = {
        phone: phone || registrationData?.phone,
        token: otpCode,
      };
      const shouldPrefetchPlans =
        flow === 'registration' && registrationData?.type === 'provider';

      if (shouldPrefetchPlans) {
        plansPrefetch = store.dispatch(
          subscriptionApi.endpoints.getAllSubscriptionPlans.initiate(),
        );
      }

      const verifyResult = await verifyOTP(verifyData).unwrap();

      if (plansPrefetch) {
        await plansPrefetch;
      }

      if (verifyResult) {
        if (!isFocused) return;
        if (flow === 'forgot') {
          navigation.navigate('ResetPassword', {
            phone: phone || registrationData?.phone,
          });
        } else if (flow === 'changePassword') {
          navigation.navigate('ChangePassword');
        } else if (flow === 'registration' && registrationData) {
          if (registrationData.type === 'provider') {
            const registerData = {
              name: registrationData.name,
              email: registrationData.email,
              phone: registrationData.phone,
              type: registrationData.type,
              password: registrationData.password,
              password_confirmation: registrationData.password_confirmation,
            };

            const registerResult = await register(registerData).unwrap();
            if (!registerResult) {
              throw new Error('Provider registration failed');
            }

            const responseData = registerResult.data || registerResult;
            const { user, token } = responseData;
            if (!user || !token) {
              throw new Error('Invalid registration response from server');
            }

            await storeTokens(token, token);
            dispatch(setAuthenticated({ token }));

            const pendingState = {
              currentScreen: 'ProviderType',
              registrationData,
              providerType: null,
            };

            await setRegistrationState(pendingState);
            setPendingRegistration(pendingState);

            await authLogin({
              accessToken: token,
              refreshToken: token,
              user: {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                type: user.type || 'provider',
                role: user.type || 'provider',
              },
            });

            navigation.navigate('ProviderType', {
              registrationData,
            });
          } else {
            // Customer flow: register immediately, then authenticate
            const registerData = {
              name: registrationData.name,
              email: registrationData.email,
              phone: registrationData.phone,
              type: registrationData.type,
              password: registrationData.password,
              password_confirmation: registrationData.password_confirmation,
            };

            const registerResult = await register(registerData).unwrap();
            if (registerResult) {
              const responseData = registerResult.data || registerResult;
              const { user, token } = responseData;
              if (!user || !token)
                throw new Error('Invalid registration response from server');
              await storeTokens(token, token);
              dispatch(setAuthenticated({ token }));
              await authLogin({
                accessToken: token,
                refreshToken: token,
                user: {
                  id: user.id,
                  name: user.name,
                  email: user.email,
                  phone: user.phone,
                  type: user.type,
                  role: user.type,
                },
              });
              showSignupSuccess();
              navigation.navigate('Success', {
                successText: 'Successfully\nRegistered!',
                buttonText: 'Continue',
                iconColor: colors.secondary,
                nextScreen: 'Main',
              });
            }
          }
        } else {
          navigation.navigate('Success', {
            successText: 'Successfully\nAuthenticated!',
            buttonText: 'Continue',
            nextScreen: 'Login',
          });
        }
      }
    } catch (error) {
      if (flow === 'registration' && registrationData?.type === 'provider') {
        await clearRegistrationState();
        setPendingRegistration(null);
      }
      console.error('OTP verification error:', error);
      const errorMessage =
        error.data?.message || error.message || t('auth.otpVerificationFailed');
      showToast({
        type: 'custom',
        title: t('auth.otpVerificationFailed'),
        message: errorMessage,
      });
    } finally {
      if (plansPrefetch?.unsubscribe) {
        plansPrefetch.unsubscribe();
      }
    }
  };

  const handleResend = async () => {
    if (!phone) {
      showToast({
        type: 'custom',
        title: t('auth.otpResent'),
        message: t('auth.otpVerificationFailed'),
      });
      return;
    }

    const otpType =
      flow === 'registration'
        ? 'register'
        : flow === 'changePassword' || flow === 'reset'
        ? 'reset'
        : 'register';

    try {
      await sendOtp({ phone, type: otpType }).unwrap();
      setOtp(['', '', '', '']);
      inputRefs.current[0]?.focus();
      showToast({
        type: 'custom',
        title: t('auth.otpResent'),
        message: t('auth.otpResentMessage'),
      });
    } catch (error) {
      console.error('Resend OTP error:', error);
      const errorMessage =
        error.data?.message || error.message || t('auth.otpVerificationFailed');
      showToast({
        type: 'custom',
        title: t('auth.otpVerificationFailed'),
        message: errorMessage,
      });
    }
  };

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('auth.otpVerification')}
        backgroundColor={colors.bgCream}
        showBorder={false}
      />
      <AutoScrollView style={styles.scrollContainer}>
        <Text style={styles.subtitle}>{t('auth.otpSentMessage')}</Text>
        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => (inputRefs.current[index] = ref)}
              style={styles.otpBox}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={text => handleChange(text, index)}
              onKeyPress={e => handleKeyPress(e, index)}
              // no selectTextOnFocus to avoid selection moving caret
            />
          ))}
        </View>
        <PrimaryButton
          title={t('auth.verify')}
          onPress={() => handleVerify()}
          loading={isLoading}
        />
        <LinkButton
          title={t('auth.resendCode')}
          onPress={handleResend}
          textStyle={styles.resend}
          disabled={isResending}
        />
      </AutoScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bgCream },
  scrollContainer: { backgroundColor: colors.bgCream, paddingHorizontal: 16 },
  subtitle: {
    ...typography.bodySmall,
    textAlign: 'left',
    color: colors.secondary,
    marginBottom: 30,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  otpBox: {
    width: 60,
    height: hp(60),
    borderWidth: 1,
    borderColor: colors.secondary,
    borderRadius: borderRadius(13),
    textAlign: 'center',
    ...typography.semibold,
    fontSize: fontSize(22),
    color: colors.inputText,
  },
  resend: {
    ...typography.semibold,
    fontSize: 14,
    textAlign: 'center',
    color: colors.secondary,
    textDecorationLine: 'underline',
  },
});

export default OTPVerificationScreen;
