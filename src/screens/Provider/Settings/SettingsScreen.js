/**
 * Provider Settings Screen
 * Settings screen for provider with menu options
 */

import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import {
  colors,
  typography,
  spacing,
  Layer,
  LanguageSquare,
  ShieldTick,
  Message2,
  I3DCubeScan,
  Login,
  Trash,
} from '../../../theme';
import ConfigurableBottomSheet, {
  BOTTOM_SHEET_TYPES,
} from '../../../components/ui/ConfigurableBottomSheet';
import Toast from '../../../components/ui/Toast';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader, {
  HEADER_VARIANTS,
} from '../../../components/layout/UnifiedHeader';
import { useTranslation } from '../../../hooks/useTranslation';
import { clearAuthentication } from '../../../store/slices/authSlice';
import { useDispatch } from 'react-redux';
import { useAuth } from '../../../context/AuthContext';
import {
  useDeleteAccountMutation,
  userApi,
} from '../../../features/user/userApi';
import { store } from '../../../store';
import { useToast } from '../../../hooks/useToast';

// Menu Item Component
const MenuItem = ({
  icon: Icon,
  title,
  onPress,
  showDivider = true,
  isLoading = false,
  loadingText = null,
}) => (
  <TouchableOpacity
    style={[styles.menuItem, showDivider && styles.menuItemWithDivider]}
    onPress={onPress}
    disabled={isLoading}
    activeOpacity={0.8}
  >
    <View style={styles.menuIconContainer}>
      {isLoading ? (
        <ActivityIndicator size="small" color={colors.secondary} />
      ) : (
        <Icon size={24} color={colors.secondary} variant="Linear" />
      )}
    </View>
    <Text style={styles.menuText}>
      {isLoading && loadingText ? loadingText : title}
    </Text>
  </TouchableOpacity>
);

// Menu Card Component
const MenuCard = ({ children, style }) => (
  <View style={[styles.menuCard, style]}>{children}</View>
);

const SettingsScreen = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { logout: authLogout, isLoggingOut } = useAuth();
  const { showToast } = useToast();
  const [deleteAccount, { isLoading: isDeletingAccount }] =
    useDeleteAccountMutation();

  const [logoutConfirmVisible, setLogoutConfirmVisible] = useState(false);
  const [logoutLoadingVisible, setLogoutLoadingVisible] = useState(false);
  const [deleteAccountLoadingVisible, setDeleteAccountLoadingVisible] =
    useState(false);

  // Bottom sheet refs
  const languageSheetRef = useRef(null);
  const contactUsSheetRef = useRef(null);
  const socialMediaSheetRef = useRef(null);

  // Subscription - Provider specific
  const handleSubscription = () => {
    navigation.navigate('Subscription', { isUpdateMode: true });
  };

  // Language - Same as ProfileScreen
  const handleLanguage = () => {
    console.log('handleLanguage called, ref:', languageSheetRef.current);
    if (
      languageSheetRef.current &&
      typeof languageSheetRef.current.present === 'function'
    ) {
      languageSheetRef.current.present();
    } else {
      console.warn('languageSheetRef is not available');
    }
  };

  // Contact Us - Same as ProfileScreen
  const handleContactUs = () => {
    console.log('handleContactUs called, ref:', contactUsSheetRef.current);
    if (
      contactUsSheetRef.current &&
      typeof contactUsSheetRef.current.present === 'function'
    ) {
      contactUsSheetRef.current.present();
    } else {
      console.warn('contactUsSheetRef is not available');
    }
  };

  // Social Media
  const handleSocialMedia = () => {
    console.log('handleSocialMedia called, ref:', socialMediaSheetRef.current);
    if (
      socialMediaSheetRef.current &&
      typeof socialMediaSheetRef.current.present === 'function'
    ) {
      socialMediaSheetRef.current.present();
    } else {
      console.warn('socialMediaSheetRef is not available');
    }
  };

  const handleTermsConditions = () => {
    navigation.navigate('TermsAndConditions');
  };

  const handleShareApp = () => {
    console.log('Share App pressed');
  };

  // Logout - Show confirmation toast first
  const handleLogout = () => {
    setLogoutConfirmVisible(true);
  };

  const handleCancelLogout = () => {
    setLogoutConfirmVisible(false);
  };

  const handleConfirmLogout = async () => {
    setLogoutConfirmVisible(false);
    setLogoutLoadingVisible(true);
    try {
      await authLogout();
      dispatch(clearAuthentication());
    } catch (error) {
      console.error('Logout error:', error);
      dispatch(clearAuthentication());
      await authLogout();
    } finally {
      setLogoutLoadingVisible(false);
    }
  };

  // Delete Account - Direct deletion with loading toast
  const handleDeleteAccount = async () => {
    setDeleteAccountLoadingVisible(true);
    try {
      // Reset RTK Query caches to prevent any refetches before making the API call
      store.dispatch(userApi.util.resetApiState());
      // Make the delete account API call
      await deleteAccount().unwrap();
      // Clear authentication state IMMEDIATELY to prevent any further API calls
      dispatch(clearAuthentication());
      // Use auth context logout to properly handle navigation
      // The logout function will clear auth state and trigger navigation
      await authLogout();
    } catch (error) {
      console.error('Delete account error:', error);
      const errorMessage =
        error.data?.message ||
        error.message ||
        t('profile.deleteAccountFailed');
      showToast({
        type: 'custom',
        title: t('profile.deleteAccount'),
        message: errorMessage,
      });
    } finally {
      setDeleteAccountLoadingVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <UnifiedHeader
        variant={HEADER_VARIANTS.minimal}
        title={t('provider.settings.title')}
        showBackButton={false}
        showBorder={false}
        titleColor={colors.loginBackground}
      />

      {/* Scrollable Content */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Menu Card 1 - Main Settings */}
        <MenuCard>
          <MenuItem
            icon={Layer}
            title={t('provider.settings.subscription')}
            onPress={handleSubscription}
          />
          <MenuItem
            icon={LanguageSquare}
            title={t('profile.language')}
            onPress={handleLanguage}
          />
          <MenuItem
            icon={ShieldTick}
            title={t('profile.termsConditions')}
            onPress={handleTermsConditions}
          />
          <MenuItem
            icon={Message2}
            title={t('profile.contactUs')}
            onPress={handleContactUs}
          />
          <MenuItem
            icon={I3DCubeScan}
            title={t('profile.socialMedia')}
            onPress={handleSocialMedia}
            showDivider={false}
          />
        </MenuCard>

        {/* Menu Card 2 - Account */}
        <MenuCard style={styles.secondCard}>
          <MenuItem
            icon={Login}
            title={t('profile.logout')}
            onPress={handleLogout}
          />
          <MenuItem
            icon={Trash}
            title={t('profile.deleteAccount')}
            onPress={handleDeleteAccount}
            showDivider={false}
          />
        </MenuCard>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </AutoScrollView>

      {/* Language Bottom Sheet */}
      <ConfigurableBottomSheet
        key="language-sheet"
        ref={languageSheetRef}
        type={BOTTOM_SHEET_TYPES.LANGUAGE}
      />

      {/* Contact Us Bottom Sheet */}
      <ConfigurableBottomSheet
        key="contact-sheet"
        ref={contactUsSheetRef}
        type={BOTTOM_SHEET_TYPES.CONTACT}
      />

      {/* Social Media Bottom Sheet */}
      <ConfigurableBottomSheet
        key="social-media-sheet"
        ref={socialMediaSheetRef}
        type={BOTTOM_SHEET_TYPES.SOCIAL_MEDIA}
      />

      {/* Logout Confirmation Toast */}
      <Toast
        visible={logoutConfirmVisible}
        type="confirmation"
        title={t('profile.logoutConfirm')}
        secondaryButtonText={t('common.no')}
        primaryButtonText={t('common.yes')}
        onSecondaryButtonPress={handleCancelLogout}
        onPrimaryButtonPress={handleConfirmLogout}
        onHidden={handleCancelLogout}
      />

      {/* Logout Loading Toast */}
      <Toast visible={logoutLoadingVisible} type="logout" showLoading={true} />

      {/* Delete Account Loading Modal */}
      <Toast
        visible={deleteAccountLoadingVisible}
        type="logout"
        showLoading={true}
        title={t('profile.deletingAccount')}
      />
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
    paddingTop: spacing(16),
  },

  // Menu Card Styles
  menuCard: {
    backgroundColor: colors.inputFieldBg, // #C5B293
    borderRadius: 13,
    paddingHorizontal: spacing(16),
    paddingVertical: spacing(12),
    marginBottom: spacing(16),
  },
  secondCard: {
    marginBottom: spacing(16),
  },

  // Menu Item Styles
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(12),
  },
  menuItemWithDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.bgCream,
  },
  menuIconContainer: {
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing(16),
  },
  menuText: {
    ...typography.semibold,
    fontSize: 15,
    color: colors.inputText,
    letterSpacing: -0.005,
  },

  // Bottom Spacing
  bottomSpacing: {
    height: spacing(140), // Extra space for bottom tab bar
  },
});

export default SettingsScreen;
