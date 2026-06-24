import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import { colors, typography } from '../../../theme';
import AutoScrollView from '../../../components/ui/AutoScrollView';
import UnifiedHeader from '../../../components/layout/UnifiedHeader';
import { PrimaryButton } from '../../../components/ui/Buttons';
import { useAuth } from '../../../context/AuthContext';

const SuccessScreen = ({ navigation, route }) => {
  // Get customizable props from route params with defaults
  const {
    successText = 'Successfully\nAuthenticated!',
    buttonText = 'Continue',
    iconColor = colors.loginBackground, // Default color for icon
    onButtonPress,
    nextScreen = null,
    nextScreenParams = {},
    ticketData = null,
  } = route.params || {};

  const { isAuthenticated } = useAuth();

  const handleButtonPress = async () => {
    // If custom handler provided, call it
    if (onButtonPress && typeof onButtonPress === 'function') {
      onButtonPress();
    } else if (nextScreen === 'TicketDetail' && ticketData) {
      // Navigate to TicketDetail with ticket data
      navigation.navigate(nextScreen, { ticket: ticketData });
    } else if (nextScreen === 'Main') {
      // Registration/login flows already authenticated the real user before
      // showing Success, so only navigate forward here.
      const mainRoute = { name: 'Main', params: nextScreenParams };

      if (isAuthenticated) {
        navigation.reset({
          index: 0,
          routes: [mainRoute],
        });
      } else {
        navigation.navigate('Main', nextScreenParams);
      }
    } else {
      // Default navigation behavior
      navigation.navigate(nextScreen, nextScreenParams);
    }
  };

  return (
    <View style={styles.container}>
      {/* Scrollable Content */}
      <AutoScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Success Content */}
        <View style={styles.content}>
          {/* Success Icon */}
          <FastImage
            source={require('../../../assets/success_icon.png')}
            style={[styles.successIcon, { tintColor: iconColor }]}
            resizeMode={FastImage.resizeMode.contain}
          />

          {/* Success Text */}
          <Text style={styles.successText}>{successText}</Text>
        </View>

        {/* Continue Button */}
        <PrimaryButton
          title={buttonText}
          onPress={handleButtonPress}
          style={styles.button}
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  content: {
    alignItems: 'center',
    marginBottom: 40,
  },

  successIcon: {
    width: 122,
    height: 122,
    marginBottom: 30,
    tintColor: colors.loginBackground, // Default, can be overridden via style prop
  },

  successText: {
    ...typography.screenTitle,
    textAlign: 'center',
    color: colors.loginBackground,
  },

  button: {
    width: '100%',
    maxWidth: 382,
    marginTop: 30,
    marginBottom: 20,
    alignSelf: 'center',
  },
});

export default SuccessScreen;
