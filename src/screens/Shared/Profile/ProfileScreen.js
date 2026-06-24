/**
 * Profile Screen
 * User profile screen with menu options
 * Opens when clicking avatar on HomeScreen header
 */

import React, { useState, useCallback } from 'react';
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
  wp,
  fontSize,
  LanguageSquare,
  ShieldTick,
  Message2,
  I3DCubeScan,
  Login,
  Trash,
  borderRadius,
} from '../../../theme';
import ConfigurableBottomSheet, {
  BOTTOM_SHEET_TYPES,
} from '../../../components/ui/ConfigurableBottomSheet';
import Toast from '../../../components/ui/Toast';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { useTranslation } from '../../../hooks/useTranslation';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import { clearAuthentication } from '../../../store/slices/authSlice';
import { useDispatch } from 'react-redux';
import { useDeleteAccountMutation } from '../../../features/user/userApi';
import { useGetProfileQuery } from '../../../features/user/userApi';
import { userApi } from '../../../features/user/userApi';
import { useToast } from '../../../hooks/useToast';
import { useAuth } from '../../../context/AuthContext';
import { store } from '../../../store/store';

const HeartIcon = () => (
  <FastImage
    source={require('../../../assets/settingHeart.png')}
    style={styles.heartIcon}
  />
);

const ShareIcon = () => (
  <FastImage
    source={require('../../../assets/share.png')}
    style={styles.shareIcon}
  />
);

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

const ProfileScreen = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { showToast } = useToast();
  const { logout: authLogout, isLoggingOut } = useAuth();
  const { isAuthenticated } = useAuth();

  // API hooks - only fetch profile if authenticated
  const { data: profileData, isLoading: isProfileLoading } = useGetProfileQuery(undefined, {
    // Skip fetching profile if user is not authenticated, logging out, or account has been deleted
    skip: !isAuthenticated || isLoggingOut || isDeletingAccount || isDeleted,
  });
  const [deleteAccount, { isLoading: isDeletingAccount }] = useDeleteAccountMutation();
  const [logoutLoadingVisible, setLogoutLoadingVisible] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  // Get user from API response or use fallback
  const user = profileData?.data || {};
  const [logoutConfirmVisible, setLogoutConfirmVisible] = useState(false);
  const [deleteAccountLoadingVisible, setDeleteAccountLoadingVisible] = useState(false);

  // Bottom sheet refs
  const languageSheetRef = React.useRef(null);
  const contactUsSheetRef = React.useRef(null);
  const socialMediaSheetRef = React.useRef(null);
  // Track if the account has been deleted to prevent further API calls

  const handleEditProfile = () => {
    navigation.navigate('ProfileEdit');
  };

  const handleLanguage = () => {
    console.log('handleLanguage called, ref:', languageSheetRef.current);
    if (languageSheetRef.current && typeof languageSheetRef.current.present === 'function') {
      languageSheetRef.current.present();
    } else {
      console.warn('languageSheetRef is not available');
    }
  };

  const handleFavourites = () => {
    navigation.navigate('Favourites');
  };

  const handleTermsConditions = () => {
    navigation.navigate('TermsAndConditions');
  };

  const handleShareApp = () => {
    console.log('Share App pressed');
  };

  const handleContactUs = () => {
    console.log('handleContactUs called, ref:', contactUsSheetRef.current);
    if (contactUsSheetRef.current && typeof contactUsSheetRef.current.present === 'function') {
      contactUsSheetRef.current.present();
    } else {
      console.warn('contactUsSheetRef is not available');
    }
  };

  const handleSocialMedia = () => {
    console.log('handleSocialMedia called, ref:', socialMediaSheetRef.current);
    if (socialMediaSheetRef.current && typeof socialMediaSheetRef.current.present === 'function') {
      socialMediaSheetRef.current.present();
    } else {
      console.warn('socialMediaSheetRef is not available');
    }
  };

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

  const handleDeleteAccount = async () => {
    setDeleteAccountLoadingVisible(true);
    try {
      // Mark account as deleted IMMEDIATELY to stop any further API calls
      setIsDeleted(true);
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
        error.data?.message || error.message || t('profile.deleteAccountFailed');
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
      <UnifiedHeader title={t('profile.title')} showBackButton={true} />

      {/* Scrollable Content */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* User Info Section */}
        <View style={styles.userInfoSection}>
          {/* Avatar */}
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {isProfileLoading
                  ? '...'
                  : (user?.name || 'U').charAt(0).toUpperCase()}
              </Text>
            </View>
          </View>

          {/* User Details */}
          <View style={styles.userDetails}>
            <Text style={styles.userName}>
              {isProfileLoading ? 'Loading...' : user?.name || 'User'}
            </Text>
            <Text style={styles.userRole}>
              {isProfileLoading
                ? '...'
                : user?.role
                ? t(`profile.${user.role}`)
                : t('profile.customer')}
            </Text>
          </View>

          {/* Edit Button */}
          <Button
            variant={BUTTON_VARIANTS.LINK}
            title={t('common.edit')}
            onPress={handleEditProfile}
            textStyle={styles.editText}
            disabled={isProfileLoading}
          />
        </View>

        {/* Menu Card 1 - Settings */}
        <MenuCard>
          <MenuItem
            icon={LanguageSquare}
            title={t('profile.language')}
            onPress={handleLanguage}
          />
          <MenuItem icon={HeartIcon} title={t('profile.favourites')} onPress={handleFavourites} />
          <MenuItem
            icon={ShieldTick}
            title={t('profile.termsConditions')}
            onPress={handleTermsConditions}
          />
          <MenuItem icon={ShareIcon} title={t('profile.shareApp')} onPress={handleShareApp} showDivider={false} />
        </MenuCard>

        {/* Menu Card 2 - Support */}
        <MenuCard style={styles.secondCard}>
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

        {/* Menu Card 3 - Account */}
        <MenuCard style={styles.thirdCard}>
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
        ref={languageSheetRef}
        type={BOTTOM_SHEET_TYPES.LANGUAGE}
      />

      {/* Contact Us Bottom Sheet */}
      <ConfigurableBottomSheet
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
      <Toast
        visible={logoutLoadingVisible}
        type="loading"
        title={t('profile.loggingOut')}
      />

      {/* Logout Loading Modal */}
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
  },

  // User Info Section
  userInfoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing(16),
    marginBottom: spacing(24),
  },
  avatarContainer: {
    marginRight: spacing(16),
  },
  avatar: {
    width: wp(66),
    height: wp(66),
    borderRadius: wp(33),
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  avatarText: {
    ...typography.h2,
    color: colors.white,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    ...typography.h5,
    color: colors.loginBackground,
    letterSpacing: 0.35,
    marginBottom: spacing(4),
  },
  userRole: {
    ...typography.labelSmall,
    color: colors.lightGray,
    letterSpacing: 0.35,
  },
  editText: {
    ...typography.label,
    color: colors.secondary,
    textDecorationLine: 'underline',
    letterSpacing: 0.35,
  },

  // Menu Card Styles
  menuCard: {
    backgroundColor: colors.inputFieldBg, // #C5B293
    borderRadius: borderRadius(13),
    paddingHorizontal: spacing(16),
    paddingVertical: spacing(12),
    marginBottom: spacing(16),
  },
  secondCard: {
    marginBottom: spacing(16),
  },
  thirdCard: {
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
    width: wp(26),
    height: wp(26),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing(16),
  },
  menuText: {
    ...typography.semibold,
    fontSize: fontSize(15),
    color: colors.bgCream, // #EFE4CC
    letterSpacing: -0.005,
  },

  // Bottom Spacing
  bottomSpacing: {
    height: spacing(100),
  },

  // Icon Styles
  heartIcon: {
    width: wp(20),
    height: wp(20),
    tintColor: colors.secondary,
  },
  shareIcon: {
    width: wp(20),
    height: wp(20),
    tintColor: colors.secondary,
  },
});

export default ProfileScreen;
