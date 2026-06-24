import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Dropdown as ElementDropdown } from 'react-native-element-dropdown';
import { colors, typography, createIconProps, iconDefaults, ArrowDown2 } from '../../theme';
import { useTranslation } from '../../hooks/useTranslation';

/**
 * Reusable Dropdown Component using react-native-element-dropdown
 * Positions dropdown list directly below trigger like web dropdowns
 *
 * @param {string} placeholder - Placeholder text to display
 * @param {string} value - Selected value (id)
 * @param {array} options - Array of { id, label } options
 * @param {function} onSelect - Callback when option is selected (receives option.id)
 * @param {object} style - Additional styles for the dropdown container
 * @param {boolean} disabled - Whether the dropdown is disabled
 * @param {component} icon - Icon component to show on the left
 * @param {string} backgroundColor - Background color for dropdown and container
 */
const Dropdown = ({
  placeholder,
  value,
  options = [],
  onSelect,
  style,
  disabled = false,
  icon: Icon,
  backgroundColor,
  textColor,
}) => {
  // Transform options to library format { label, value }
  const data = options.map(opt => ({
    label: opt && opt.label != null ? String(opt.label) : String(opt),
    value: opt && opt.id != null ? String(opt.id) : String(opt),
  }));

  const selectedValue = value != null ? String(value) : null;

  const handleSelect = item => {
    if (onSelect) {
      onSelect(item.value);
    }
  };

  // Custom render for selected item (left side of dropdown)
  const renderLeftIcon = () => {
    if (!Icon) return null;
    const iconProps = createIconProps({
      size: iconDefaults.size.medium,
      variant: iconDefaults.variant.bold,
      color: colors.inputText,
    });
    return <Icon {...iconProps} style={styles.leadingIcon} />;
  };

  const renderRightIcon = () => {
    const iconProps = createIconProps({
      size: iconDefaults.size.medium,
      variant: iconDefaults.variant.bold,
      color: colors.inputText,
    });
    return <ArrowDown2 {...iconProps} />;
  };

  // Custom render for each dropdown item with divider
  const renderItem = (item, selected) => {
    const index = data.findIndex(d => d.value === item.value);
    const isLast = index === data.length - 1;

    return (
      <View
        style={[
          styles.itemContainer,
          !isLast && styles.itemBorder,
          selected && styles.selectedItemContainer,
        ]}
      >
            <Text
              style={[itemTextStyle, selected && styles.selectedItemText]}
            >
              {String(item.label)}
            </Text>
        {selected && (
          <View style={styles.checkmark}>
            <Text style={styles.checkmarkText}>✓</Text>
          </View>
        )}
      </View>
    );
  };

  // Dynamic styles based on backgroundColor and textColor
  const dropdownStyle = backgroundColor
    ? [styles.dropdown, { backgroundColor }]
    : styles.dropdown;

  const containerStyleOverride = backgroundColor
    ? [styles.containerStyle, { backgroundColor, borderWidth: 0 }]
    : styles.containerStyle;

  // Dynamic text color styles
  const placeholderStyle = textColor
    ? [styles.placeholderStyle, { color: textColor }]
    : styles.placeholderStyle;

  const selectedTextStyle = textColor
    ? [styles.selectedTextStyle, { color: textColor }]
    : styles.selectedTextStyle;

  const itemTextStyle = textColor
    ? [styles.itemTextStyle, { color: textColor }]
    : styles.itemTextStyle;

  return (
    <View style={[styles.container, style]}>
      <ElementDropdown
        style={dropdownStyle}
        placeholderStyle={placeholderStyle}
        selectedTextStyle={selectedTextStyle}
        containerStyle={containerStyleOverride}
        data={data}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        value={selectedValue}
        onChange={handleSelect}
        disable={disabled}
        renderLeftIcon={renderLeftIcon}
        renderRightIcon={renderRightIcon}
        renderItem={renderItem}
        activeColor="transparent"
        iconStyle={styles.iconStyle}
        iconColor={textColor || colors.inputText}
        fontFamily={typography.regular.fontFamily}
        disableBorder={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  dropdown: {
    height: 49,
    backgroundColor: colors.inputBackground,
    borderRadius: 8,
    paddingLeft: 4,
    paddingRight: 12,
    borderWidth: 0,
    borderColor: 'transparent',
    borderTopWidth: 0,
    borderBottomWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
  },
  leadingIcon: {
    marginRight: 8,
    marginLeft: 0,
  },
  placeholderStyle: {
    fontFamily: typography.bodySmall.fontFamily,
    fontSize: typography.bodySmall.fontSize,
    fontWeight: typography.bodySmall.fontWeight,
    color: colors.inputText,
    opacity: 0.7,
  },
  selectedTextStyle: {
    fontFamily: typography.bodySmall.fontFamily,
    fontSize: typography.bodySmall.fontSize,
    fontWeight: typography.bodySmall.fontWeight,
    color: colors.inputText,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    height: 49,
  },
  itemTextStyle: {
    fontFamily: typography.regular.fontFamily,
    fontWeight: typography.regular.fontWeight,
    fontSize: typography.label.fontSize,
    color: colors.inputText,
    flex: 1,
  },
  selectedItemText: {
    fontFamily: typography.semibold.fontFamily,
    fontWeight: typography.semibold.fontWeight,
  },
  selectedItemContainer: {
    backgroundColor: 'transparent',
  },
  itemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.2)',
  },
  itemSeparator: {
    height: 0,
  },
  listItemContainer: {
    borderWidth: 0,
    borderColor: 'transparent',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  checkmark: {
    marginLeft: 8,
  },
  checkmarkText: {
    color: colors.inputText,
    fontWeight: 'bold',
    fontSize: 14,
  },
  containerStyle: {
    backgroundColor: colors.inputBackground,
    borderRadius: 12,
    marginTop: 4,
    borderWidth: 0,
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
});

export default Dropdown;
