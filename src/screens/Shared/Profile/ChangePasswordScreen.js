/**
 * ChangePasswordScreen
 * Screen for changing password after OTP verification
 */

import React, { useState } from 'react';
import { useTranslation } from '../../../hooks/useTranslation';
import { View, StyleSheet } from 'react-native';
import { useToast } from '../../../hooks/useToast';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, borderRadius, hp } from '../../../theme';
import PasswordInput from '../../../components/ui/PasswordInput';
import { PrimaryButton } from '../../../components/ui/Buttons';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { useChangePasswordMutation } from '../../../features/auth/authApi';

const ChangePasswordScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { showToast } = useToast();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const validatePasswords = () => {
    if (!newPassword.trim()) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please enter a new password',
      });
      return false;
    }
    if (newPassword.length < 8) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'New password must be at least 8 characters',
      });
      return false;
    }
    if (!confirmPassword.trim()) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Please confirm your new password',
      });
      return false;
    }
    if (newPassword !== confirmPassword) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Passwords do not match',
      });
      return false;
    }
    return true;
  };

  const handleChangePassword = async () => {
    if (!validatePasswords()) return;

    try {
      const passwordData = {
        new_password: newPassword.trim(),
        new_password_confirmation: confirmPassword.trim(),
      };

      const result = await changePassword(passwordData).unwrap();

      if (result) {
        // Navigate to success screen
        navigation.navigate('Success', {
          successText: 'Successfully\nPassword Updated!',
          buttonText: 'Continue',
          nextScreen: 'Main',
        });
      }
    } catch (error) {
      console.error('Change password error:', error);
      const errorMessage =
        error.data?.message || error.message || 'Password change failed';
      showToast({
        type: 'custom',
        title: 'Change Password Failed',
        message: errorMessage,
      });
    }
  };

  return (
    <View style={styles.container}>
      <UnifiedHeader
        title={t('profile.changePassword')}
        centerTitle={true}
        titleColor={colors.loginBackground}
      />

      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        ensureBottomVisible={true}
      >
        <View style={styles.formContainer}>
          {/* New Password Input */}
          <View style={styles.newPasswordContainer}>
            <PasswordInput
              value={newPassword}
              onChangeText={setNewPassword}
              placeholder={t('auth.newPassword')}
            />
          </View>

          {/* Confirm Password Input */}
          <View style={styles.confirmPasswordContainer}>
            <PasswordInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder={t('auth.confirmPassword')}
            />
          </View>
        </View>

        {/* Change Password Button - Now natively sitting in the scroll view */}
        <PrimaryButton
          title={t('profile.changePassword')}
          onPress={handleChangePassword}
          style={styles.changeButton}
          loading={isLoading}
        />
      </AutoScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    flexGrow: 1,
    paddingBottom: 24,
  },
  formContainer: {
    flex: 1, // Pushes the button to the bottom of the screen when content is short
  },
  newPasswordContainer: {
    marginTop: 20,
  },
  confirmPasswordContainer: {
    marginTop: 20,
  },
  changeButton: {
    backgroundColor: colors.secondary,
    height: hp(50),
    borderRadius: borderRadius(15),
    marginTop: spacing(30), // Space from bottom or inputs
  },
});

export default ChangePasswordScreen;
