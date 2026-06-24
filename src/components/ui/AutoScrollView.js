import React, {
  useImperativeHandle,
  forwardRef,
  useMemo,
  useState,
  useCallback,
  useEffect,
} from 'react';
import {
  ScrollView,
  StyleSheet,
  Platform,
  Keyboard,
  View,
  KeyboardAvoidingView,
  findNodeHandle,
  Dimensions,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../../theme';
import { AutoScrollProvider } from '../../context/AutoScrollContext';

/**
 * AutoScrollView - A production-ready, intelligent ScrollView wrapper
 *
 * Rewritten to use the "Content Inset" pattern.
 * Allows the ScrollView to span naturally under the iOS home indicator,
 * while automatically padding internal content to stay safe.
 */
const AutoScrollView = forwardRef(function AutoScrollView(
  {
    children,
    style,
    contentContainerStyle,
    excludeTopSafeArea = false,
    excludeBottomSafeArea = false,
    edges = ['left', 'right', 'bottom'],
    keyboardAware = true,
    keyboardDismissMode = 'interactive',
    scrollEnabled: scrollEnabledProp,
    bounces: bouncesProp,
    resetScrollOnFocus,
    headerHeight = 0,
    safeAreaTopBackgroundColor = colors.bgCream,
    safeAreaBottomBackgroundColor = colors.bgCream,
    transparentBackground = false,
    enableBounces = false,
    ...restProps
  },
  ref,
) {
  const scrollViewRef = React.useRef(null);
  const insets = useSafeAreaInsets();
  const [scrollY, setScrollY] = useState(0);

  // Auto-enable resetScrollOnFocus when keyboardAware is true
  const shouldResetScrollOnFocus = resetScrollOnFocus ?? keyboardAware;

  const handleScroll = useCallback(
    event => {
      setScrollY(event.nativeEvent.contentOffset.y);
      if (restProps.onScroll) {
        restProps.onScroll(event);
      }
    },
    [restProps.onScroll],
  );

  // Reset scroll position when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      if (shouldResetScrollOnFocus) {
        scrollViewRef.current?.scrollTo({ y: 0, animated: false });
      }
    }, [shouldResetScrollOnFocus]),
  );

  // Expose scrollTo methods
  useImperativeHandle(ref, () => ({
    scrollTo: options => scrollViewRef.current?.scrollTo(options),
    scrollToTop: () =>
      scrollViewRef.current?.scrollTo({ y: 0, animated: true }),
    scrollToEnd: options => scrollViewRef.current?.scrollToEnd(options),
  }));

  // Memoize
  const flatStyle = useMemo(() => StyleSheet.flatten(style) || {}, [style]);
  const flatContentStyle = useMemo(
    () => StyleSheet.flatten(contentContainerStyle) || {},
    [contentContainerStyle],
  );
  const backgroundColor = flatStyle.backgroundColor;

  const safeAreaEdges = useMemo(() => {
    const validEdges = ['left', 'right', 'bottom', 'top'];
    const providedEdges = Array.isArray(edges)
      ? edges
      : ['left', 'right', 'bottom'];
    let filtered = providedEdges.filter(e => validEdges.includes(e));
    if (excludeBottomSafeArea) filtered = filtered.filter(e => e !== 'bottom');
    return filtered;
  }, [edges, excludeBottomSafeArea]);

  const wrapperSafeAreaEdges = useMemo(
    () => safeAreaEdges.filter(e => e !== 'bottom'),
    [safeAreaEdges],
  );

  const contentContainerStyles = useMemo(() => {
    const basePadding = flatContentStyle.paddingBottom || 0;
    const safePadding = safeAreaEdges.includes('bottom')
      ? Math.max(insets.bottom || 0, 10)
      : 0;
    return {
      ...flatContentStyle,
      paddingBottom: basePadding + safePadding,
      paddingTop: flatContentStyle.paddingTop ?? 0,
    };
  }, [flatContentStyle, safeAreaEdges, insets.bottom]);

  const shouldScroll = scrollEnabledProp ?? true;
  const shouldBounce = enableBounces ?? false;

  // When user scrolling is disabled, use a plain View wrapped in KeyboardAvoidingView
  // This avoids the ScrollView intercepting the KeyboardAvoidingView's push behavior
  if (!shouldScroll) {
    return (
      <View
        style={[
          styles.container,
          flatStyle,
          !transparentBackground && backgroundColor && { backgroundColor },
        ]}
      >
        {keyboardAware ? (
          <KeyboardAvoidingView
            behavior="padding"
            style={styles.keyboardView}
            keyboardVerticalOffset={
              Platform.OS === 'ios' ? headerHeight || 0 : 0
            }
          >
            <View style={contentContainerStyles}>{children}</View>
          </KeyboardAvoidingView>
        ) : (
          <View style={contentContainerStyles}>{children}</View>
        )}
      </View>
    );
  }

  // Normal scrollable mode
  return (
    <View
      style={[
        styles.container,
        flatStyle,
        !transparentBackground && backgroundColor && { backgroundColor },
        !transparentBackground &&
          safeAreaBottomBackgroundColor &&
          safeAreaEdges.includes('bottom') && {
            backgroundColor: safeAreaBottomBackgroundColor,
          },
        wrapperSafeAreaEdges.includes('top') && { paddingTop: insets.top },
      ]}
    >
      {keyboardAware ? (
        <KeyboardAvoidingView
          behavior="padding"
          style={styles.keyboardView}
          keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight || 0 : 0}
        >
          <AutoScrollProvider scrollRef={scrollViewRef} scrollY={scrollY}>
            <ScrollView
              ref={scrollViewRef}
              style={[styles.container, flatStyle]}
              contentContainerStyle={contentContainerStyles}
              scrollEnabled={true}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              bounces={shouldBounce}
              overScrollMode={shouldBounce ? 'always' : 'never'}
              keyboardDismissMode={keyboardDismissMode}
              keyboardShouldPersistTaps="handled"
              nestedScrollEnabled={true}
              scrollIndicatorInsets={{
                right: 1,
                bottom: safeAreaEdges.includes('bottom') ? insets.bottom : 0,
              }}
              onScroll={handleScroll}
              {...restProps}
            >
              {children}
            </ScrollView>
          </AutoScrollProvider>
        </KeyboardAvoidingView>
      ) : (
        <AutoScrollProvider scrollRef={scrollViewRef} scrollY={scrollY}>
          <ScrollView
            ref={scrollViewRef}
            style={[styles.container, flatStyle]}
            contentContainerStyle={contentContainerStyles}
            scrollEnabled={true}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            bounces={shouldBounce}
            overScrollMode={shouldBounce ? 'always' : 'never'}
            keyboardDismissMode={keyboardDismissMode}
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled={true}
            scrollIndicatorInsets={{
              right: 1,
              bottom: safeAreaEdges.includes('bottom') ? insets.bottom : 0,
            }}
            onScroll={handleScroll}
            {...restProps}
          >
            {children}
          </ScrollView>
        </AutoScrollProvider>
      )}
    </View>
  );
});

export default AutoScrollView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
    width: '100%',
  },
});
