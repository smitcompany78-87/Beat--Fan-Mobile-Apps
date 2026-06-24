/**
 * Reset Password Screen
 * Screen for resetting user password
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useToast } from '../../../hooks/useToast';
import { useNavigation } from '@react-navigation/native';
import {
  colors,
  typography,
  spacing,
  Lock,
  Eye,
  EyeSlash,
} from '../../../theme';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import { PrimaryButton } from '../../../components/ui/Buttons';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { useResetPasswordMutation } from '../../../features/auth/authApi';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import { useTranslation } from '../../../hooks/useTranslation';

const ResetPasswordScreen = ({ route }) => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const { showToast } = useToast();
  const { phone } = route.params || {};
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resetPassword, { isLoading }] = useResetPasswordMutation();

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
        message: 'Password must be at least 8 characters',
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

  const handleResetPassword = async () => {
    if (!validatePasswords()) return;

    if (!phone) {
      showToast({
        type: 'custom',
        title: 'Error',
        message: 'Phone number is required for password reset',
      });
      return;
    }

    try {
      const resetData = {
        phone: phone.trim(),
        password: newPassword.trim(),
        password_confirmation: confirmPassword.trim(),
      };

      const result = await resetPassword(resetData).unwrap();

      if (result) {
        // Navigate directly to login screen without toast
        navigation.navigate('Login');
      }
    } catch (error) {
      console.error('Reset password error:', error);
      const errorMessage =
        error.data?.message || error.message || 'Password reset failed';
      showToast({
        type: 'custom',
        title: 'Reset Password Failed',
        message: errorMessage,
      });
    }
  };

  return (
    <>
      {/* Status Bar */}
      <StatusBar barStyle="dark-content" backgroundColor={colors.bgCream} />

      <AutoScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        keyboardAware={true}
        resetScrollOnFocus={true}
        transparentBackground={false}
      >
        {/* Header */}
        <UnifiedHeader title={t('auth.resetPassword')} showBackButton={true} />

        {/* Content */}
        <View style={styles.content}>
          {/* New Password Input */}
          <View style={styles.inputContainer}>
            <View style={styles.inputField}>
              <View style={styles.inputContent}>
                <Lock size={20} color={colors.inputTextColor} variant="Bold" />
                <TextInput
                  style={styles.input}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder={t('auth.newPassword')}
                  placeholderTextColor={colors.inputTextColor}
                  secureTextEntry={!showNewPassword}
                  selectionColor={colors.inputTextColor}
                />
                <Button
                  variant={BUTTON_VARIANTS.ICON}
                  icon={showNewPassword ? Eye : EyeSlash}
                  iconSize={20}
                  iconColor={colors.inputTextColor}
                  onPress={() => setShowNewPassword(!showNewPassword)}
                  style={styles.eyeButton}
                />
              </View>
            </View>
          </View>

          {/* Confirm Password Input */}
          <View style={styles.inputContainer}>
            <View style={styles.inputField}>
              <View style={styles.inputContent}>
                <Lock size={20} color={colors.inputTextColor} variant="Bold" />
                <TextInput
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder={t('auth.confirmPassword')}
                  placeholderTextColor={colors.inputTextColor}
                  secureTextEntry={!showConfirmPassword}
                  selectionColor={colors.inputTextColor}
                />
                <Button
                  variant={BUTTON_VARIANTS.ICON}
                  icon={showConfirmPassword ? Eye : EyeSlash}
                  iconSize={20}
                  iconColor={colors.inputTextColor}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeButton}
                />
              </View>
            </View>
          </View>

          {/* Reset Button */}
          <View style={styles.buttonContainer}>
            <PrimaryButton
              title={t('auth.resetPassword')}
              onPress={handleResetPassword}
              style={styles.resetButton}
              loading={isLoading}
            />
          </View>
        </View>
      </AutoScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },

  contentContainer: {
    paddingHorizontal: spacing(24),
  },

  // Content
  content: {
    paddingTop: spacing(44),
  },

  // Input Styles
  inputContainer: {
    marginBottom: spacing(20),
  },
  inputField: {
    backgroundColor: colors.inputFieldBg,
    borderRadius: 8,
    height: 49,
    justifyContent: 'center',
    paddingHorizontal: spacing(12),
  },
  inputContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    ...typography.label,
    color: colors.inputTextColor,
    padding: 0,
    marginLeft: spacing(10),
  },
  eyeButton: {
    padding: spacing(4),
  },

  // Button Styles
  buttonContainer: {
    marginTop: spacing(24),
  },
  resetButton: {
    width: '100%',
    height: 50,
    borderRadius: 15,
  },
});

export default ResetPasswordScreen;
