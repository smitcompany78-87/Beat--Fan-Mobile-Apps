import React, { useMemo, useCallback } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from '../../hooks/useTranslation';
import { useLanguage } from '../../context/LanguageContext';
import { useRTL } from '../../utils/rtl';
import { hp, colors } from '../../theme';

const { width: screenWidth } = Dimensions.get('window');

const TAB_BAR_HEIGHT = hp(115);

const CurvedTabBar = ({ state, navigation, userType = 'customer' }) => {
  const { t } = useTranslation();
  const { currentLanguage } = useLanguage();
  const { isRTL } = useRTL();
  const insets = useSafeAreaInsets();

  const tabs = useMemo(() => {
    const baseTabs =
      userType === 'provider'
        ? [
            { id: 'profile', label: t('navigation.profile') || 'Profile' },
            {
              id: 'manage_services',
              label: t('navigation.services') || 'Services',
            },
            { id: 'browse', label: t('navigation.browse') || 'Browse' },
            {
              id: 'notification',
              label: t('navigation.notification') || 'Notification',
            },
            {
              id: 'dashboard',
              label: t('navigation.settings') || 'Settings',
            },
          ]
        : [
            { id: 'events', label: t('navigation.events') },
            { id: 'services', label: t('navigation.services') },
            { id: 'home', label: t('navigation.home') },
            { id: 'tickets', label: t('navigation.tickets') },
            { id: 'search', label: t('navigation.search') },
          ];
    return isRTL ? [...baseTabs].reverse() : baseTabs;
  }, [userType, isRTL, t]);

  // Predefined image maps for each language - Metro bundler requires static paths
  const providerImages = {
    en: {
      profile: require('../../assets/bottomNav/en/provider/activeProfile.png'),
      manage_services: require('../../assets/bottomNav/en/provider/activeServices.png'),
      browse: require('../../assets/bottomNav/en/provider/activeBrowse.png'),
      notification: require('../../assets/bottomNav/en/provider/activeNotification.png'),
      dashboard: require('../../assets/bottomNav/en/provider/activeSettings.png'),
    },
    ar: {
      profile: require('../../assets/bottomNav/ar/provider/activeProfile.png'),
      manage_services: require('../../assets/bottomNav/ar/provider/activeServices.png'),
      browse: require('../../assets/bottomNav/ar/provider/activeBrowse.png'),
      notification: require('../../assets/bottomNav/ar/provider/activeNotification.png'),
      dashboard: require('../../assets/bottomNav/ar/provider/activeSettings.png'),
    },
  };

  const customerImages = {
    en: {
      events: require('../../assets/bottomNav/en/customer/activeEvents.png'),
      services: require('../../assets/bottomNav/en/customer/activeServices.png'),
      home: require('../../assets/bottomNav/en/customer/activeHome.png'),
      tickets: require('../../assets/bottomNav/en/customer/activeTickets.png'),
      search: require('../../assets/bottomNav/en/customer/activeSearch.png'),
    },
    ar: {
      events: require('../../assets/bottomNav/ar/customer/activeEvents.png'),
      services: require('../../assets/bottomNav/ar/customer/activeServices.png'),
      home: require('../../assets/bottomNav/ar/customer/activeBrowse.png'),
      tickets: require('../../assets/bottomNav/ar/customer/activeTickets.png'),
      search: require('../../assets/bottomNav/ar/customer/activeSearch.png'),
    },
  };

  // Image mapping for each active tab - MUST match visual tab order above
  const getTabImages = () => {
    const lang = currentLanguage || 'en';
    if (userType === 'provider') {
      return providerImages[lang] || providerImages.en;
    }
    return customerImages[lang] || customerImages.en;
  };

  const tabImages = getTabImages();

  const TAB_WIDTH = screenWidth / tabs.length;

  // Find active tab by route name, not by state.index
  // because state.index follows ProviderTab order, not visual order
  const currentRouteName = state?.routes?.[state?.index]?.name;
  const activeIndex = tabs.findIndex(tab => tab.id === currentRouteName);
  const activeTabId = tabs[activeIndex]?.id || tabs[2]?.id || 'browse';

  const handleTabPress = useCallback(
    tabId => {
      navigation.navigate(tabId);
    },
    [navigation],
  );

  return (
    <View
      style={[
        styles.container,
        {
          height: TAB_BAR_HEIGHT + insets.bottom,
          bottom: hp(0),
        },
      ]}
    >
      {/* White safe area insert (extended) to hide any transparent padding in PNGs */}
      <View
        pointerEvents="none"
        style={[
          styles.safeAreaInsert,
          { height: insets.bottom + hp(12), backgroundColor: colors.white },
        ]}
      />

      {/* Background Image - instant switch like normal bottom bar */}
      <FastImage
        source={tabImages[activeTabId]}
        style={[styles.backgroundImage, { bottom: insets.bottom }]}
        resizeMode={FastImage.resizeMode.cover}
      />

      {/* Touchable Areas for each tab */}
      <View style={[styles.touchableContainer, { bottom: insets.bottom }]}>
        {tabs.map((tab, index) => (
          <TouchableOpacity
            key={tab.id}
            style={styles.tabTouchable}
            onPress={() => handleTabPress(tab.id)}
            activeOpacity={0.7}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: TAB_BAR_HEIGHT,
  },
  safeAreaInsert: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 0,
    backgroundColor: colors.white,
  },
  backgroundImage: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: screenWidth,
    height: TAB_BAR_HEIGHT,
  },
  touchableContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: hp(66),
    flexDirection: 'row',
  },
  tabTouchable: {
    flex: 1,
    height: hp(66),
  },
});

export default React.memo(CurvedTabBar);
