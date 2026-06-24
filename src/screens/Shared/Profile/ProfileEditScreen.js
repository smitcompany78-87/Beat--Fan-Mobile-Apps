/**
 * Profile Edit Screen
 *
 */

import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  colors,
  typography,
  spacing,
  wp,
  hp,
  borderRadius,
  User,
  Sms,
  Camera,
} from '../../../theme';
import { useToast } from '../../../hooks/useToast';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { useSendOtpMutation } from '../../../features/auth/authApi';
import { useGetProfileQuery, useUpdateProfileMutation } from '../../../features/user/userApi';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import { useTranslation } from '../../../hooks/useTranslation';
import { useAuth } from '../../../context/AuthContext';

const ProfileEditScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { showToast, hideToast, showSendingOTP } = useToast();
  const [sendOtp] = useSendOtpMutation();
  const { isAuthenticated } = useAuth();

  // API hooks
  const { data: profileData } = useGetProfileQuery(undefined, {
    skip: !isAuthenticated,
  });
  const [updateProfile, { isLoading: isUpdatingProfile }] =
    useUpdateProfileMutation();

  // Get user from API response
  const user = useMemo(() => profileData?.data || {}, [profileData]);

  // Form state - initialize from user data
  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [isSaving, setIsSaving] = useState(false);

  // Update form when profile data changes
  React.useEffect(() => {
    if (user) {
      setFullName(user.name || '');
      setEmail(user.email || '');
    }
  }, [user]);

  const handleChangePassword = async () => {
    try {
      // Show loading toast
      showSendingOTP();

      const otpData = {
        phone: user?.phone,
        type: 'reset',
      };

      await sendOtp(otpData).unwrap();

      // Hide loading toast and navigate immediately
      hideToast();

      navigation.navigate('OTPVerification', {
        flow: 'changePassword',
        phone: user?.phone,
      });
    } catch (error) {
      console.error('Send OTP error:', error);
      // Hide loading toast on error
      hideToast();
      const errorMessage =
        error.data?.message || error.message || 'Failed to send OTP';
      showToast({
        type: 'custom',
        title: 'Send OTP Failed',
        message: errorMessage,
      });
    }
  };

  const handleSaveChanges = async () => {
    try {
      setIsSaving(true);
      // Update profile via API
      await updateProfile({
        name: fullName,
        email: email,
      }).unwrap();

      // Navigate to success screen with custom text and navigation
      navigation.navigate('Success', {
        successText: 'Changes saved successfully',
        buttonText: 'Continue',
        onButtonPress: () => {
          // Navigate back to profile screen
          navigation.navigate('Profile');
        },
      });
    } catch (error) {
      console.error('Save changes error:', error);
      showToast({
        type: 'custom',
        title: 'Error',
        message: error.data?.message || error.message || 'Failed to save changes',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAvatarPress = () => {
    console.log('Change avatar pressed');
    // Open image picker
  };

  return (
    <View style={styles.container}>
      {/* Status Bar */}
      <StatusBar barStyle="dark-content" backgroundColor={colors.bgCream} />

      {/* Header */}
      <UnifiedHeader title={t('profile.editDetails')} showBackButton={true} />

      {/* Scrollable Content */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        excludeBottomSafeArea
      >
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <TouchableOpacity
            style={styles.avatarContainer}
            onPress={handleAvatarPress}
            activeOpacity={0.8}
          >
            {/* Avatar Circle */}
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {(fullName || user?.name || 'U').charAt(0).toUpperCase()}
              </Text>
            </View>
            {/* Avatar Border */}
            <View style={styles.avatarBorder} />
            {/* Camera Icon */}
            <View style={styles.cameraIconContainer}>
              <Camera size={24} color={colors.white} variant="Linear" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Full Name Input */}
        <View style={styles.inputContainer}>
          <View style={styles.inputField}>
            <View style={styles.inputContent}>
              <User size={20} color={colors.inputText} variant="Bold" />
              <TextInput
                style={styles.input}
                value={fullName}
                onChangeText={setFullName}
                placeholder={t('auth.fullName')}
                placeholderTextColor={colors.inputText}
                selectionColor={colors.inputText}
              />
            </View>
          </View>
        </View>

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <View style={[styles.inputField, styles.disabledInput]}>
            <View style={styles.inputContent}>
              <Sms size={20} color={colors.inputText} variant="Bold" />
              <TextInput
                style={[styles.input, styles.disabledText]}
                value={email}
                onChangeText={setEmail}
                placeholder={t('auth.email')}
                placeholderTextColor={colors.inputText}
                keyboardType="email-address"
                autoCapitalize="none"
                selectionColor={colors.inputText}
                editable={false}
              />
            </View>
          </View>
        </View>

        {/* Change Password Link */}
        <Button
          variant={BUTTON_VARIANTS.LINK}
          title={t('profile.changePassword')}
          onPress={handleChangePassword}
          style={styles.changePasswordButton}
          textStyle={styles.changePasswordText}
        />
      </AutoScrollView>

      {/* Save Button */}
      <View style={styles.buttonContainer}>
        <Button
          variant={BUTTON_VARIANTS.PRIMARY}
          title={isUpdatingProfile || isSaving ? 'Saving...' : 'Save Changes'}
          onPress={handleSaveChanges}
          disabled={isUpdatingProfile || isSaving}
          loading={isUpdatingProfile || isSaving}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },

  // Scroll View
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing(24),
    paddingTop: spacing(20),
  },

  // Avatar Section
  avatarSection: {
    alignItems: 'center',
    marginBottom: spacing(44),
  },
  avatarContainer: {
    position: 'relative',
    width: wp(121),
    height: wp(121),
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    width: wp(121),
    height: wp(121),
    borderRadius: wp(60.5),
    backgroundColor: colors.inputFieldBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarBorder: {
    position: 'absolute',
    width: wp(121),
    height: wp(121),
    borderRadius: wp(60.5),
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  avatarText: {
    ...typography.h1,
    color: colors.inputText,
  },
  cameraIconContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Input Styles
  inputContainer: {
    marginBottom: spacing(20),
  },
  inputField: {
    backgroundColor: colors.inputFieldBg,
    borderRadius: borderRadius(8),
    height: hp(49),
    justifyContent: 'center',
    paddingHorizontal: spacing(12),
  },
  inputContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(10),
  },
  input: {
    flex: 1,
    ...typography.label,
    color: colors.inputText,
    padding: 0,
    marginLeft: spacing(10),
  },
  disabledInput: {
    opacity: 0.6,
  },
  disabledText: {
    color: colors.inputText,
  },

  // Change Password Link
  changePasswordButton: {
    alignSelf: 'flex-end',
    marginTop: spacing(10),
    marginBottom: spacing(40),
  },
  changePasswordText: {
    ...typography.label,
    color: colors.secondary,
    textDecorationLine: 'underline',
    letterSpacing: 0.35,
  },

  // Save Button
  buttonContainer: {
    paddingHorizontal: spacing(24),
    paddingTop: spacing(16),
    backgroundColor: colors.bgCream,
    marginBottom: spacing(40),
  },
  saveButton: {
    backgroundColor: colors.secondary,
    height: hp(50),
    borderRadius: borderRadius(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    ...typography.button,
    color: colors.white,
  },

  // Home Indicator
  homeIndicatorContainer: {
    alignItems: 'center',
    paddingBottom: 8,
    backgroundColor: colors.bgCream,
  },
  homeIndicator: {
    width: wp(134),
    height: hp(5),
    backgroundColor: colors.loginBackground,
    borderRadius: borderRadius(100),
  },
});

export default ProfileEditScreen;
