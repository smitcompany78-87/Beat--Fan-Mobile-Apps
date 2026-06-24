/**
 * AuthLayout Component
 * Reusable layout wrapper for authentication screens
 * Provides consistent background, card structure, and form container
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  ImageBackground,
  StyleSheet,
  Platform,
  Animated,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { colors, hp, spacing } from '../../theme';

const AuthLayout = ({
  children,
  backgroundImages = {
    base: require('../../assets/login-bg.png'),
    card: require('../../assets/create-account-bg2.png'),
  },
  showOverlay = true,
  backgroundColor = colors.loginBackground,
  contentContainerStyle,
  scrollable = true,
  keyboardVerticalOffset,
}) => {
  // Animated value for form translation on keyboard open/close
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (scrollable) return; // Only animate when in non-scrollable mode

    const showListener = Keyboard.addListener('keyboardDidShow', e => {
      // Use provided offset, or default to keyboard height minus a small margin
      const keyboardHeight = e?.endCoordinates?.height || 0;
      const offset =
        keyboardVerticalOffset !== undefined
          ? -keyboardVerticalOffset
          : -(keyboardHeight * 0.6);
      Animated.timing(translateY, {
        toValue: offset,
        duration: 250,
        useNativeDriver: true,
      }).start();
    });

    const hideListener = Keyboard.addListener('keyboardDidHide', () => {
      Animated.timing(translateY, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
    });

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, [scrollable, keyboardVerticalOffset, translateY]);

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Base background image - top dark area (static, never moves) */}
      <ImageBackground
        source={backgroundImages.base}
        style={styles.baseBackground}
        resizeMode="stretch"
      >
        {showOverlay && <View style={styles.overlay} />}
      </ImageBackground>

      {/* Card wrapper with form content */}
      <View style={styles.cardWrapper}>
        <ImageBackground
          source={backgroundImages.card}
          style={styles.cardBackground}
          resizeMode="stretch"
        >
          {scrollable ? (
            <View
              style={[
                styles.formContainer,
                contentContainerStyle || {
                  justifyContent: 'flex-end',
                  flexGrow: 1,
                },
              ]}
            >
              {children}
            </View>
          ) : (
            <Animated.View
              style={[
                styles.formContainer,
                contentContainerStyle || {
                  justifyContent: 'flex-end',
                  flexGrow: 1,
                },
                { transform: [{ translateY }] },
              ]}
            >
              <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <View style={{ flex: 1 }}>{children}</View>
              </TouchableWithoutFeedback>
            </Animated.View>
          )}
        </ImageBackground>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: hp(800),
  },
  baseBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: hp(350),
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.overlayDark,
  },
  cardWrapper: {
    flex: 1,
    marginTop: hp(120),
  },
  cardBackground: {
    flex: 1,
  },
  formContainer: {
    flex: 1,
    padding: spacing(20),
    paddingBottom: spacing(30),
  },
});

export default AuthLayout;
