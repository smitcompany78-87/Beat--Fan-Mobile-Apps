/**
 * BeatFan Mobile App
 * Splash screen with video -> Login Screen
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Animated,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { Provider } from 'react-redux';
import Video from 'react-native-video';
import RNSplashScreen from 'react-native-splash-screen';
import store from './src/store';
import { AuthProvider } from './src/context/AuthContext';
import { AppProvider } from './src/context/AppContext';
import { LanguageProvider } from './src/context/LanguageContext';
import AppNavigator from './src/navigation/Navigators';
import { Colors } from './src/theme';
import ToastContainer from './src/components/ToastContainer';
import './src/i18n'; // Import i18n configuration
import { requestRequiredPermissionsAtStartup } from './src/utils/permissions';

// Splash Screen Component with Video
function SplashScreen({ onVideoEnd }) {
  const videoRef = useRef(null);
  const [hasError, setHasError] = useState(false);

  // We will hide the NATIVE splash screen ONLY when the video is actually ready to render its first frame
  const handleVideoReady = useCallback(() => {
    console.log('Video ready for display, hiding native splash');
    RNSplashScreen.hide();
  }, []);

  const handleError = useCallback(error => {
    console.log('Video error:', error);
    setHasError(true);
    RNSplashScreen.hide(); // Hide native splash if video fails so we can show fallback
  }, []);

  // If video fails to load, auto-advance after 3 seconds
  useEffect(() => {
    if (hasError) {
      const timer = setTimeout(() => {
        onVideoEnd();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [hasError, onVideoEnd]);

  // Fallback: just a dark branded screen (no spinner)
  if (hasError) {
    return <View style={styles.splashContainer} />;
  }

  return (
    <View style={styles.splashContainer}>
      {/* Video plays immediately — no overlay/spinner blocking it */}
      <Video
        ref={videoRef}
        source={require('./src/assets/splash_video.mp4')}
        style={styles.video}
        resizeMode="contain"
        onEnd={onVideoEnd}
        onError={handleError}
        onReadyForDisplay={handleVideoReady}
        paused={false}
        repeat={false}
        muted={false}
        playInBackground={false}
        playWhenInactive={false}
      />
    </View>
  );
}

// Main App Component
function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);
  const isDarkMode = useColorScheme() === 'dark';

  // Animated values for smooth transition
  const splashOpacity = useRef(new Animated.Value(1)).current;
  const appOpacity = useRef(new Animated.Value(0)).current;
  const splashEndedRef = useRef(false);
  const fallbackTimerRef = useRef(null);

  const handleTransition = useCallback(() => {
    if (splashEndedRef.current) {
      return;
    }
    splashEndedRef.current = true;

    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    console.log('Starting smooth transition...');

    // Animate splash screen fading out and app fading in simultaneously
    Animated.parallel([
      Animated.timing(splashOpacity, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(appOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowSplash(false);
      setIsLoading(false);
    });
  }, [splashOpacity, appOpacity]);

  const handleVideoEnd = useCallback(() => {
    console.log('Splash screen ending...');
    handleTransition();
  }, [handleTransition]);

  // Safety fallback only if video never ends (cleared when transition runs)
  useEffect(() => {
    fallbackTimerRef.current = setTimeout(() => {
      console.log('Force ending splash after timeout (fallback)');
      handleTransition();
    }, 12000);

    return () => {
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };
  }, [handleTransition]);

  // Request required permissions on app startup
  useEffect(() => {
    const requestPermissions = async () => {
      try {
        // Add a delay to ensure the Activity is properly attached
        await new Promise(resolve => setTimeout(resolve, 1000));
        const result = await requestRequiredPermissionsAtStartup();
        console.log('Startup permissions result:', result);
      } catch (error) {
        console.error('Error requesting startup permissions:', error);
      }
    };

    requestPermissions();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <SafeAreaProvider>
          <LanguageProvider>
            <AuthProvider>
              <AppProvider>
                <BottomSheetModalProvider>
                  <StatusBar
                    barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                    backgroundColor={Colors.bgDark}
                  />
                  <View
                    style={[
                      styles.container,
                      { backgroundColor: Colors.bgDark },
                    ]}
                  >
                    {/* Toast Container - global toast */}
                    <ToastContainer />

                    {/* App Navigator - always rendered */}
                    <Animated.View
                      style={[
                        styles.animatedContainer,
                        !showSplash ? { opacity: 1 } : { opacity: appOpacity },
                      ]}
                    >
                      <AppNavigator />
                    </Animated.View>

                    {/* Splash Screen - fades out */}
                    {showSplash && (
                      <Animated.View
                        style={[
                          styles.splashOverlay,
                          { opacity: splashOpacity },
                        ]}
                        pointerEvents={isLoading ? 'auto' : 'none'}
                      >
                        <SplashScreen onVideoEnd={handleVideoEnd} />
                      </Animated.View>
                    )}
                  </View>
                </BottomSheetModalProvider>
              </AppProvider>
            </AuthProvider>
          </LanguageProvider>
        </SafeAreaProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  animatedContainer: {
    flex: 1,
  },
  splashOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  splashContainer: {
    flex: 1,
    backgroundColor: '#EDE0C8',
    overflow: 'hidden',
  },
  video: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default App;
