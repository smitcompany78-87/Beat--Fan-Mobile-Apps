/**
 * UnifiedHeader Component
 * Consolidates all header functionality with variant system
 * Supports: default, home, centered, minimal variants
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  ArrowLeft2,
  Notification,
  User,
  Setting3,
  colors,
  typography,
  iconDefaults,
  Spacing,
  spacing,
  wp,
  fontSize,
  borderRadius,
} from '../../theme';
import Button, { BUTTON_VARIANTS } from '../ui/Button';

// Header variants
const HEADER_VARIANTS = {
  default: 'default',
  home: 'home',
  centered: 'centered',
  minimal: 'minimal',
  browse: 'browse',
};

const UnifiedHeader = ({
  variant = HEADER_VARIANTS.default,
  title,
  showBackButton = true,
  onBackPress,
  rightComponent,
  leftComponent,
  backgroundColor = colors.bgCream,
  titleColor = colors.black,
  showBorder = true,
  centerTitle = true,

  // Home variant specific props
  userName = 'User',
  profileImage,
  onProfilePress,
  onNotificationPress,
  notificationCount = 0,

  // Browse variant specific props
  onFilterPress,
}) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      navigation.goBack();
    }
  };

  // Render home variant header
  if (variant === HEADER_VARIANTS.home) {
    return (
      <View
        style={[
          homeStyles.container,
          { backgroundColor, paddingTop: insets.top },
        ]}
      >
        {/* Left side - Avatar & User Name */}
        <View style={homeStyles.leftContainer}>
          {/* Profile Avatar - Show image if available, otherwise show placeholder */}
          {profileImage ? (
              <FastImage
                source={typeof profileImage === 'string' ? { uri: profileImage } : profileImage}
                style={homeStyles.avatarImage}
              />
            
          ) : (
            <Button
              variant={BUTTON_VARIANTS.ICON}
              icon={User}
              iconVariant="Bold"
              iconColor={colors.black}
              onPress={onProfilePress}
              size="medium"
              style={homeStyles.avatarPlaceholder}
            />
          )}

          {/* User Name */}
          <Text style={homeStyles.userName}>{userName}</Text>
        </View>

        {/* Right side - Notification */}
        <View style={homeStyles.rightContainer}>
          <Button
            variant={BUTTON_VARIANTS.ICON}
            icon={Notification}
            iconVariant="Linear"
            iconColor={colors.secondary}
            onPress={onNotificationPress}
            size="medium"
          />
          {notificationCount > 0 && (
            <View style={homeStyles.notificationBadge}>
              <Text style={homeStyles.notificationCount}>
                {notificationCount}
              </Text>
            </View>
          )}
        </View>
      </View>
    );
  }

  // Render browse variant header (like home but with filter icon)
  if (variant === HEADER_VARIANTS.browse) {
    return (
      <View
        style={[
          homeStyles.container,
          { backgroundColor, paddingTop: insets.top },
        ]}
      >
        {/* Left side - Avatar & User Name */}
        <View style={homeStyles.leftContainer}>
          {/* Profile Avatar - Show image if available, otherwise show placeholder */}
          {profileImage ? (
              <FastImage
                source={typeof profileImage === 'string' ? { uri: profileImage } : profileImage}
                style={homeStyles.avatarImage}
              />
            
          ) : (
            <Button
              variant={BUTTON_VARIANTS.ICON}
              icon={User}
              iconVariant="Bold"
              iconColor={colors.black}
              onPress={onProfilePress}
              size="medium"
              style={homeStyles.avatarPlaceholder}
            />
          )}

          {/* User Name */}
          <Text style={homeStyles.userName}>{userName}</Text>
        </View>

        {/* Right side - Filter */}
        <View style={homeStyles.rightContainer}>
          <Button
            variant={BUTTON_VARIANTS.ICON}
            icon={Setting3}
            iconVariant="Bold"
            iconColor={colors.inputText}
            onPress={onFilterPress}
            size="medium"
          />
        </View>
      </View>
    );
  }

  // Render minimal variant (title only)
  if (variant === HEADER_VARIANTS.minimal) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor, paddingTop: insets.top },
          !showBorder && { borderBottomWidth: 0 },
        ]}
      >
        <View style={minimalStyles.content}>
          <View style={minimalStyles.leftContainer}>
            {centerTitle && rightComponent && <View style={minimalStyles.spacer} />}
          </View>
          <View style={[minimalStyles.titleContainer, centerTitle && minimalStyles.centerTitle]}>
            <Text
              style={[styles.title, { color: titleColor }]}
              numberOfLines={1}
            >
              {title}
            </Text>
          </View>
          <View style={minimalStyles.rightContainer}>
            {rightComponent}
          </View>
        </View>
      </View>
    );
  }

  // Render default/centered variant
  return (
    <View
      style={[
        styles.container,
        { backgroundColor, paddingTop: insets.top },
        !showBorder && { borderBottomWidth: 0 },
      ]}
    >
      <View style={styles.content}>
        {/* Left - Back Button or Custom Component */}
        <View style={styles.leftContainer}>
          {leftComponent
            ? leftComponent
            : showBackButton &&
              variant !== HEADER_VARIANTS.minimal && (
                <Button
                  variant={BUTTON_VARIANTS.ICON}
                  icon={ArrowLeft2}
                  iconVariant="Linear"
                  iconColor={titleColor}
                  onPress={handleBackPress}
                  size="medium"
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                />
              )}
        </View>

        {/* Center - Title */}
        <View
          style={[
            styles.titleContainer,
            (centerTitle || variant === HEADER_VARIANTS.centered) &&
              styles.centerTitle,
          ]}
        >
          <Text style={[styles.title, { color: titleColor }]}>{title}</Text>
        </View>

        {/* Right - Action */}
        <View style={styles.rightContainer}>
          {rightComponent && rightComponent}
        </View>
      </View>
    </View>
  );
};

// Default/Centered styles
const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: wp(56),
    paddingHorizontal: Spacing.md,
  },
  leftContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 3,
    alignItems: 'flex-start',
  },
  centerTitle: {
    alignItems: 'center',
  },
  rightContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  title: {
    ...typography.h5,
  },
  backButton: {
    padding: Spacing.xs,
  },
});

// Home variant styles
const homeStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    height: wp(120),
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  avatarImage: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(20),
    marginRight: spacing(10),
  },
  avatarPlaceholder: {
    width: wp(20),
    height: wp(20),
    borderRadius: wp(10),
    backgroundColor: colors.bgLight,
    borderWidth: 1,
    borderColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  userName: {
    ...typography.cardTitle,
    color: colors.loginBackground,
    letterSpacing: 0.2,
    flex: 1,
  },
  rightContainer: {
    alignItems: 'center',
  },
  notificationButton: {
    width: wp(28),
    height: wp(28),
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: -wp(4),
    right: -wp(4),
    backgroundColor: colors.error,
    borderRadius: borderRadius(10),
    minWidth: wp(18),
    height: wp(18),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(3),
  },
  notificationCount: {
    ...typography.bold,
    color: colors.white,
    fontSize: fontSize(9),
    lineHeight: fontSize(9),
  },
});

// Minimal variant styles
const minimalStyles = StyleSheet.create({
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: wp(56),
    paddingHorizontal: Spacing.md,
  },
  leftContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  titleContainer: {
    flex: 3,
    alignItems: 'flex-start',
  },
  centerTitle: {
    alignItems: 'center',
  },
  rightContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  spacer: {
    width: wp(28),
  },
});

export default UnifiedHeader;
export { HEADER_VARIANTS };
