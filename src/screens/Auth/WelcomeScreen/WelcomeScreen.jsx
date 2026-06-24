import React from 'react';
import { View, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import Button, { BUTTON_VARIANTS } from '../../../components/ui/Button';
import {
  colors,
  typography,
  wp,
  hp,
  fontSize,
  spacing,
  borderRadius,
} from '../../../theme';
import { useTranslation } from '../../../hooks/useTranslation';
import ConfigurableBottomSheet, {
  BOTTOM_SHEET_TYPES,
} from '../../../components/ui/ConfigurableBottomSheet';
import { useRoute } from '@react-navigation/native';

const WelcomeScreen = ({ navigation }) => {
  const { t } = useTranslation();
  const languageSheetRef = React.useRef(null);
  const route = useRoute();
  console.log('[WelcomeScreen] route.params ->', route.params);
  const forSignup = route.params?.forSignup || false;
  console.log('[WelcomeScreen] forSignup ->', forSignup);

  const handleCustomerPress = () => {
    if (navigation) {
      if (forSignup) {
        // If we arrived here from Sign Up flow, go to SignUp (CreateAccount) and pass role
        navigation.navigate('SignUp', { userType: 'customer' });
      } else {
        navigation.navigate('Login', { userType: 'customer' });
      }
    }
  };

  const handleProviderPress = () => {
    if (navigation) {
      if (forSignup) {
        navigation.navigate('SignUp', { userType: 'provider' });
      } else {
        navigation.navigate('Login', { userType: 'provider' });
      }
    }
  };

  const handleLanguagePress = () => {
    languageSheetRef.current?.present();
  };

  return (
    <View style={styles.container}>
      {/* Fixed Header */}
      <UnifiedHeader showBackButton={true} backgroundColor={colors.bgCream} />

      {/* Scrollable Content */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        keyboardAware={false}
        edges={['left', 'right', 'bottom']}
      >
        {/* Language Text - Clickable */}
        <View style={styles.languageContainer}>
          <Button
            variant={BUTTON_VARIANTS.LINK}
            title={t('welcome.language')}
            onPress={handleLanguagePress}
          />
        </View>

        {/* Logo - PNG Image */}
        <FastImage
          source={require('../../../assets/app-logo.png')}
          style={styles.logo}
          resizeMode={FastImage.resizeMode.contain}
        />

        {/* Buttons */}
        <Button
          variant={BUTTON_VARIANTS.PRIMARY}
          title={t('welcome.customer')}
          onPress={handleCustomerPress}
          style={styles.customerButton}
        />

        <Button
          variant={BUTTON_VARIANTS.TERTIARY}
          title={t('welcome.provider')}
          onPress={handleProviderPress}
          style={styles.providerButton}
        />
      </AutoScrollView>

      {/* Language Bottom Sheet */}
      <ConfigurableBottomSheet
        ref={languageSheetRef}
        type={BOTTOM_SHEET_TYPES.LANGUAGE}
      />
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  scrollView: {
    flex: 1,
    backgroundColor: colors.bgCream,
  },
  contentContainer: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: spacing(24),
    backgroundColor: colors.bgCream,
    paddingTop: spacing(10),
  },
  languageContainer: {
    width: '100%',
    alignItems: 'flex-start',
  },
  languageText: {
    ...typography.medium,
    fontSize: fontSize(16),
    color: colors.secondary,
    textDecorationLine: 'underline',
    marginTop: 0,
  },
  logo: {
    width: wp(182),
    height: hp(192),
    alignSelf: 'center',
    marginTop: hp(60),
    marginBottom: hp(40),
  },
  customerButton: {
    width: wp(320),
    height: hp(50),
    borderRadius: borderRadius(15),
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: hp(60),
  },
  providerButton: {
    width: wp(320),
    height: hp(50),
    borderRadius: borderRadius(15),
    backgroundColor: colors.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: hp(18),
  },
  providerButtonText: {
    ...typography.button,
    color: colors.white,
  },
  buttonText: {
    ...typography.button,
    color: colors.white,
  },
});
