/**
 * BaseInput Component
 * Unified input component that replaces FormField, IconInput, PasswordInput, and PhoneInput
 * Supports icons, labels, error handling, and different input types
 */

import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  colors,
  typography,
  Spacing,
  hp,
  fontSize,
  borderRadius,
  spacing,
  Lock,
  EyeSlash,
  Eye,
  Call,
  ArrowDown2,
  CloseCircle,
} from '../../theme';
import { useAutoScroll } from '../../context/AutoScrollContext';
import { useTranslation } from '../../hooks/useTranslation';

// Common country codes - using country names instead of flags
const COUNTRIES = [
  { name: 'Saudi Arabia', code: '+966', shortName: 'SA' },
  { name: 'United Arab Emirates', code: '+971', shortName: 'AE' },
  { name: 'Egypt', code: '+20', shortName: 'EG' },
  { name: 'Kuwait', code: '+965', shortName: 'KW' },
  { name: 'Bahrain', code: '+973', shortName: 'BH' },
  { name: 'Qatar', code: '+974', shortName: 'QA' },
  { name: 'Oman', code: '+968', shortName: 'OM' },
  { name: 'Jordan', code: '+962', shortName: 'JO' },
  { name: 'Lebanon', code: '+961', shortName: 'LB' },
  { name: 'United States', code: '+1', shortName: 'US' },
  { name: 'United Kingdom', code: '+44', shortName: 'UK' },
  { name: 'India', code: '+91', shortName: 'IN' },
  { name: 'Pakistan', code: '+92', shortName: 'PK' },
  { name: 'Turkey', code: '+90', shortName: 'TR' },
  { name: 'Germany', code: '+49', shortName: 'DE' },
  { name: 'France', code: '+33', shortName: 'FR' },
  { name: 'Italy', code: '+39', shortName: 'IT' },
  { name: 'Spain', code: '+34', shortName: 'ES' },
  { name: 'Canada', code: '+1', shortName: 'CA' },
  { name: 'Australia', code: '+61', shortName: 'AU' },
];

const BaseInput = ({
  // Basic input props
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  autoCapitalize = 'none',
  secureTextEntry = false,
  editable = true,
  multiline = false,
  numberOfLines = 1,
  maxLength,

  // Label and error
  label,
  error,

  // Icon props
  icon: Icon,
  iconColor = colors.inputText,

  // Password specific
  enablePasswordToggle = false,

  // Phone specific
  isPhoneInput = false,
  selectedCountryCode,
  onCountryCodeChange,

  // Big box variant for Bio and Previous Work
  bigBox = false,

  // Styling
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,

  // Event handlers
  onFocus,
  onBlur,
}) => {
  const { t } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  
  // Find the country object from the country code, or use default if not provided
  const initialCountry = selectedCountryCode 
    ? COUNTRIES.find(c => c.code === selectedCountryCode) || COUNTRIES[0]
    : COUNTRIES[0];
  
  const [selectedCountry, setSelectedCountry] = useState(initialCountry);
  const inputRef = useRef(null);
  const autoScroll = useAutoScroll();

  // Handle focus with auto-scroll
  const handleFocus = useCallback(
    event => {
      // Call user's onFocus if provided
      if (onFocus) {
        onFocus(event);
      }

      // Auto-scroll to this input if inside AutoScrollView
      if (autoScroll?.scrollToView && inputRef.current) {
        autoScroll.scrollToView(inputRef, 60); // 60px extra space above keyboard
      }
    },
    [onFocus, autoScroll],
  );

  // Handle phone number input - just pass through what user types
  const handlePhoneChange = text => {
    onChangeText(text);
  };

  // Handle country selection - just update the selected country, don't modify phone value
  const handleCountrySelect = country => {
    setSelectedCountry(country);
    setShowCountryPicker(false);
    
    // Notify parent component of country code change if callback provided
    if (onCountryCodeChange) {
      onCountryCodeChange(country.code);
    }
  };

  // Render country item in the list
  const renderCountryItem = ({ item }) => (
    <TouchableOpacity
      style={styles.countryItem}
      onPress={() => handleCountrySelect(item)}
    >
      <Text style={styles.countryName}>{item.name}</Text>
      <Text style={styles.countryCode}>{item.code}</Text>
    </TouchableOpacity>
  );

  const renderIcon = () => {
    if (Icon && !isPhoneInput) {
      return (
        <Icon size={20} variant="Bold" color={iconColor} style={styles.icon} />
      );
    }

    if (isPhoneInput) {
      return (
        <Call size={20} variant="Bold" color={iconColor} style={styles.icon} />
      );
    }

    return null;
  };

  const renderPasswordToggle = () => {
    if (!enablePasswordToggle || !secureTextEntry) return null;

    return (
      <TouchableOpacity
        onPress={() => setShowPassword(!showPassword)}
        style={styles.eyeIcon}
        activeOpacity={0.8}
      >
        {showPassword ? (
          <Eye size={20} variant="Bold" color={iconColor} />
        ) : (
          <EyeSlash size={20} variant="Bold" color={iconColor} />
        )}
      </TouchableOpacity>
    );
  };

  // Render country code - show as visual reference only, don't modify input
  const renderCountryCode = () => {
    if (!isPhoneInput) return null;

    return (
      <TouchableOpacity
        style={styles.countryCodeContainer}
        onPress={() => setShowCountryPicker(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.countryCodeText}>{selectedCountry.code}</Text>
        <ArrowDown2 size={16} variant="Bold" color={iconColor} />
      </TouchableOpacity>
    );
  };

  const renderDivider = () => {
    if (!isPhoneInput) return null;
    return <View style={styles.divider} />;
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}

      <View
        style={[bigBox ? styles.inputBigBox : styles.inputBase, inputStyle]}
      >
        <View style={styles.inputRow}>
          {renderIcon()}

          {renderCountryCode()}
          {renderDivider()}

          <TextInput
            ref={inputRef}
            style={[
              styles.inputField,
              multiline && styles.multiline,
              error && styles.inputError,
              !editable && styles.disabled,
            ]}
            value={value}
            onChangeText={isPhoneInput ? handlePhoneChange : onChangeText}
            placeholder={placeholder}
            placeholderTextColor={colors.inputText}
            secureTextEntry={secureTextEntry && !showPassword}
            keyboardType={isPhoneInput ? 'phone-pad' : keyboardType}
            autoCapitalize={autoCapitalize}
            editable={editable}
            multiline={multiline}
            numberOfLines={numberOfLines}
            maxLength={maxLength}
            onFocus={handleFocus}
            onBlur={onBlur}
          />

          {renderPasswordToggle()}
        </View>
      </View>

      {error && <Text style={[styles.error, errorStyle]}>{error}</Text>}

      {/* Custom Country Picker Modal */}
      {isPhoneInput && (
        <Modal
          visible={showCountryPicker}
          animationType="slide"
          presentationStyle="pageSheet"
          onRequestClose={() => setShowCountryPicker(false)}
        >
          <SafeAreaView style={styles.modalContainer}>
            <StatusBar
              barStyle="dark-content"
              backgroundColor={colors.loginBackground}
            />

            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {t('country.selectCountry')}
              </Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowCountryPicker(false)}
              >
                <CloseCircle size={24} variant="Bold" color={colors.black} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={COUNTRIES}
              renderItem={renderCountryItem}
              keyExtractor={item => `${item.code}-${item.name}`}
              style={styles.countryList}
              showsVerticalScrollIndicator={false}
            />
          </SafeAreaView>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  inputBase: {
    backgroundColor: colors.inputBackground,
    padding: spacing(15),
    borderRadius: borderRadius(10),
    justifyContent: 'center',
  },
  inputBigBox: {
    backgroundColor: colors.inputBackground,
    padding: spacing(15),
    borderRadius: borderRadius(10),
    justifyContent: 'flex-start',
    paddingTop: spacing(20),
    minHeight: hp(120),
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: spacing(10),
  },
  inputField: {
    flex: 1,
    fontFamily: typography.regular.fontFamily,
    fontSize: typography.body.fontSize,
    color: colors.inputText,
    padding: 0,
    margin: 0,
  },
  container: {
    marginBottom: Spacing.md,
  },
  label: {
    fontFamily: typography.label.fontFamily,
    fontSize: typography.label.fontSize,
    fontWeight: typography.label.fontWeight,
    color: colors.black,
    marginBottom: Spacing.xs,
  },
  error: {
    fontFamily: typography.caption.fontFamily,
    fontSize: typography.caption.fontSize,
    color: colors.error,
    marginTop: Spacing.xs,
  },
  countryCode: {
    fontFamily: typography.regular.fontFamily,
    fontSize: typography.body.fontSize,
    color: colors.gray,
  },
  // Country picker styles
  countryCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  countryCodeText: {
    fontFamily: typography.label.fontFamily,
    fontSize: typography.label.fontSize,
    fontWeight: typography.label.fontWeight,
    color: colors.gray,
  },
  divider: {
    width: 1,
    height: hp(24),
    backgroundColor: colors.inputText,
    marginHorizontal: Spacing.sm,
  },
  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  modalTitle: {
    fontFamily: typography.h5.fontFamily,
    fontSize: typography.h5.fontSize,
    fontWeight: typography.h5.fontWeight,
    color: colors.black,
  },
  closeButton: {
    padding: Spacing.xs,
  },
  countryList: {
    flex: 1,
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  countryName: {
    flex: 1,
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    color: colors.black,
  },
});

export default BaseInput;
