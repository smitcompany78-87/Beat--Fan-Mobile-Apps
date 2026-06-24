import React, { useState, useEffect, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors } from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { PrimaryButton } from '../../../components/ui/Buttons';
import Dropdown from '../../../components/ui/Dropdown';
import { useAuth } from '../../../context/AuthContext';
import { useTranslation } from '../../../hooks/useTranslation';
import { setRegistrationState } from '../../../utils/storage';

const ProviderTypeScreen = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();
  const { user } = useAuth();
  const [selectedType, setSelectedType] = useState(
    route.params?.providerType || null,
  );

  // Get registration data from OTP verification
  const registrationData = useMemo(
    () =>
      route.params?.registrationData || {
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        type: user?.role || user?.type || 'provider',
      },
    [
      route.params?.registrationData,
      user?.name,
      user?.email,
      user?.phone,
      user?.role,
      user?.type,
    ],
  );
  const isRecoveryMode = route.params?.isRecoveryMode === true;

  // Save registration state when component mounts or params change
  useEffect(() => {
    if (isRecoveryMode) {
      setRegistrationState({
        currentScreen: 'ProviderTypeRecovery',
        registrationData,
        providerType: selectedType || route.params?.providerType || null,
      });
    } else if (registrationData) {
      setRegistrationState({
        currentScreen: 'ProviderType',
        registrationData,
        providerType: null,
      });
    }
  }, [isRecoveryMode, registrationData, route.params?.providerType, selectedType]);

  const providerTypes = [
    { id: 'individual', label: t('provider.browse.individual') },
    { id: 'band', label: t('provider.browse.band') },
    { id: 'company', label: t('provider.browse.company') },
  ];

  const handleConfirm = () => {
    // Update registration state with selected provider type
    if (isRecoveryMode) {
      setRegistrationState({
        currentScreen: 'SubscriptionOnboardingRecovery',
        registrationData,
        providerType: selectedType,
      });

      navigation.navigate('Subscription', {
        registrationData,
        providerType: selectedType,
        isOnboardingRecovery: true,
      });
    } else {
      setRegistrationState({
        currentScreen: 'Subscription',
        registrationData,
        providerType: selectedType,
      });

      // Navigate to SubscriptionScreen with provider type and registration data
      navigation.navigate('Subscription', {
        providerType: selectedType,
        registrationData,
      });
    }
  };

  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <UnifiedHeader
        title={t('provider.selectType')}
        showBackButton={false}
        backgroundColor={colors.bgCream}
      />

      {/* Scrollable Content */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        {/* App Logo */}
        <FastImage
          source={require('../../../assets/app-logo.png')}
          style={styles.logo}
          resizeMode={FastImage.resizeMode.contain}
        />

        {/* Dropdown */}
        <Dropdown
          placeholder={t('provider.selectType')}
          value={selectedType}
          options={providerTypes}
          onSelect={option => setSelectedType(option)}
          style={styles.dropdown}
        />

        {/* Confirm Button */}
        <PrimaryButton
          title={t('common.confirm')}
          onPress={handleConfirm}
          style={styles.button}
          disabled={!selectedType}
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
  contentContainer: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  logo: {
    width: 180,
    height: 190,
    marginBottom: 80,
  },
  dropdown: {
    width: '100%',
  },
  button: {
    width: '100%',
    maxWidth: 382,
    marginTop: 28,
    marginBottom: 20,
    alignSelf: 'center',
  },
});

export default ProviderTypeScreen;
