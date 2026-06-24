/**
 * Toast Component
 * Reusable toast component for displaying messages and confirmations throughout the app
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useEffect, useRef } from 'react';
import { colors, spacing, typography, wp, hp, fontSize, borderRadius, FontFamily } from '../../theme';
import { useTranslation } from '../../hooks/useTranslation';

// Toast configurations for different scenarios
const getToastConfig = (t, type) => {
  const configs = {
    signup: {
      title: t('toast.accountCreated'),
      message: t('toast.accountCreatedMessage'),
    },
    login: {
      title: t('toast.loginSuccess'),
      message: t('toast.loginSuccessMessage'),
    },
    sentCode: {
      title: t('toast.resetLinkSent'),
      message: t('toast.resetLinkSentMessage'),
    },
    logout: {
      title: t('toast.loggingOut'),
      message: t('toast.loggingOutMessage'),
    },
    sendingOTP: {
      title: t('auth.otpVerification'),
      message: t('auth.otpSendingMessage'),
    },
  };
  return configs[type];
};

const Toast = ({
  visible = false,
  type = 'signup', // signup, login, sentCode, confirmation, logout, delete, deactivate
  title,
  message,
  buttonText,
  secondaryButtonText,
  primaryButtonText,
  dangerButtonText,
  duration = 1500,
  onHidden,
  onButtonPress,
  onSecondaryButtonPress,
  onPrimaryButtonPress,
  onDangerButtonPress,
  height,
  style,
  showLoading = false,
}) => {
  const { t } = useTranslation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  // For confirmation type, use provided title/message or defaults
  const isConfirmation = type === 'confirmation';
  const isLoadingToast = type === 'sendingOTP';
  const isDangerType = type === 'delete' || type === 'deactivate';

  // Get config only for standard types (not confirmation, loading, or danger)
  const toastConfig =
    !isConfirmation && !isLoadingToast && !isDangerType
      ? getToastConfig(t, type)
      : null;

  const toastTitle = title || toastConfig?.title;
  const toastMessage = message || toastConfig?.message;

  useEffect(() => {
    if (visible) {
      // Show toast with animation
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto hide after duration (only for non-confirmation, non-loading, and non-danger toasts)
      if (!isConfirmation && !showLoading && !isLoadingToast && !isDangerType) {
        const timer = setTimeout(() => {
          hideToast();
        }, duration);

        return () => clearTimeout(timer);
      }
    } else {
      hideToast();
    }
  }, [
    visible,
    duration,
    isConfirmation,
    showLoading,
    isLoadingToast,
    isDangerType,
  ]);

  const hideToast = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (onHidden) {
        onHidden();
      }
    });
  };

  const handleButtonPress = () => {
    if (onButtonPress) {
      onButtonPress();
    } else {
      hideToast();
    }
  };

  const handleSecondaryButtonPress = () => {
    if (onSecondaryButtonPress) {
      onSecondaryButtonPress();
    } else {
      hideToast();
    }
  };

  const handlePrimaryButtonPress = () => {
    if (onPrimaryButtonPress) {
      onPrimaryButtonPress();
    } else {
      hideToast();
    }
  };

  const handleDangerButtonPress = () => {
    if (onDangerButtonPress) {
      onDangerButtonPress();
    } else {
      hideToast();
    }
  };

  // Check for confirmation types
  const isConfirmationType = isConfirmation || isDangerType;

  if (!visible) {
    return null;
  }

  // Danger Toast (delete/deactivate) - No as outline, Yes as red danger button
  if (isDangerType) {
    return (
      <Modal
        visible={visible}
        transparent={true}
        animationType="none"
        statusBarTranslucent={true}
      >
        <Animated.View
          style={[
            styles.overlay,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          {/* Semi-transparent overlay background */}
          <TouchableOpacity
            style={styles.overlayBackground}
            onPress={hideToast}
            activeOpacity={1}
          />

          {/* Toast content */}
          <Animated.View
            style={[
              styles.toastContainer,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <View
              style={[styles.dangerContainer, height ? { height } : {}, style]}
            >
              {/* Message */}
              {toastMessage && (
                <Text style={styles.dangerMessage}>{toastMessage}</Text>
              )}

              {/* Buttons - No (outline) first, Yes (danger) second */}
              <View style={styles.buttonsContainer}>
                <TouchableOpacity
                  style={styles.secondaryButton}
                  onPress={handleSecondaryButtonPress}
                  activeOpacity={0.8}
                >
                  <Text style={styles.secondaryButtonText}>{t('common.no')}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.dangerButton}
                  onPress={handleDangerButtonPress}
                  activeOpacity={0.8}
                >
                  <Text style={styles.dangerButtonText}>{t('common.yes')}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>
        </Animated.View>
      </Modal>
    );
  }

  // Confirmation Toast (two buttons)
  if (isConfirmation) {
    return (
      <Modal
        visible={visible}
        transparent={true}
        animationType="none"
        statusBarTranslucent={true}
      >
        <Animated.View
          style={[
            styles.overlay,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          {/* Semi-transparent overlay background */}
          <TouchableOpacity
            style={styles.overlayBackground}
            onPress={hideToast}
            activeOpacity={1}
          />

          {/* Toast content */}
          <Animated.View
            style={[
              styles.toastContainer,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <View
              style={[
                styles.confirmationContainer,
                height ? { height } : {},
                style,
              ]}
            >
              {/* Title */}
              {toastTitle && (
                <Text style={styles.confirmationTitle}>{toastTitle}</Text>
              )}

              {/* Message */}
              {toastMessage && (
                <Text style={styles.confirmationMessage}>{toastMessage}</Text>
              )}

              {/* Buttons */}
              <View style={styles.buttonsContainer}>
                {secondaryButtonText && (
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={handleSecondaryButtonPress}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.secondaryButtonText}>
                      {secondaryButtonText}
                    </Text>
                  </TouchableOpacity>
                )}

                {primaryButtonText && (
                  <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={handlePrimaryButtonPress}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.primaryButtonText}>
                      {primaryButtonText}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </Animated.View>
        </Animated.View>
      </Modal>
    );
  }

  // Regular Toast (single button) - with optional loading
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="none"
      statusBarTranslucent={true}
    >
      <Animated.View
        style={[
          styles.overlay,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        {/* Semi-transparent overlay background */}
        <View style={styles.overlayBackground} />

        {/* Toast content */}
        <Animated.View
          style={[
            styles.toastContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.container,
              (showLoading || isLoadingToast) && styles.containerWithLoading,
              style,
            ]}
            onPress={showLoading || isLoadingToast ? null : handleButtonPress}
            activeOpacity={showLoading || isLoadingToast ? 1 : 0.9}
            disabled={showLoading || isLoadingToast}
          >
            {(showLoading || isLoadingToast) && (
              <ActivityIndicator
                size="large"
                color={colors.secondary}
                style={styles.loadingIndicator}
              />
            )}
            <Text style={styles.title}>{toastTitle}</Text>
            <Text style={styles.message}>{toastMessage}</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent dark overlay
  },
  toastContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Regular Toast Styles
  container: {
    width: wp(362),
    minHeight: hp(116),
    backgroundColor: colors.bgCream, // #EFE4CC
    borderRadius: borderRadius(15),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing(24),
    paddingVertical: spacing(20),
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  containerWithLoading: {
    minHeight: hp(180), // Increased minimum height for more space
    alignItems: 'center',
    justifyContent: 'center',
    width: wp(362), // Back to original width
    paddingHorizontal: spacing(20), // Add horizontal padding
    paddingVertical: spacing(25), // Increased vertical padding
  },
  loadingIndicator: {
    marginBottom: spacing(16),
  },
  title: {
    ...typography.h4,
    fontSize: fontSize(20),
    lineHeight: hp(24),
    color: colors.secondary,
    textAlign: 'center',
    marginBottom: spacing(8),
  },
  message: {
    ...typography.bodySmall,
    fontSize: fontSize(14),
    lineHeight: hp(18),
    color: colors.loginBackground,
    textAlign: 'center',
  },

  // Danger Toast Styles (delete/deactivate)
  dangerContainer: {
    width: wp(362),
    backgroundColor: colors.bgCream, // #EFE4CC
    borderRadius: borderRadius(15),
    paddingHorizontal: spacing(24),
    paddingTop: spacing(40),
    paddingBottom: spacing(24),
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  dangerMessage: {
    ...typography.h4,
    fontSize: fontSize(20),
    lineHeight: hp(24),
    textAlign: 'center',
    color: colors.loginBackground,
    marginBottom: spacing(24),
  },

  // Confirmation Toast Styles
  confirmationContainer: {
    width: wp(362),
    backgroundColor: colors.bgCream, // #EFE4CC
    borderRadius: borderRadius(15),
    paddingHorizontal: spacing(24),
    paddingTop: spacing(40),
    paddingBottom: spacing(24),
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  confirmationTitle: {
    ...typography.h4,
    fontSize: fontSize(20),
    lineHeight: hp(24),
    color: colors.loginBackground,
    textAlign: 'center',
    marginBottom: spacing(16),
  },
  confirmationMessage: {
    ...typography.bodySmall,
    fontSize: fontSize(14),
    lineHeight: hp(18),
    color: colors.gray,
    textAlign: 'center',
    marginBottom: spacing(24),
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing(16),
    marginTop: spacing(8),
  },
  secondaryButton: {
    width: wp(159),
    height: hp(54),
    borderWidth: 2,
    borderColor: colors.secondary, // #861B21
    borderRadius: borderRadius(16),
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryButtonText: {
    ...typography.body,
    color: colors.secondary,
  },
  primaryButton: {
    width: wp(159),
    height: hp(54),
    backgroundColor: colors.secondary,
    borderRadius: borderRadius(16),
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    ...typography.body,
    color: colors.bgCream,
  },
  dangerButton: {
    width: wp(159),
    height: hp(54),
    backgroundColor: colors.secondary,
    borderRadius: borderRadius(16),
    justifyContent: 'center',
    alignItems: 'center',
  },
  dangerButtonText: {
    ...typography.body,
    color: colors.bgCream,
  },
  textContainer: {
    flex: 1,
    marginLeft: spacing(12),
  },
});

export default Toast;
